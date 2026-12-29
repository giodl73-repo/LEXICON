"""Verify Lexicon's four-edition question study without downloading anything.

Run tools/run_lexicon_questions_100.js first. The compact delivered copy can
also check the frozen rankings and evidence offline using --packet.
"""
import argparse
from collections import Counter
import csv
import hashlib
import html
import io
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
WAVE = ROOT / "context/waves/2026-08-21-funded-domain-gap-roadmap"
LABELS = ["miss", "partial", "direct"]
AREAS = ["Computing and research", "Mind and argument", "Religion", "Society",
         "Language", "Mathematics and science", "Technology and practice", "Arts",
         "Literature", "History and place"]
Q_HASH = "c0cfe4974580ae760e3d9a6bb32168059b00b6fca270d9ad6a53382e91e8ddf3"
G_HASH = "c5cfc90758d88e210ee56979933703f10057272cb89c96542722fd2fc5ca50d1"
S_HASH = "6de428c5a23ddfa51c814d75faebd920ab320364fc3bcdbfb8e2f92bc94a4b60"


def check(ok, message):
    if not ok:
        raise ValueError(message)


def read(p):
    return p.read_text(encoding="utf-8")


def load(p):
    return json.loads(read(p))


def sha(p, text=False):
    return hashlib.sha256(read(p).encode("utf-8") if text else p.read_bytes()).hexdigest()


def body(path):
    """Normalize running text and table cells, excluding navigation and related links."""
    doc = read(path)
    check(doc.count("<main ") == 1, f"No single main region in {path}")
    main = doc.split("<main ", 1)[1].split(">", 1)[1].split("</main>")[0]
    main = re.sub(r"<(nav|aside|script|style)\b[^>]*>.*?</\1>", " ", main, flags=re.S)
    return " ".join(html.unescape(re.sub(r"<[^>]*>", " ", main)).split())


def primary(site):
    rows = load(site / "search-index.json")
    owners = {r["path"]: r for r in rows if r["familyKey"] == r["path"]}
    for r in rows:
        check(owners[r["familyKey"]]["href"] == r["familyHref"], r["path"])
    return owners


def grade_one(judgment, routes):
    evidence = {v["path"]: v["grade"] for v in judgment["passages"]}
    check(len(evidence) == len(judgment["passages"]), "Duplicate page judgment")
    check(set(evidence.values()) <= {"direct", "partial"}, "Unknown grade")
    check(len(routes) == 9, "Expected four pairs and one control")

    def best(*indices, k=5):
        items = [(LABELS.index(evidence.get(p, "miss")), -i, -j, p)
                 for i in indices for j, p in enumerate(routes[i][:k], 1)]
        grade, i, j, p = max(items, default=(0, 0, 0, ""))
        if not grade:
            return {"grade": "miss"}
        origin = "control" if -i == 8 else ("retry" if -i % 2 else "title")
        return {"grade": LABELS[grade], "via": origin, "rank": -j, "path": p}

    return {
        "n": judgment["n"],
        "first": [best(i, k=1)["grade"] for i in range(0, 8, 2)],
        "title": [best(i) for i in range(0, 8, 2)],
        "both": [best(i, i+1) for i in range(0, 8, 2)],
        "bm25": best(8),
        "wider": LABELS[max((LABELS.index(s) for s in evidence.values()), default=0)],
    }


def summarize(rows, questions):
    def counts(values):
        c = Counter(values)
        return {key: c[key] for key in reversed(LABELS)}

    def group(items):
        return {"n": len(items),
                "title": counts(r["title"][3]["grade"] for r in items),
                "both": counts(r["both"][3]["grade"] for r in items),
                "wider": counts(r["wider"] for r in items)}

    waves = []
    for i in range(4):
        waves.append({"wave": i+1, "first": counts(r["first"][i] for r in rows),
                      "title": counts(r["title"][i]["grade"] for r in rows),
                      "both": counts(r["both"][i]["grade"] for r in rows)})
    changes = {}
    for row in rows:
        before, after = (g["grade"] for g in row["title"][2:])
        changes.setdefault(before + " to " + after, []).append(row["n"])
    return {"waves": waves, "bm25": counts(r["bm25"]["grade"] for r in rows),
            "wider": counts(r["wider"] for r in rows), "changes": changes,
            "by_task": {kind: group([r for r, q in zip(rows, questions) if q["kind"] == kind])
                        for kind in dict.fromkeys(q["kind"] for q in questions)},
            "by_area": {area: group(rows[i*10:i*10+10]) for i, area in enumerate(AREAS)}}


