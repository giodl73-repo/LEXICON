"""Package the Lexicon question scorecard and the separately repaired Wave 4 site."""
import argparse
import json
from pathlib import Path
import shutil
import zipfile

from check_lexicon_questions_100 import ROOT, WAVE, analyze, check, diagnostics, load, primary, read, sha

TOOLS = ROOT / "tools"
FIXTURES = ROOT / "fixtures/lexicon-questions-100"
SCRATCH = ROOT / "target/lexicon-questions-100"
PACKET = "Lexicon-100-Questions"
NAMES = {
    "cs": "Computer Science", "academia": "Academia", "philosophy": "Philosophy",
    "psychology": "Psychology", "christianity": "Christianity", "buddhism": "Buddhism",
    "economics": "Economics", "politics": "Politics", "english": "English Language & Usage",
    "linguistics": "Linguistics", "stats": "Cross Validated", "physics": "Physics",
    "engineering": "Engineering", "cooking": "Seasoned Advice", "music": "Music",
    "photo": "Photography", "writing": "Writing", "literature": "Literature",
    "history": "History", "gis": "Geographic Information Systems",
}


def display(result, rebuilt):
    summary = {k: v for k, v in result.items() if k not in {"rows", "browser"}}
    pages = {}
    owners = primary(rebuilt)
    questions = load(FIXTURES / "questions.json")
    review = load(FIXTURES / "review.json")["assessments"]
    routes = load(SCRATCH / "routes.json")
    tasks = []
    for i, (q, j, r, score) in enumerate(zip(questions, review, routes, result["rows"])):
        lists = r["routes"][6:]
        for path in sorted({p for group in lists for p in group} | {a["path"] for a in j["passages"]}):
            owner = owners[path]
            href = owner["familyHref"]
            check((rebuilt / href).is_file() and (rebuilt / href).resolve().is_relative_to(rebuilt),
                  f"Bad local target {href}")
            pages[path] = {"title": owner.get("familyTitle") or owner["title"], "href": href}
        for k in ["source", "profile", "license_url"]:
            check(q[k].startswith("https://"), k)
        tasks.append({**q, **j, "area": list(result["by_area"])[i // 10],
                      "community_name": NAMES[q["community"]], "routes": lists,
                      "waves": [s["grade"] for s in score["title"]],
                      "scores": {"title": score["title"][-1], "both": score["both"][-1],
                                 "bm25": score["bm25"]}, "wider": score["wider"]})
    payload = {**summary, "tasks": tasks, "pages": pages}
    data = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    template = read(TOOLS / "lexicon_questions_100.html")
    check(template.count("%%STUDY_DATA%%") == 1, "Template marker")
    return template.replace("%%STUDY_DATA%%", data)


def write(target, data):
    with target.open("xb") as f:
        f.write(data.encode("utf-8"))


def package(folder, sources, rebuilt):
    plan = WAVE / "LEXICON-100-QUESTIONS-PLAN.md"
    result, tsv = analyze(FIXTURES, SCRATCH, plan, sources, rebuilt)
    check(load(FIXTURES / "scores.json") == result, "Run the study checker first")
    card = display(result, rebuilt)
    check(not folder.is_relative_to(rebuilt), "Write outside the site")
    folder.mkdir(parents=True, exist_ok=False)
    data = folder / "data"
    data.mkdir()
    write(folder / "START-HERE.html", card)
    for name in ("LICENSE", "LICENSE-CONTENT.md"):
        shutil.copyfile(ROOT / name, folder / name)
    for name in ("questions.json", "lock.json", "review.json", "scores.json"):
        shutil.copyfile(FIXTURES / name, data / name)
    for name in ("routes.json", "browser.json"):
        shutil.copyfile(SCRATCH / name, data / name)
    for suffix in ("PLAN", "INCIDENT", "RESULT"):
        name = "LEXICON-100-QUESTIONS-" + suffix + ".md"
        shutil.copyfile(WAVE / name, data / name)
    source = read(FIXTURES / "SOURCES.md").replace("../../" + WAVE.relative_to(ROOT).as_posix() + "/", "")
    write(data / "SOURCES.md", source)
    write(data / "scores.tsv", tsv)
    details = diagnostics(result, load(FIXTURES / "questions.json"), load(SCRATCH / "routes.json"),
                          load(FIXTURES / "review.json")["assessments"])
    write(data / "diagnostics.json", json.dumps(details, ensure_ascii=False, indent=2) + "\n")
    shutil.copyfile(FIXTURES / "README.md", data / "README.md")
    shutil.copyfile(TOOLS / "check_lexicon_questions_100.py", data / "check_lexicon_questions_100.py")
    shutil.copytree(rebuilt, folder / "site")
    files = sorted(p for p in folder.rglob("*") if p.is_file())
    write(folder / "SHA256SUMS.txt", "".join(
        f"{sha(p)}  {p.relative_to(folder).as_posix()}\n" for p in files))
    print(f"Packed {len(files)} checked files into {folder}")


def archive(folder, dest):
    check(not dest.is_relative_to(folder), "Write ZIP outside the tested package")
    with zipfile.ZipFile(dest, "x", compression=zipfile.ZIP_DEFLATED, compresslevel=7) as z:
        for p in sorted(folder.rglob("*")):
            if not p.is_file():
                continue
            info = zipfile.ZipInfo(PACKET + "/" + p.relative_to(folder).as_posix(),
                                   (2026, 12, 29, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, p.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=7)
    with zipfile.ZipFile(dest) as z:
        check(z.testzip() is None, "Corrupt ZIP")
    digest = sha(dest)
    write(dest.with_suffix(".zip.sha256"), digest + "  " + dest.name + "\n")
    print("Archive", dest, digest)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=SCRATCH / "packet", help="New directory")
    parser.add_argument("--packages", type=Path, help="Folder containing the four historical deliveries")
    parser.add_argument("--rebuilt", type=Path, default=SCRATCH / "rebuilt")
    parser.add_argument("--zip", type=Path, help="Optional path to a new .zip outside --output")
    args = parser.parse_args()
    sources = [(args.packages / f"Lexicon-Wave-{n}/site" if args.packages
                else ROOT / f"target/proof-set-sim-{75+n}") for n in range(1, 5)]
    folder = args.output.resolve()
    if args.zip:
        check(args.zip.suffix == ".zip" and not args.zip.exists()
              and not args.zip.with_suffix(".zip.sha256").exists(), "Use a new .zip path")
    package(folder, sources, args.rebuilt.resolve())
    if args.zip:
        archive(folder, args.zip.resolve())


if __name__ == "__main__":
    main()
