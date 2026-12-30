"""Verify the extracted collection using the local files and optional native checker."""
from concurrent.futures import ThreadPoolExecutor
from collections import Counter
from hashlib import sha256
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit, unquote
import argparse
from html.parser import HTMLParser
import json
import posixpath
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def check(ok, message):
    if not ok:
        raise ValueError(message)


def read(path):
    return path.read_text(encoding="utf-8-sig")


def load(path):
    return json.loads(read(path))


def digest(path):
    result = sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(block)
    return result.hexdigest()


def verify_files():
    listed = {}
    for row in read(ROOT / "SHA256SUMS.txt").splitlines():
        want, key = row.split("  ", 1)
        check(key not in listed and re.fullmatch("[a-f0-9]{64}", want), "Malformed manifest row")
        parsed = PurePosixPath(key)
        check(not parsed.is_absolute() and parsed.as_posix() == key and ".." not in parsed.parts
              and ":" not in key and "\\" not in key, "Invalid path " + key)
        path = ROOT / key
        check(path.resolve().is_relative_to(ROOT) and path.is_file(), key)
        check(digest(path) == want, "Digest mismatch " + key)
        listed[key] = want
    actual = {p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*")
              if p.is_file() and "__pycache__" not in p.parts and p != ROOT / "SHA256SUMS.txt"}
    check(set(listed) == actual, "Unexpected or missing files " + str(sorted(set(listed) ^ actual)[:5]))
    print("Verified", len(listed), "listed files", flush=True)
    return listed


class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if value and key == "id":
                self.ids.add(value)
            elif value and key in ("href", "src"):
                self.links.append(value)


def verify_links(files):
    ids = {}
    links = {}
    local = 0
    pages = [name for name in files if name.endswith(".html")]
    for name in pages:
        parser = Links()
        parser.feed(read(ROOT / name))
        parser.close()
        ids[name], links[name] = parser.ids, parser.links
    for name in pages:
        for raw in links[name]:
            link = urlsplit(raw)
            if link.scheme in ("http", "https", "mailto", "data"):
                continue
            check(not link.scheme and not link.netloc, name + " unexpected URL " + raw)
            other = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(link.path))) if link.path else name
            check(other in files or other == "SHA256SUMS.txt", name + " missing file " + raw)
            if link.fragment and other in ids:
                check(unquote(link.fragment) in ids[other], name + " missing fragment " + raw)
            if link.fragment and other.endswith(".pdf"):
                number = re.fullmatch("page=([0-9]+)", link.fragment)
                manifest = load(ROOT / (other + ".manifest.json"))
                count = manifest.get("pdf", manifest)["pages"]
                check(number and 1 <= int(number[1]) <= count, "Unknown page " + raw)
            local += 1
    print("Verified", local, "local links across", len(pages), "HTML files", flush=True)


def verify_notes(files):
    count = 0
    for name in files:
        if not name.endswith(".md"):
            continue
        for raw in re.findall(r"\[[^\[\]\n]*\]\(([^)\n]+)\)", read(ROOT / name)):
            link = urlsplit(raw)
            if link.scheme or link.netloc or not link.path:
                continue
            other = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(link.path)))
            check(other in files, name + " missing Markdown target " + raw)
            count += 1
    print("Verified", count, "Markdown file references", flush=True)


def native(exe, *args):
    result = subprocess.run([exe, *args], cwd=DATA, capture_output=True, encoding="utf-8")
    check(result.returncode == 0, str(args[0]) + " " + result.stderr[:400])
    return dict(line.split("=", 1) for line in result.stdout.splitlines() if "=" in line)