def score_table(rows, questions, judgments):
    out = io.StringIO(newline="")
    writer = csv.writer(out, delimiter="\t", lineterminator="\n")
    writer.writerow(["id", "area", "community", "task", "question", "retry", "minimum_answer",
                     "original_route", "wave1", "wave2", "wave3", "wave4",
                     "wave4_best_rank", "wave4_best_page", "with_retry", "bm25", "wider_review",
                     "editorial_note", "original_post", "author", "author_url", "title_license"])
    for s, q, j in zip(rows, questions, judgments):
        top = s["title"][-1]
        row = [s["n"], AREAS[(s["n"]-1)//10], q["community"], q["kind"], q["question"],
               q["retry"], q["requirement"], "blocked", *(r["grade"] for r in s["title"]),
               top.get("rank", ""), top.get("path", ""), s["both"][-1]["grade"],
               s["bm25"]["grade"], s["wider"], j["assessment"], q["source"],
               q["author"], q["profile"], q["license_url"]]
        writer.writerow([("'" + c if isinstance(c, str) and c.lstrip().startswith(("=", "+", "-", "@"))
                           else c) for c in row])
    return out.getvalue()


def browser_record(data):
    expected = [(wave, mode) for wave in range(1, 5) for mode in ("original", "restored")]
    expected.append((4, "rebuilt"))
    check([(v["wave"], v["mode"]) for v in data] == expected, "Browser conditions missing")
    for v in data:
        original = v["mode"] == "original"
        check(v["searches"] == 200, v)
        check(v["blank_status"] == (200 if original else 0), v)
        check(v["expected_lists"] == (0 if original else 200), v)
        check(v["with_groups"] == (0 if original else [196, 197, 198, 198][v["wave"]-1]), v)


def diagnostics(result, questions, ranked, review):
    """Post-hoc descriptions using only the locked routes and previously rated pages."""
    rows = result["rows"]
    groups = [r["routes"][6][:5] for r in ranked]
    miss = [r for r in rows if r["title"][-1]["grade"] == "miss"]
    missed = {grade: [r["n"] for r in miss if r["wider"] == grade] for grade in reversed(LABELS)}
    comparison_ids = {q["n"] for q in questions if q["kind"] == "Distinction"}
    key = "tables/entries/paired-comparison.md"
    paired = {"in_five": [i for i in sorted(comparison_ids) if key in groups[i - 1]],
              "first": [i for i in sorted(comparison_ids) if key == groups[i - 1][0]]}
    guides = []
    for index, label in [(6, "title"), (7, "retry")]:
        shown = [(i+1, p) for i, item in enumerate(ranked) for p in item["routes"][index][:5]
                 if p.startswith("guides/atlas/") and p != "guides/atlas/INDEX.md"]
        credits = [(n, p) for n, p in shown if any(
            a["path"] == p for a in review[n - 1]["passages"])]
        guides.append({"query": label, "appearances": len(shown), "distinct_recipes": len({p for _, p in shown}),
                       "questions": sorted({n for n, _ in shown}), "credited": credits})
    control = Counter((r["title"][-1]["grade"], r["bm25"]["grade"]) for r in rows)
    short = [r["n"] for r in rows if r["title"][-1]["grade"] != r["both"][-1]["grade"]]
    check([len(v) for v in missed.values()] == [5, 12, 63], missed)
    check(len(paired["in_five"]) == 30 and len(paired["first"]) == 10, paired)
    check(len(guides[0]["questions"]) == 29 and guides[0]["appearances"] == 44
          and not guides[0]["credited"], guides[0])
    check(sum(map(len, groups)) == 500, "Wave 4 budget")
    check(short == [9, 31, 34, 56, 57], short)
    return {"wave4_title_misses_by_wider_evidence": missed,
            "wave4_retry_improvements": short, "paired_comparison_among_40_distinctions": paired,
            "atlas_excluding_index": guides,
            "wave4_title_to_bm25": {a + " to " + b: control[a, b] for a in LABELS for b in LABELS}}


def verify_files(folder):
    """Validate the complete packet contents against the supplied local file list."""
    folder = folder.resolve()
    expected = set()
    for line in read(folder / "SHA256SUMS.txt").splitlines():
        digest, rel = line.split("  ", 1)
        p = (folder / rel).resolve()
        check(p.is_relative_to(folder) and p.is_file(), rel)
        check(rel not in expected and sha(p) == digest, rel)
        expected.add(rel)
    actual = {p.relative_to(folder).as_posix() for sub in ("site", "data")
              for p in (folder / sub).rglob("*") if p.is_file() and "__pycache__" not in p.parts}
    check(actual | {"START-HERE.html", "LICENSE", "LICENSE-CONTENT.md"} == expected,
          "Unexpected or missing study files")
    print("Verified", len(expected), "files against SHA256SUMS.txt")


def analyze(data, scratch, plan, originals, rebuilt):
    lock = load(data / "lock.json")
    check(sha(data / "lock.json", True) == "eafe9390dd0daa177f3a47ae80758fc5670751b889dd312e334e201b3dd495c5",
          "Protocol lock changed")
    q = load(data / "questions.json")
    review = load(data / "review.json")
    check(sha(data / "questions.json", True) == review["questions_sha256"]
          == lock["questions_sha256"] == Q_HASH, "Question list changed")
    check(sha(data / "review.json", True) == G_HASH, "Review changed")
    check(sha(plan, True) == lock["plan_sha256"], "Plan changed")
    check(sha(scratch / "routes.json", True) == review["routes_sha256"], "Rankings changed")
    judgments = review["assessments"]
    routes = load(scratch / "routes.json")
    check(len(q) == len(judgments) == len(routes) == 100, "Denominator must be 100")
    check(len(set(z["account_key"] for z in q)) == len(set(z["source"] for z in q)) == 100,
          "Repeated account or post")
    check(list(Counter(z["community"] for z in q).values()) == [5] * 20, "Community allocation")
    check(Counter(z["kind"] for z in q) ==
          {"Meaning": 20, "Distinction": 40, "Open": 20, "Application": 20}, "Task allocation")
    browser = load(scratch / "browser.json")
    browser_record(browser)
    current = primary(rebuilt)
    for key in ("search-index.json", "assets/search.js", "assets/site-data.js"):
        check(sha(rebuilt / key) == lock["editions"][-1]["hashes"][key], key)
    check(sha(rebuilt / "assets/search.js") == S_HASH, "Search logic changed")
    manifest = load(rebuilt / "manifest.json")
    check(manifest["edition"] == "sim-79" and not manifest["workspace_dirty_at_render"],
          "Expected clean Wave 4 build")
    check(manifest["site_checks"]["missing_local_targets"] == 0, "Missing local route")
    home = read(rebuilt / "index.html")
    check(home.count('id="proof-search-view"') == 1 and "Browse 800 Tables A-Z" in home, "Home")
    indexes = []
    for ed, directory in zip(lock["editions"], originals):
        for file, h in ed["hashes"].items():
            check(sha(directory / file) == h, file)
        check('id="proof-search-view"' not in read(directory / "index.html"), "Archive changed")
        indexes.append(primary(directory))

    scored = []
    pairs = 0
    for n, (question, j, r) in enumerate(zip(q, judgments, routes), 1):
        check(question["n"] == j["n"] == r["n"] == n, "ID order")
        check(j["assessment"] and question["requirement"], n)
        for i, keys in enumerate(r["routes"]):
            check(len(keys) == len(set(keys)) <= 20, n)
            lookup = indexes[i//2] if i < 8 and indexes else current
            check(all(p in lookup and p in current for p in keys), n)
        pairs += len({p for route in r["routes"] for p in route[:5]})
        for a in j["passages"]:
            p, key = a["path"], a["anchor"].casefold()
            check(p in current and len(key) >= 15, n)
            for folder, idx in [*zip(originals, indexes), (rebuilt, current)]:
                if p in idx:
                    doc = folder / idx[p]["href"]
                    check(key in body(doc).casefold(), f"Missing passage for {n} in {doc}")
        scored.append(grade_one(j, r["routes"]))
    check(pairs == review["pooled_question_page_pairs"], "Wrong pool")
    result = summarize(scored, q)
    result["browser"] = browser
    result["rows"] = scored
    return result, score_table(scored, q, judgments)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--packet", type=Path, help="Recheck scores in an extracted study folder")
    parser.add_argument("--packages", type=Path, help="Folder containing the four archived deliveries")
    parser.add_argument("--rebuilt", type=Path, help="Directory containing the repaired edition")
    parser.add_argument("--record", action="store_true", help="Write the initial scorecard after review")
    args = parser.parse_args()
    if args.packet:
        check(not args.record and not args.packages and not args.rebuilt, "Packet is read-only")
        verify_files(args.packet)
        data = scratch = args.packet / "data"
        plan = data / "LEXICON-100-QUESTIONS-PLAN.md"
        rebuilt = args.packet / "site"
        originals = []
    else:
        data = ROOT / "fixtures/lexicon-questions-100"
        scratch = ROOT / "target/lexicon-questions-100"
        plan = WAVE / "LEXICON-100-QUESTIONS-PLAN.md"
        rebuilt = args.rebuilt or scratch / "rebuilt"
        originals = [(args.packages / f"Lexicon-Wave-{n}/site" if args.packages
                      else ROOT / f"target/proof-set-sim-{75+n}") for n in range(1, 5)]
    result, tsv = analyze(data, scratch, plan, originals, rebuilt)
    summary = json.dumps(result, ensure_ascii=False, indent=2) + "\n"
    if args.record:
        with (data / "scores.json").open("x", encoding="utf-8", newline="\n") as stream:
            stream.write(summary)
    check(read(data / "scores.json") == summary, "Scores differ")
    details = diagnostics(result, load(data / "questions.json"), load(scratch / "routes.json"),
                          load(data / "review.json")["assessments"])
    text = json.dumps(details, ensure_ascii=False, indent=2) + "\n"
    if args.packet:
        check(read(data / "scores.tsv") == tsv, "Export differs")
        check(read(data / "diagnostics.json") == text, "Diagnostics differ")
    else:
        (scratch / "scores.tsv").write_bytes(tsv.encode("utf-8"))
        (scratch / "diagnostics.json").write_bytes(text.encode("utf-8"))
    for stats in result["waves"]:
        print("Wave", stats["wave"], "Title", stats["title"], "With retry", stats["both"])
    print("Control", result["bm25"], "Wider review", result["wider"])
    print("Verified all 100 questions and all positive evidence anchors.",
          "Receipt replay only." if args.packet else "All four original editions checked.")


if __name__ == "__main__":
    main()
