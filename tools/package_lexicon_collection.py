"""Assemble the complete Wave 5 delivery from both sealed sites and local build receipts.

Write only to a new output directory. Historical ledgers and pins are checked
against Git. No checkout, network request or edit to either book is required.
"""
import argparse
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
import posixpath
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

import analyze_lexicon_destination as analysis
import check_lexicon_destination as study
from check_lexicon_destination import ROOT, WAVE, WORK, F, relative, read, load, sha, check
import render_lexicon_collection as render

NAME = "Lexicon-Wave-5"
CANDIDATE = "933e074418cf6926d72fbe83c5267c2d101d6563"
HISTORY = [
    "e7a8b4d63681a88bc2624251b8eaf4664b1faed6",
    "2f09491ea9254ce6c4e5026c0371beca79450975",
    "aea7f7fd8e8af52bbe62ce0c4e5deffd2c11e3e7",
    "87f8e5f084dfb51260e368470a590176a59411a8",
]
COUNTS = [200, 550, 1000, 1500, 2000]
VOLUME = ROOT / "volumes/01-structure-quantity-choice"
ATLAS = ROOT / "guides/atlas"
REPLAY = ROOT / "target/lexicon-atlas"
EXCEPTION = "tables/roots/space.md"
COMPARISON = [
    "comparison-lock.json", "diagnosis.json", "edition-lock.json", "fourth-lock.json",
    "fourth-questions.json", "fourth-review.json", "known-review.json", "next-work.tsv", "outcomes.tsv",
    "pools.json", "scores.json", "summary.json",
]
COMMANDS = [
    "node tools/analyze_lexicon_domain_gap_reader_round_2.js",
    "node tools/build_lexicon_collection_crosswalk.js --check",
    "node tools/build_lexicon_contracts.js --check",
    "node tools/build_lexicon_roadmap_reconciliation.js --check",
    "node tools/check_candidate_entries.js",
    "node tools/check_lexicon_candidate_admissions.js",
    "node tools/check_lexicon_canonical.js",
    "node tools/check_lexicon_collection_wave_1.js --dewey $d",
    "node tools/check_lexicon_collection_wave_2.js --dewey $d",
    "node tools/check_lexicon_collection_wave_3.js --dewey $d",
    "node tools/check_lexicon_collection_wave_4.js --dewey $d",
    "node tools/check_lexicon_domain_admissions.js",
    "node tools/check_lexicon_funded_roadmap_closeout.js",
    "node tools/check_lexicon_roadmap_admissions.js",
    "node tools/check_lexicon_roadmap_ordinary_language.js sim-75",
    "node tools/check_lexicon_roadmap_ordinary_language.js sim-76",
    "node tools/check_lexicon_roadmap_ordinary_language.js sim-77",
    "node tools/check_lexicon_roadmap_ordinary_language.js sim-78",
    "node tools/check_lexicon_roadmap_ordinary_language.js sim-79",
    "node tools/check_lexicon_collection_wave_5.js --dewey $d",
    "node tools/check_lexicon_roadmap_ordinary_language.js sim-82",
]


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


class Packet:
    """Plan all paths before writing. Reject collisions including case-only ones."""

    def __init__(self):
        self.parts = {}

    def put(self, path, value):
        key = PurePosixPath(path)
        check(not key.is_absolute() and ".." not in key.parts and ":" not in str(key)
              and "\\" not in str(key) and key.parts, f"Invalid entry {path}")
        name = key.as_posix()
        check(name not in self.parts or self.parts[name] == value, f"Duplicate {name}")
        if isinstance(value, Path):
            check(value.is_file() and not value.is_symlink(), f"Missing source {value}")
        self.parts[name] = value

    def copy(self, source, prefix=""):
        self.put(PurePosixPath(prefix) / relative(source), source)

    def emit(self, folder, archive):
        keys = sorted(self.parts)
        check(len(set(k.casefold() for k in keys)) == len(keys), "Filename collision")
        check(max(len(str(folder / k)) for k in keys) < 260, "Use a shorter output path")
        digests = {}
        folder.mkdir(parents=True, exist_ok=False)
        for name in keys:
            target = folder / name
            target.parent.mkdir(parents=True, exist_ok=True)
            value = self.parts[name]
            data = value.read_bytes() if isinstance(value, Path) else value.encode("utf-8")
            target.write_bytes(data)
            digests[name] = sha256(data).hexdigest()
        index = folder / "SHA256SUMS.txt"
        index.write_bytes("".join(f"{digest}  {path}\n" for path, digest in digests.items()).encode())
        digests[index.name] = sha(index)
        print(f"Wrote {len(digests):,} files to {folder}", flush=True)
        subprocess.run([sys.executable, "-B", str(folder / "tools/verify_lexicon_collection.py")],
                       check=True, cwd=folder)
        if not archive:
            return
        with ZipFile(archive, "x") as z:
            for key in sorted(digests):
                record = ZipInfo(NAME + "/" + key, (2026, 12, 30, 0, 0, 0))
                record.create_system = 3
                record.external_attr = 0o100644 << 16
                z.writestr(record, (folder / key).read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=7)
        with ZipFile(archive) as z:
            check(z.namelist() == [NAME + "/" + k for k in sorted(digests)], "ZIP inventory mismatch")
            for key, expected in digests.items():
                check(sha256(z.read(NAME + "/" + key)).hexdigest() == expected, key)
        digest = sha(archive)
        with archive.with_suffix(".zip.sha256").open("x", encoding="utf-8", newline="\n") as fp:
            fp.write(f"{digest}  {archive.name}\n")
        print("Verified ZIP", archive, archive.stat().st_size, digest)


