"""Assemble or verify the internal Wave 4 Reader packet. The three books stay byte-for-byte intact."""
import argparse
import html
import json
from pathlib import Path
import shutil
import zipfile

from check_lexicon_reader import (AREAS, BOOKS, EARLY, LAST, ROOT, SECOND, TOOLS, WAVE, analyze,
                                  check, exports, layout, read, sha)

PACKET = "Lexicon-Wave-4-Reader"
REVIEW = TOOLS / "lexicon_reader_review"
PRIVATE = ROOT / "target/lexicon-reader"
NAMES = {
    "cs": "Computer Science", "academia": "Academia", "philosophy": "Philosophy",
    "psychology": "Psychology", "christianity": "Christianity", "buddhism": "Buddhism",
    "economics": "Economics", "politics": "Politics", "english": "English Language & Usage",
    "linguistics": "Linguistics", "stats": "Cross Validated", "physics": "Physics",
    "engineering": "Engineering", "cooking": "Seasoned Advice", "music": "Music",
    "photo": "Photography", "writing": "Writing", "literature": "Literature",
    "history": "History", "gis": "Geographic Information Systems",
}


PROGRAMS = [
    "check_lexicon_questions_100.py", "run_lexicon_questions_100.js",
    "check_lexicon_reader.py", "package_lexicon_reader.py",
    "run_lexicon_reach.js", "run_lexicon_reader.js",
    "select_lexicon_reach.py", "select_lexicon_reader.py",
    "freeze_lexicon_reach.py", "freeze_lexicon_reader.py",
]
RECORDS = [
    (EARLY, "questions.json lock.json review.json scores.json SOURCES.md"),
    (SECOND, "pools.json edition-lock.json original-review.json fresh-lock.json "
             "fresh-questions.json fresh-review.json"),
    (LAST, "pools.json edition-lock.json known-review.json third-lock.json "
           "third-questions.json third-review.json next-work.tsv outcomes.tsv summary.json README.md"),
]
PLANS = ["100-QUESTIONS-PLAN", "100-QUESTIONS-INCIDENT", "100-QUESTIONS-RESULT",
         "READER-REPAIR-PLAN", "READER-FOLLOW-UP-PLAN", "READER-REPAIR-RESULT"]
TASK_FIELDS = "n question retry requirement author license profile license_url source community kind".split()


def display(result):
    info, results, questions, books = result
    tasks = {s: [{k: q[k] for k in TASK_FIELDS} for q in rows] for s, rows in questions.items()}
    paths = sorted(books[-1])
    idx = {path: n for n, path in enumerate(paths)}
    pages = []
    for path in paths:
        owner = books[-1][path]
        sites = [k for k, b in zip(BOOKS, books) if path in b]
        check(all(b[path]["href"] == owner["href"] for b in books if path in b), path)
        pages.append(dict(title=owner.get("familyTitle") or owner["title"], href=owner["href"], sites=sites))
    rounds = {}
    for tag, sets in results.items():
        stage = info["stages"][tag]
        panel = dict(methods=stage["methods"], sets={})
        for cohort, sample in sets.items():
            summary = stage["cohorts"][cohort]
            tab = {k: summary[k] for k in ("exposure", "diagnosis", "totals", "vs_previous")}
            show = []
            for j, r in zip(sample["judgments"], sample["rows"]):
                passages = [dict(page=idx[p["path"]], grade=p["grade"], anchor=p["anchor"], reason=p["reason"])
                            for p in j["passages"]]
                runs = {k: [[idx[p] for p in seq] for seq in pair] for k, pair in r["routes"].items()}
                show.append(dict(n=j["n"], assessment=j["assessment"], passages=passages, runs=runs))
            panel["sets"][cohort] = dict(summary=tab, rows=show)
        rounds[tag] = panel
    data = dict(areas=AREAS, names=NAMES, pages=pages, tasks=tasks, rounds=rounds)
    return "window.LEXICON_REVIEW=" + json.dumps(data, ensure_ascii=True, separators=(",", ":")).replace(
        "<", r"\u003c") + ";\n"


def credits(questions):
    def link(q, field, label):
        return '<a rel="noreferrer" href="' + html.escape(q[field]) + '">' + html.escape(label) + '</a>'

    parts = ['<!doctype html><html lang="en"><meta charset="utf-8">',
             '<meta name="viewport" content="width=device-width,initial-scale=1">',
             '<title>Question credits · Lexicon</title><link rel="stylesheet" href="review/reader.css">',
             '<body class="credits"><main class="wrap"><p><a href="START-HERE.html">← Study</a></p>',
             '<h1>Question credits</h1><p>The 300 titles are from Stack Exchange. Links lead to '
             'the post, the account credited in the public data and the applicable Creative Commons '
             'license. HTML entities have been decoded. Short search queries and answer requirements '
             'are editorial additions. No post bodies or forum answers are included.</p>',
             '<p>Original Lexicon content © 2026 Gio Della-Libera under '
             '<a href="LICENSE-CONTENT.md">CC BY-NC 4.0</a>. '
             'Third-party titles retain their separate licenses. '
             '<a href="LICENSE">Software license</a>.</p>']
    for label, key in zip(("First", "Second", "Final"), ("original", "fresh", "third")):
        parts.append(f'<section id="{key}"><h2>{label} 100</h2><ol>')
        for q in questions[key]:
            parts.append("<li>" + link(q, "source", q["question"]) + "<br>" +
                         html.escape(NAMES[q["community"]]) + " · " + link(q, "profile", q["author"]) +
                         " · " + link(q, "license_url", q["license"]) + "</li>")
        parts.append("</ol></section>")
    return "\n".join(parts) + "</main></body></html>\n"


