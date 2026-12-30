"""Recreate the Wave 5 comparison tables and verify the separate editorial leads.

The scored comparison is an input. This program cannot rewrite a lock or a
judgment. Additional passages are never added to any scored retrieval.
"""
from collections import Counter
from pathlib import Path
import argparse
import csv
import io
import json
import re

import check_lexicon_destination as study
from check_lexicon_destination import F, SETS, KNOWN, METHODS, LABELS, check, load, read

NAMES = {
    "cs": "Computer Science", "academia": "Academia", "philosophy": "Philosophy",
    "psychology": "Psychology", "christianity": "Christianity", "buddhism": "Buddhism",
    "economics": "Economics", "politics": "Politics", "english": "English Language & Usage",
    "linguistics": "Linguistics", "stats": "Cross Validated", "physics": "Physics",
    "engineering": "Engineering", "cooking": "Seasoned Advice", "music": "Music",
    "photo": "Photography", "writing": "Writing", "literature": "Literature",
    "history": "History", "gis": "Geographic Information Systems",
}
DIAG = F / "diagnosis.json"
TABLES = ["outcomes.tsv", "next-work.tsv", "summary.json"]


def highest(values):
    return max(values, key=LABELS.index, default="miss")


def rank(k, runs):
    return [row.index(k) + 1 if k in row else None for row in runs]


def tsv(rows):
    stream = io.StringIO(newline="")
    writer = csv.writer(stream, delimiter="\t", lineterminator="\n")
    for row in rows:
        writer.writerow(("'" + s if s.lstrip().startswith(("=", "+", "-", "@")) else s)
                        for value in row for s in [str(value) if value is not None else ""])
    return stream.getvalue()


def diagnose(screens, passages, items, pages, texts, rows):
    """Check each lead against the actual page and its recorded query lists."""
    details = load(DIAG)
    check(len(details["items"]) == len(screens) == 100, "Fourth review length")
    counts = Counter()
    probes = pairs = 0
    search = {p: s.partition("Sources and provenance")[0] for p, s in texts.items()
              if p != "guides/atlas/INDEX.md"}
    for k, (review, action, pool, result, runs) in enumerate(zip(
            passages, details["items"], screens, items, rows, strict=True), 1):
        check(review["n"] == action["n"] == result["n"] == k, "Diagnosis order")
        probe = re.compile(action["probe"], re.I | re.ASCII)
        found = {key for key, content in search.items() if key not in pool and probe.search(content)}
        check(len(found) == action["candidates"], f"Unexpected candidates on {k}: {len(found)}")
        probes += len(found)
        check(len(action["next"]) > 32, f"Missing next step {k}")
        used = set()
        for rec in action["additional"]:
            key = rec["path"]
            check(key in found and key not in used and key in pages, f"Outside search {k}")
            check(rec["grade"] in LABELS[1:] and len(rec["reason"]) > 24, f"Extra judgment {k}")
            check(len(rec["anchor"]) >= 16 and rec["anchor"] in texts[key], f"Extra passage {k}")
            used.add(key)
            pairs += 1
        evidence = review["passages"] + action["additional"]
        anywhere = highest(p["grade"] for p in evidence)
        current = result["results"]["combined"]
        choice = action["priority"]
        if current["title"]["grade"] == "direct":
            check(choice == "review", f"Already direct {k}")
        elif anywhere == "direct":
            check(choice == "route", f"Routing {k}")
        elif anywhere == "partial":
            check(choice == "extend", f"Extension {k}")
        else:
            check(choice in {"commission", "document"}, f"Missing evidence {k}")
        counts[choice] += 1
        action["leads"] = [dict(p, positions=rank(p["path"], runs["routes"]["combined"]))
                           for p in evidence]
    return details, dict(destinations=len(search), candidates=probes, leads=pairs,
                         actions={k: counts[k] for k in details["work"]})