def editions(packet, old, new):
    for label, source, size in [("previous", old, 1833), ("lexicon", new, 2202)]:
        files = [p for p in source.rglob("*") if p.is_file()]
        check(sum(p.suffix == ".html" for p in files) == size, f"Unexpected content in {label}")
        for p in files:
            if ".pdf" in p.name:
                check(source == new and p.parent == new and
                      re.fullmatch(r"Lexicon-(?:book-proof|Reader-Atlas)-sim-82\.pdf(?:\.manifest\.json)?",
                                   p.name), f"Unexpected PDF receipt {p}")
                packet.put("output/pdf/" + p.name, p)
            else:
                check(p.suffix in (".json", ".html", ".css", ".js"), str(p))
                packet.put(PurePosixPath(label) / p.relative_to(source), p)
    site = load(new / "manifest.json")
    check(site["source_commit"] == CANDIDATE and not site["workspace_dirty_at_render"], "Wrong source")
    check(len(site["sources"]) == 1448 and len(site["applied_readings"]["sources"]) == 401,
          "Source count")
    for row in site["sources"] + site["applied_readings"]["sources"]:
        check(sha(ROOT / row["path"]) == row["sha256"], row["path"])
    return site


def sources(packet, site, books):
    tracked = set(git("ls-files", "-z").decode().strip("\0").split("\0"))
    sources = {q["path"] for q in site["sources"] + site["applied_readings"]["sources"]}
    sources.update(q["path"] for q in load(study.folders(False)[0][1] / "search-index.json"))
    for base, mask in [
        (ATLAS, "**/*"), (WAVE, render.BASE + "*"), (WAVE, "LEXICON-*DEWEY*"),
        (ROOT / ".roles", "**/*.md"), (VOLUME, "LEXICON-COLLECTION-WAVE-*.md"),
        (ROOT / "fixtures/composition", "*.lexicon-query"),
        (ROOT / "reference", "lexicon-*.lexicon"),
        (ROOT / "reference", "lexicon-*-admissions-v1.json"),
        (ROOT / "reference", "lexicon-pointer-admissions-v2.json"),
    ]:
        sources.update(relative(p) for p in base.glob(mask) if p.is_file() and relative(p) in tracked)
    sources.update([
        "reference/lexicon-admission-index-v1.json", "tables/formulas/LEXICON-INDEX.md",
        "tables/LEXICON-CATALOG.md", "tables/LEXICON-UNRESOLVED.md", "docs/IDENTITY-AND-CHECKOUT.md",
        "signals/roles/check/lexicon-collection-wave-5-content-review.md",
        "signals/discover/literature/lexicon-collection-wave-5-sources.md",
    ])
    check(set(load(ROOT / "reference/lexicon-admission-index-v1.json")["manifests"]) <= sources,
          "Missing admission manifest")
    todo = list(sources)
    missing = set()
    while todo:
        key = todo.pop()
        check(key in tracked, "Untracked source " + key)
        if not key.endswith(".md"):
            continue
        for url in re.findall(r"\[[^\[\]\n]*\]\(([^)\n]+)\)", read(ROOT / key)):
            ref = urlsplit(url)
            if ref.scheme or ref.netloc or not ref.path:
                continue
            other = posixpath.normpath(posixpath.join(posixpath.dirname(key), unquote(ref.path)))
            if other not in tracked:
                if not (ROOT / other).is_dir():
                    missing.add(other)
            elif other not in sources:
                sources.add(other)
                todo.append(other)
    check(missing == {EXCEPTION}, f"Unexpected Markdown targets {sorted(missing)[:10]}")
    packet.put("data/" + EXCEPTION, render.UI / "space-note.txt")
    for key in sorted(sources):
        packet.copy(ROOT / key, "data")
        if key.startswith(("tools/", "fixtures/")) and not key.endswith("README.md"):
            packet.copy(ROOT / key)
    check(set(books[82]) <= sources, "Missing catalog sources")
    for wave, total in enumerate([142, 175, 175, 175, 200], 1):
        path = f"reference/lexicon-collection-wave-{wave}-admissions-v1.json"
        admitted = load(ROOT / path)["entries"]
        check(path in sources and len(admitted) == total, path)
        for row in admitted:
            table = "tables/entries/" + row["id"] + ".md"
            check(table in sources and sha(ROOT / table) == row["source_sha256"], table)
    new = sorted(k for k in set(books[82]) - set(books[81]) if "/reader/" in k)
    citations = []
    for key in new:
        links = re.findall(r"(?m)^- \[([^\]]+)\]\((https://.+)\)$", read(ROOT / key))
        check(len(links) >= 2, key)
        citations.extend([key, title, url] for title, url in links)
    check((len(new), len(citations), len({r[-1] for r in citations})) == (92, 238, 227), "Reading sources")
    packet.put("data/verification/reading-sources.tsv",
               analysis.tsv([["path", "citation", "url"]] + citations))
    print("Checked", len(sources), "source files and dependencies", flush=True)