def write(path, source):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("xb") as handle:
        handle.write(source.encode("utf-8"))


def files(folder):
    for p in sorted(folder.rglob("*"), key=lambda k: k.relative_to(folder).as_posix()):
        check(not p.is_symlink(), f"Unexpected symbolic link {p}")
        if p.is_file() and "__pycache__" not in p.parts:
            yield p


def inventory(folder):
    return "".join(f"{sha(p)}  {p.relative_to(folder).as_posix()}\n"
                   for p in files(folder) if p != folder / "FILES.sha256")


def validate_outputs(result):
    for name, expected in exports(result).items():
        check(read(LAST / name).encode() == expected, "Recalculation failed for " + name)


def verify(folder, records=True):
    check(read(folder / "FILES.sha256") == inventory(folder), "Packet integrity check failed")
    if records:
        check(folder == ROOT, "Run verification from the unpacked tools folder")
        result = analyze(packet=True)
        validate_outputs(result)
        check(read(folder / "review/results.js") == display(result), "Review data differs")
        check(read(folder / "CREDITS.html") == credits(result[2]), "Title register differs")
    print("Verified", len(read(folder / "FILES.sha256").splitlines()), "inventory entries in", folder)


def package(folder):
    check(not folder.exists(), "Choose a new directory")
    sites, middle, final = layout(False)
    for site in sites:
        check(not folder.is_relative_to(site), "Keep the render directories unchanged")
    result = analyze()
    validate_outputs(result)
    folder.mkdir(parents=True)
    for directory, site in zip(BOOKS, sites):
        shutil.copytree(site, folder / directory)
    for path, names in RECORDS:
        for name in names.split():
            write(folder / path.relative_to(ROOT) / name, read(path / name))
    for program in PROGRAMS:
        write(folder / "tools" / program, read(TOOLS / program))
    for key in PLANS:
        source = WAVE / f"LEXICON-{key}.md"
        write(folder / source.relative_to(ROOT), read(source))
    for name in ("LICENSE", "LICENSE-CONTENT.md"):
        write(folder / name, read(ROOT / name))
    for source, relative in [(middle, "data"), (final, "reader-data")]:
        target = folder / relative
        target.mkdir()
        names = ["catalog.json", "original-routes.json", "original-browser.json",
                 "fresh-routes.json", "fresh-browser.json"]
        if source == middle:
            names.append("prior-routes.json")
        else:
            names.extend(["third-routes.json", "third-browser.json", "source-checks.json",
                          "delivery-ui.json", "delivery-atlas.txt"])
        for name in names:
            shutil.copyfile(source / name, target / name)
    for source, target in [("index.html", "START-HERE.html"), ("README.txt", "README.txt"),
                           ("reader.css", "review/reader.css"), ("reader.js", "review/reader.js")]:
        write(folder / target, read(REVIEW / source))
    write(folder / "review/results.js", display(result))
    write(folder / "CREDITS.html", credits(result[2]))
    write(folder / "FILES.sha256", inventory(folder))
    verify(folder, records=False)


def archive(folder, dest):
    check(not dest.is_relative_to(folder), "Keep the archive outside the packet")
    check(dest.suffix == ".zip" and not dest.exists() and not dest.with_suffix(".zip.sha256").exists(),
          "Use a new .zip path")
    with zipfile.ZipFile(dest, "x") as z:
        for p in files(folder):
            entry = zipfile.ZipInfo(PACKET + "/" + p.relative_to(folder).as_posix(), (2026, 12, 30, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            z.writestr(entry, p.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=7)
    with zipfile.ZipFile(dest) as z:
        check(z.testzip() is None, "ZIP integrity failure")
    digest = sha(dest)
    write(dest.with_suffix(".zip.sha256"), digest + "  " + dest.name + "\n")
    print("Archive", dest, digest)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--packet", action="store_true", help="Verify this unpacked packet")
    parser.add_argument("--output", type=Path, default=PRIVATE / "packet")
    parser.add_argument("--zip", type=Path)
    args = parser.parse_args()
    if args.packet:
        verify(ROOT)
        return
    folder = args.output.resolve()
    package(folder)
    if args.zip:
        archive(folder, args.zip.resolve())


if __name__ == "__main__":
    main()