def exports(packet=False):
    _, folder, _ = study.folders(packet)
    versions, books, texts = study.books(packet)
    check(study.edition_lock(versions, books, packet) == load(study.PRODUCT), "Edition changed")
    check(study.review_lock(folder) == load(study.RESULT), "Study changed")
    record = load(F / "scores.json")
    judgments = study.known(texts)
    judgments["fourth"] = load(F / "fourth-review.json")["assessments"]
    rows = {}
    questions = {}
    metrics = {}
    outcomes = [["set", "question_id", "community", "kind", "question", "retry",
                 "author", "profile", "post", "license", "license_url",
                 "previous_first", "previous_title", "previous_retry", "previous_both",
                 "combined_first", "combined_title", "combined_retry", "combined_both",
                 "best_attempt", "best_rank", "best_destination", "requirement"]]
    for tag, path in SETS.items():
        questions[tag] = load(path)
        rows[tag], screens = study.receipt(folder, tag, books)
        result = study.score(tag, judgments[tag], rows[tag], screens)
        check(result == record[tag], f"Score mismatch {tag}")
        metrics[tag] = {key: result[key] for key in ["n", "pooled_pairs", "totals", "changes"]}
        for q, item in zip(questions[tag], result["items"], strict=True):
            best = item["results"]["combined"]["both"]
            outcomes.append([tag, q["n"], q["community"], q["kind"], q["question"], q["retry"],
                             q["author"], q["profile"], q["source"], q["license"], q["license_url"],
                             *[item["results"][m][b]["grade"] for m in ("previous", "combined")
                               for b in study.BUDGETS], best.get("via"), best.get("rank"),
                             best.get("path"), q["requirement"]])
    latest = record["fourth"]["items"]
    details, wider = diagnose(study.pools(rows["fourth"], books), judgments["fourth"], latest,
                              books[82], texts[82], rows["fourth"])
    corrections = [["question_id", "community", "assignment", "previous_title", "combined_title",
                    "combined_both", "additional_leads", "why", "next", "credit_and_title"]]
    for act, q, row, mark in zip(details["items"], questions["fourth"], latest, judgments["fourth"], strict=True):
        method = row["results"]
        extra = " | ".join(p["path"] for p in act["additional"])
        corrections.append([q["n"], q["community"], act["priority"], method["previous"]["title"]["grade"],
                            method["combined"]["title"]["grade"], method["combined"]["both"]["grade"],
                            extra, mark["assessment"], act["next"], f"outcomes.tsv fourth {q['n']}"])
    summary = dict(methods=list(METHODS), development=KNOWN, held_out="fourth", samples=metrics,
                   communities=len(NAMES), distinct_accounts=len({q["account_key"] for group in questions.values()
                                                                  for q in group}),
                   kinds=dict(Counter(q["kind"] for q in questions["fourth"])),
                   post_score_diagnosis=wider)
    check(summary["distinct_accounts"] == 400 and len(outcomes) == 401, "Selection")
    data = {TABLES[0]: tsv(outcomes), TABLES[1]: tsv(corrections),
            TABLES[2]: study.encode(summary)}
    return data, (record, books, questions, judgments, rows, details)


def check_exports(exports):
    for name, data in exports.items():
        check(read(F / name) == data, name)
    print("400 comparisons, 100 editorial decisions and evidence for diagnostic leads reproduced.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--packet", action="store_true")
    parser.add_argument("--create", action="store_true", help="Create only the three absent derived tables")
    args = parser.parse_args()
    data, _ = exports(args.packet)
    if args.create:
        check(not args.packet and all(not (F / name).exists() for name in data), "Use existing tables")
        for key, value in data.items():
            with (F / key).open("x", encoding="utf-8", newline="\n") as handle:
                handle.write(value)
    check_exports(data)
    print(json.loads(data["summary.json"])["post_score_diagnosis"])


if __name__ == "__main__":
    main()