def history(packet, baseline, ledger):
    pins = ledger["pins"]
    for num, count in enumerate(COUNTS, 1):
        current = num == 5
        if current:
            folder, out = REPLAY, "data/"
            previous = ledger
        else:
            folder = baseline if num == 4 else baseline / f"wave-{num}-original"
            out = f"data/wave-{num}-original/"
            for original in ["guides/atlas/ledger.json", "reference/lexicon-reference-v4.lexicon",
                             "reference/lexicon-relations-v2.lexicon"]:
                path = folder / (original.replace("guides/atlas/", "guides/") if num == 4 else Path(original).name)
                check(git("show", HISTORY[num - 1] + ":" + original) == path.read_bytes(), str(path))
                packet.put(out + path.name, path)
            previous = load(folder / ("guides/ledger.json" if num == 4 else "ledger.json"))
        run = load(folder / "replay.json")
        check(previous["counts"] == run["counts"] and run["counts"]["traces"] == count, "Replay counts")
        for name in ("engine", "evaluator", "relations"):
            check(run[name] == previous["pins"][name] == pins[name], f"{name} changed")
        packet.put(out + "replay.json", folder / "replay.json")
        for guide in previous["guides"]:
            for case in guide["cases"]:
                for record in (case["initial"], case["revised"]):
                    name = record["query"] + ".lexicon-query"
                    path = folder / "traces" / name
                    check(sha(path) == record["sha256"], name)
                    packet.put(out + "traces/" + name, path)
        check(sum(p.startswith(out + "traces/") for p in packet.parts) == count, "Trace count")


def study_notes(packet):
    """Leave the two sealed protocols unchanged and supply their adjacent files."""
    for note in [F / "README.md", WAVE / "LEXICON-COLLECTION-PROGRAM.md",
                 WAVE / "LEXICON-COLLECTION-WAVE-4-RESULT.md", WAVE / (render.BASE + "PLAN-REVIEW.md")]:
        # Unedited originals live in data/. A second copy alongside a protocol
        # must navigate there even after the rest of the checkout is removed.
        directory = posixpath.dirname(relative(note))

        def move_link(match):
            before, uri = match.groups()
            link = urlsplit(uri)
            if link.scheme or link.netloc or not link.path:
                return match[0]
            path = posixpath.normpath(posixpath.join(directory, unquote(link.path)))
            target = "data/" + path
            check(target in packet.parts, "Missing related study input " + path)
            return before + link._replace(path=posixpath.relpath(target, directory)).geturl() + ")"

        packet.put(relative(note), re.sub(r"(\[[^\[\]\n]*\]\()([^)\n]+)\)", move_link, read(note)))
    for path in [ROOT / ".roles/ROLE.md", WAVE / (render.BASE + "ADDITIONS.tsv"),
                 WAVE / "LEXICON-COLLECTION-WAVE-4-DEWEY.tsv"]:
        packet.copy(path)