def check_edition(wave, expected, exe):
    live = wave == 5
    base = DATA if live else DATA / f"wave-{wave}-original"
    contracts = base / "reference" if live else base
    ref = contracts / "lexicon-reference-v4.lexicon"
    rel = contracts / "lexicon-relations-v2.lexicon"
    ledger_file = base / ("guides/atlas/ledger.json" if live else "ledger.json")
    ledger = load(ledger_file)
    receipt = load(base / "replay.json")
    check(ledger["wave"] == wave and digest(ledger_file) == receipt["ledger"], "Wrong ledger")
    check(ledger["counts"] == receipt["counts"], "Mismatched replay counts")
    for key, path in [("reference", ref), ("relations", rel)]:
        check(digest(path) == receipt[key] == ledger["pins"][key], "Wrong " + key)
    for key in ("engine", "evaluator"):
        check(ledger["pins"][key] == receipt[key], f"Wave {wave} {key}")
    if not live:
        # A different source reference changes a trace's bytes. Check that
        # removing that one variation recovers the complete earlier guide.
        current = load(DATA / "guides/atlas/ledger.json")
        for key in ("engine", "evaluator", "relations"):
            check(ledger["pins"][key] == current["pins"][key], f"Changed {key}")
        old = current["guides"][:len(ledger["guides"])]
        for guide in old:
            for case in guide["cases"]:
                for stage in ("initial", "revised"):
                    record = case[stage]
                    filename = record["query"] + ".lexicon-query"
                    now = read(DATA / "traces" / filename)
                    earlier = now.replace("\nsource " + current["pins"]["reference"] + " | ",
                                          "\nsource " + receipt["reference"] + " | ")
                    check(now != earlier and earlier == read(base / "traces" / filename), filename)
                    record["sha256"] = sha256(earlier.encode("utf-8")).hexdigest()
        check(old == ledger["guides"], f"Earlier cases changed in Wave {wave}")
    if live:
        site = load(ROOT / "lexicon/manifest.json")
        check(site["site_checks"]["atlas_ledger_sha256"] == digest(ledger_file), "Site ledger")
        check(not site["workspace_dirty_at_render"] and site["edition"] == "sim-82", "Site edition")
        check(site["source_commit"] == "933e074418cf6926d72fbe83c5267c2d101d6563", "Source revision")
        check(digest(DATA / "guides/atlas/collection.json") == ledger["collection"], "Guide sequence")
        declared = site["sources"] + site["applied_readings"]["sources"]
        check(len(declared) == 1849, "Source file count")
        for source in declared:
            path = DATA / source["path"]
            check(path.resolve().is_relative_to(DATA) and digest(path) == source["sha256"], source["path"])
        index = load(DATA / "reference/lexicon-admission-index-v1.json")
        check(all((DATA / path).is_file() for path in index["manifests"]), "Admission manifests")
        owners = set()
        for i, count in enumerate([142, 175, 175, 175, 200], 1):
            added = load(DATA / f"reference/lexicon-collection-wave-{i}-admissions-v1.json")["entries"]
            check(len(added) == count, f"Wave {i} admissions")
            for record in added:
                key = record["id"]
                path = DATA / "tables/entries" / (key + ".md")
                check(key not in owners and digest(path) == record["source_sha256"], key)
                owners.add(key)
        print(f"Matched {len(declared)} site sources and {len(owners)} collection admissions", flush=True)
        for name, pages in [("Lexicon-book-proof-sim-82", 2349), ("Lexicon-Reader-Atlas-sim-82", 1273)]:
            pdf = ROOT / "output/pdf" / (name + ".pdf")
            info = load(pdf.with_suffix(".pdf.manifest.json"))
            details = info.get("pdf", info)
            check(info["source_commit"] == site["source_commit"] and not info["workspace_dirty_at_render"], name)
            check(details["pages"] == pages and details["sha256"] == digest(pdf), "PDF " + name)
        for guide in ledger["guides"]:
            check(digest(DATA / "guides/atlas" / (guide["id"] + ".json")) == guide["source"], guide["id"])
            check(digest(DATA / "guides/atlas" / (guide["id"] + ".md")) == guide["reading"], guide["id"])
        if exe:
            result = native(exe, "reference-check", ref, ".")
            check([result[k] for k in ("entries", "senses", "factors", "views", "unresolved_view_owners")]
                  == ["1000", "5181", "5754", "100", "0"], "Reference counts")
            print("Native reference check passed for all 1000 entries", flush=True)
    queries = [case[s] for guide in ledger["guides"] for case in guide["cases"] for s in ["initial", "revised"]]
    check(len(queries) == len({q["query"] for q in queries}) == expected, "Unexpected query set")

    check({p.stem for p in (base / "traces").glob("*.lexicon-query")} == {r["query"] for r in queries},
          f"Wave {wave} trace inventory")

    def check_query(record):
        name = record["query"]
        check(re.fullmatch("[a-z0-9-]+", name), name)
        path = base / "traces" / (name + ".lexicon-query")
        check(digest(path) == record["sha256"], name)
        if exe:
            got = native(exe, "composition-query-check", path, ref, rel)
            check(got["query"] == name and got["state"] == record["state"]
                  and got["query_sha256"] == record["sha256"] and got["edges"] == "1", name)
        return record["state"]

    with ThreadPoolExecutor(max_workers=4) as executor:
        states = Counter(executor.map(check_query, queries))
    for key in ["complete", "incomplete"]:
        check(states[key] == ledger["counts"][key], key)
    label = "native replays" if exe else "query hashes"
    print(f"Wave {wave} verified {expected} {label} ({states['complete']} complete, {states['incomplete']} incomplete)", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lexicon", type=Path, help="Path to a trusted native Lexicon executable")
    parser.add_argument("--study", action="store_true", help="Replay all searches with Node and validate the reviews")
    args = parser.parse_args()
    exe = args.lexicon.resolve(strict=True) if args.lexicon else None
    files = verify_files()
    verify_links(files)
    verify_notes(files)
    for wave, count in [(5, 2000), (4, 1500), (3, 1000), (2, 550), (1, 200)]:
        check_edition(wave, count, exe)
    if args.study:
        subprocess.run(["node", "tools/run_lexicon_destination.js", "--packet"], check=True, cwd=ROOT)
        subprocess.run([sys.executable, "-B", "tools/check_lexicon_destination.py", "--packet"], check=True, cwd=ROOT)
        subprocess.run([sys.executable, "-B", "tools/analyze_lexicon_destination.py", "--packet"], check=True, cwd=ROOT)
    print("Internal candidate. Historical review and publication findings remain open.")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, subprocess.SubprocessError) as err:
        print(str(err), file=sys.stderr)
        sys.exit(1)