def evidence(packet):
    study_notes(packet)
    for name in study.TOOLS + ["analyze_lexicon_destination.py", "verify_lexicon_collection.py"]:
        packet.copy(ROOT / "tools" / name)
    for path in [*study.EARLIER, *study.SETS.values(), *[F / name for name in COMPARISON], study.EARLY / "SOURCES.md",
                 study.SECOND / "fresh-lock.json", study.THIRD / "third-lock.json",
                 WAVE / (render.BASE + "PLAN.md"), WAVE / (render.BASE + "LOOKUP.md"),
                 WAVE / "LEXICON-100-QUESTIONS-PLAN.md"]:
        packet.copy(path)
    packet.put("evidence/queries/catalog.json", WORK / "catalog.json")
    for label in study.SETS:
        for kind in ("routes", "browser"):
            name = f"{label}-{kind}.json"
            packet.put("evidence/queries/" + name, WORK / name)
        if label in study.KNOWN:
            name = f"{label}-routes.json"
            packet.put("evidence/prior/" + name, ROOT / "target/lexicon-reader" / name)
    for name in ["stats", "diff", "project", "divisions", "review"]:
        packet.put(f"data/dewey/{name}.json", WORK / f"dewey-{name}.json")
    for name in ["districts.geojson", "districts.topojson", "returned.geojson", "samples.geojson",
                 "qgis-test.log", "package.json", "package-lock.json"]:
        packet.put("data/verification/geo/" + name, WORK / "geo" / name)
    for name in ["custody.json", "atlas-browser.log", "atlas-locked.log", "search-test.log",
                 "pdf-links.json", "atlas-tests.log", "cargo-synced.log", "py-final.log",
                 "packet-tests.log"]:
        packet.put("data/verification/" + name, WORK / name)
    check("OK offline Atlas" in read(WORK / "atlas-browser.log"), "Atlas browser receipt")
    native_log = WORK / "native-staged.log"
    if native_log.is_file():
        for wave, count in enumerate(COUNTS, 1):
            check(f"Wave {wave} verified {count} native replays" in read(native_log), "Replay receipt")
        packet.put("data/verification/native-staged.log", native_log)
    check("Ran 8 tests" in read(WORK / "packet-tests.log") and "OK" in read(WORK / "packet-tests.log"),
          "Packet tests")
    audit = load(WORK / "custody.json")
    check(not audit["ready"] and len(audit["diagnostics"]["source_digest_mismatches"]) == 56,
          "Review custody has changed")
    check(audit["native_binary_sha256"] == load(REPLAY / "replay.json")["native"], "Native build changed")
    tests = re.findall(r"test result: .*? (\d+) passed; (\d+) failed", read(WORK / "cargo-synced.log"))
    check([sum(map(int, numbers)) for numbers in zip(*tests)] == [84, 3], "Rust tests have changed")
    records = []
    for i, command in enumerate(COMMANDS, 1):
        name = f"test-{i:02}.log"
        log = WORK / "regression" / name
        check(read(log).startswith(("OK ", "checked=")), name)
        packet.put("data/verification/regression/" + name, log)
        records.append([name, command])
    packet.put("data/verification/regression/commands.tsv", analysis.tsv([["log", "command"]] + records))
    lookup = load(WORK / "ranks.json")["checks"]
    check(len(lookup) == 867 and all(row["rank"] == 1 for row in lookup), "Lookup rehearsal")
    packet.put("data/verification/lookup.tsv", analysis.tsv(
        [["wave", "question", "owner", "rank"]] + [[x["i"], x["q"], x["key"], x["rank"]] for x in lookup]))


def build(output, baseline, zip_output):
    folder = output / NAME
    archive = output / (NAME + ".zip") if zip_output else None
    check(not folder.exists(), "Use a new output directory")
    if archive:
        check(not archive.exists() and not archive.with_suffix(".zip.sha256").exists(), "Archive exists")
    before = git("rev-parse", "HEAD")
    check(not git("status", "--porcelain").strip(), "Start from a clean checkout")
    (old, new), _, _ = study.folders(False)
    packet = Packet()
    for name in ["LICENSE", "LICENSE-CONTENT.md"]:
        packet.copy(ROOT / name)
    packet.put("README.txt", render.UI / "README.txt")
    site = editions(packet, old, new)
    data, context = analysis.exports()
    analysis.check_exports(data)
    print("Validated both sites and the sealed scores", flush=True)
    ledger = load(ATLAS / "ledger.json")
    sources(packet, site, context[1])
    evidence(packet)
    history(packet, baseline, ledger)
    for path, content in render.reports(context, ledger, site["source_commit"]):
        packet.put(path, content)
    check(before == git("rev-parse", "HEAD") and not git("status", "--porcelain").strip(),
          "Checkout changed during build")
    packet.emit(folder, archive)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Parent of a new Lexicon-Wave-5 directory")
    parser.add_argument("--baseline", type=Path, default=ROOT.parent / "Lexicon-Wave-4/data",
                        help="Data directory in the Wave 4 distribution")
    parser.add_argument("--folder-only", action="store_true", help="Omit ZIP and its digest")
    args = parser.parse_args()
    build(args.output.resolve(), args.baseline.resolve(strict=True), not args.folder_only)


if __name__ == "__main__":
    main()
