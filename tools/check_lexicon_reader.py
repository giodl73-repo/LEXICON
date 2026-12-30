"""Verify both Lexicon Reader comparisons and reproduce every judgment-based score offline.

Use --packet in the unpacked delivery. In the original build tree, --private
also checks the ordered source queues. Unselected posts are never packaged.
"""
import argparse
from collections import Counter
import csv
import html
import io
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from check_lexicon_questions_100 import (AREAS, LABELS, ROOT, WAVE, Q_HASH, G_HASH,
                                         body, check, grade_one, load, primary, read, sha)
import select_lexicon_reach as select_second
import select_lexicon_reader as select_third

FIX = ROOT / "fixtures"
EARLY, SECOND, LAST = [FIX / ("lexicon-" + s) for s in ("questions-100", "reach", "reader")]
TOOLS = ROOT / "tools"
QUESTIONS = {"original": EARLY / "questions.json", "fresh": SECOND / "fresh-questions.json",
             "third": LAST / "third-questions.json"}
METHODS = ["base", "previous", "ranking", "readings", "combined", "bm25"]
BUDGETS = {"first": ((0,), 1), "title": ((0,), 5), "retry": ((1,), 5), "both": ((0, 1), 5)}
BOOKS = ["before", "site", "lexicon"]
FINAL_REVIEW = "c2b7df8728b5dcdf35c10a75100dfb7e4553cc71297cc230e73a5196e4231d46"
CONTROL = "dc2c84f5c5c3f4eb6e57834752fe4764e5d765643db05be8795a08ab87588904"


def layout(packet):
    root = ROOT / "target"
    if packet:
        return [ROOT / k for k in BOOKS], ROOT / "data", ROOT / "reader-data"
    first, mid, last = [root / p.name for p in (EARLY, SECOND, LAST)]
    return [first / "rebuilt", mid / "frozen", last / "frozen"], mid, last


def verify_hash(p, digest, raw=False):
    check(sha(p, text=not raw) == digest, f"Digest mismatch in {p}")


def safe_target(site, href):
    u = urlsplit(href)
    check(not (u.netloc or u.scheme or "\\" in href or "%" in u.path or u.path.startswith("/")),
          f"Unsafe page reference {href}")
    path = site / u.path
    check(path.resolve().is_relative_to(site.resolve()) and path.is_file(), f"Missing page {path}")
    return path


def verify_lock(folder, cohort, data, private):
    lock = load(folder / "edition-lock.json")
    second = cohort == "fresh"
    study = "REPAIR" if second else "FOLLOW-UP"
    run = "reach" if second else "reader"
    verify_hash(WAVE / f"LEXICON-READER-{study}-PLAN.md", lock["plan_sha256"])
    verify_hash(TOOLS / f"run_lexicon_{run}.js", lock["run_sha256"])
    verify_hash(folder / "pools.json", lock["pools_sha256"])
    check(lock["methods"] == METHODS[int(second):], "Method list changed")
    check(lock["budget"] == dict(group_first=20, read_first=5, queries=2), "Budget changed")
    if second:
        verify_hash(QUESTIONS["original"], lock["questions_sha256"])
        verify_hash(EARLY / "review.json", lock["original_review_sha256"])
        verify_hash(data / "prior-routes.json", lock["prior_routes_sha256"])
        for name, digest in lock["original_results"].items():
            path = folder if name == "original-review.json" else data
            verify_hash(path / name, digest)
    else:
        verify_hash(SECOND / "edition-lock.json", lock["previous_lock_sha256"])
        verify_hash(SECOND / "fresh-review.json", lock["first_fresh_review_sha256"])
        verify_hash(LAST / "known-review.json", lock["known_review_sha256"])
        for name, digest in lock["known_results"].items():
            verify_hash(data / name, digest, raw=True)
    receipt = load(folder / f"{cohort}-review.json")
    verify_hash(folder / f"{cohort}-lock.json", receipt[f"{cohort}_lock_sha256"])
    verify_hash(QUESTIONS[cohort], receipt["questions_sha256"])
    for name in ("routes", "browser"):
        verify_hash(data / f"{cohort}-{name}.json", receipt[name+"_sha256"])
    (select_second if second else select_third).check(packet=not private)
    return lock


def verify_book(site, pin, i, texts):
    for name, digest in pin["files"].items():
        verify_hash(site / name, digest, raw=True)
    manifest = load(site / "manifest.json")
    output = manifest["output"]
    check(not manifest["workspace_dirty_at_render"] and manifest["source_commit"] == pin["commit"]
          and manifest["edition"] == pin["edition"] == "sim-" + str(79+i)
          and output["site_identity"] == pin["identity"], f"Edition identity in {site}")
    check(manifest["site_checks"]["missing_local_targets"] == 0, f"Site links in {site}")
    verify_hash(safe_target(site, output["path"]), output["sha256"], raw=True)
    owners = primary(site)
    check(len(load(site / "search-index.json")) == pin["records"] and
          len(owners) == pin["groups"] == [1023, 1203, 1331][i], f"Index size in {site}")
    check(texts.keys() <= owners.keys(), "Lost a destination")
    for path, owner in owners.items():
        page = safe_target(site, owner["href"])
        normalized = body(page)
        if path in texts:
            check(texts[path] == normalized, f"Changed passage in {page}")
        else:
            check(not i or owner["recordClass"] == "reader-record", path)
            texts[path] = normalized
    return owners


def verify_ui(data, stage, owners, site):
    catalog = load(data / "catalog.json")
    for label, n in [("canonical-entry", 800), ("case", 750), ("reader-record", [180, 308][stage])]:
        check(catalog[label] == dict(n=n, first=n, top5=n, exceptions=[]), "Catalog " + label)
    for cohort in list(QUESTIONS)[:stage+2]:
        receipt = load(data / f"{cohort}-browser.json")
        expect = dict(set=cohort, network=[], errors=[], previous=200, combined=200, deep_links=200)
        if stage:
            expect.update(base=200)
        check(receipt == expect, f"Browser replay {cohort}")
    if not stage:
        return
    ui = load(data / "delivery-ui.json")
    check(ui == dict(articles=308, paragraphs=931, subject_links=308, full_text_links=5687,
                     sources=632, sense_links=820, case_links=181, related=374,
                     widths=[320, 375, 1280], controls=[320, 375, 1280], errors=[], network=[]),
          "Reader receipt")
    check("750 cases at 4 widths, 1,500 exact traces" in read(data / "delivery-atlas.txt"), "Atlas receipt")
    # Source URLs are for further reading. Neither availability nor their contents earn credit.
    statuses = load(data / "source-checks.json")
    refs = []
    for owner in owners.values():
        if owner["recordClass"] == "reader-record":
            doc = read(site / owner["href"]).split("<main ", 1)[1].split("</main>", 1)[0]
            refs.extend(html.unescape(h) for h in re.findall(r'href="(https?://[^"]+)"', doc))
    check(len(refs) == ui["sources"] and set(refs) == statuses.keys(), "Source register")
    check(all(urlsplit(u).hostname and not urlsplit(u).username for u in refs), "Malformed source")
    return dict(occurrences=len(refs), unique=len(statuses),
                statuses={str(k): n for k, n in sorted(Counter(statuses.values()).items())})


def verify_questions():
    verify_hash(QUESTIONS["original"], Q_HASH)
    verify_hash(EARLY / "review.json", G_HASH)
    verify_hash(EARLY / "lock.json", "eafe9390dd0daa177f3a47ae80758fc5670751b889dd312e334e201b3dd495c5")
    verify_hash(EARLY / "scores.json", "b44b5771748a8d7159720db53a6d431f543207492f41198e6a2b6c738e122f91")
    verify_hash(WAVE / "LEXICON-100-QUESTIONS-PLAN.md", load(EARLY / "lock.json")["plan_sha256"])
    verify_hash(TOOLS / "run_lexicon_questions_100.js", CONTROL)
    verify_hash(LAST / "third-review.json", FINAL_REVIEW)
    out = {k: load(p) for k, p in QUESTIONS.items()}
    for qs in out.values():
        check(len(qs) == 100, "Exactly 100 tasks per set")
        for n, q in enumerate(qs, 1):
            check(q["n"] == n and q["requirement"].strip() and q["question"].strip(), "Missing task")
            check(all(urlsplit(q[k]).scheme == "https" and urlsplit(q[k]).hostname
                      for k in ("source", "profile", "license_url", "pool_url")), "Missing attribution")
    return out


def validate_passages(assessments, texts):
    check(len(assessments) == 100, "Incomplete review")
    for i, row in enumerate(assessments, 1):
        check(row["n"] == i and len(row["assessment"]) >= 20, f"Missing assessment {i}")
        seen = set()
        for item in row["passages"]:
            source = item["path"]
            check(source in texts and source not in seen, f"Unknown or repeated page {i}: {source}")
            seen.add(source)
            check(item["grade"] in LABELS[1:] and len(item["anchor"]) >= 16 and
                  item["anchor"] in texts[source], f"No literal evidence {i}: {source}")
            check(len(item["reason"]) >= 25, f"No rationale {i}: {source}")


def reviews(stage, cohort, owners, texts):
    if cohort == "third":
        rows = load(LAST / "third-review.json")["assessments"]
    elif cohort == "fresh":
        rows = load(SECOND / "fresh-review.json")["assessments"]
    else:
        rows = load(EARLY / "review.json")["assessments"]
        extra = load(SECOND / "original-review.json")
        check(extra["questions_sha256"] == Q_HASH and len(extra["assessments"]) == 100, "First review")
        for old, new in zip(rows, extra["assessments"]):
            check(old["n"] == new["n"], "Mismatched question IDs")
            for item in old["passages"]:
                check(item["path"] in owners[0], "Unexpected original passage")
                # The initial protocol matched without case. Show the page's literal case.
                anchor, source = item["anchor"], texts[item["path"]]
                match = re.search(re.escape(anchor), source, flags=re.I)
                check(match and match.group().casefold() == anchor.casefold(), "Missing earlier anchor")
                item["anchor"] = match.group()
                item.setdefault("reason", old["assessment"])
            for item in new["passages"]:
                check(item["path"] in owners[1] and item["path"] not in owners[0], "Expected new material")
            old["passages"].extend(new["passages"])
    if stage and cohort != "third":
        for v in load(LAST / "known-review.json")["sets"][cohort]:
            i = v.pop("n") - 1
            check(0 <= i < 100 and v["path"] not in owners[1], "Unexpected additional assessment")
            rows[i]["passages"].append(v)
    validate_passages(rows, texts)
    check(all(p["path"] in owners[stage+1] for r in rows for p in r["passages"]), "Future evidence")
    return rows


def conditions(stage):
    # A pair names search implementation and index. BM25 uses the same grouped budget.
    old, new = BOOKS[stage:stage+2]
    runs = {"previous": [old, old], "ranking": [new, old], "readings": [old, new],
            "combined": [new, new], "bm25": ["bm25", new]}
    return {"base": ["before", "before"], **runs} if stage else runs


def check_routes(rows, owners, methods):
    check(len(rows) == 100, "Question denominator changed")
    count = 0
    for n, row in enumerate(rows, 1):
        check(row["n"] == n and list(row["routes"]) == list(methods), f"Missing method {n}")
        union = set()
        for method, (_, material) in methods.items():
            runs = row["routes"][method]
            check(len(runs) == 2, f"Expected two queries {n}")
            for group in runs:
                check(len(group) <= 20 and len(set(group)) == len(group), f"Invalid groups {n}")
                check(all(k in owners[BOOKS.index(material)] for k in group), f"Invalid link {n}")
                union.update(group[:5])
        count += len(union)
    return count


def best(evidence, runs, budget):
    """Earliest best single destination. A retry can never add two incomplete answers."""
    attempts, k = BUDGETS[budget]
    win = {"grade": "miss"}
    for attempt in attempts:
        for rank, path in enumerate(runs[attempt][:k], 1):
            grade = evidence.get(path, "miss")
            if LABELS.index(grade) > LABELS.index(win["grade"]):
                win = dict(grade=grade, via=["title", "retry"][attempt], rank=rank, path=path)
    return win


def score(assessment, routes):
    evidence = {p["path"]: p["grade"] for p in assessment["passages"]}
    return dict(n=assessment["n"], wider=max(evidence.values(), default="miss", key=LABELS.index),
                results={k: {b: best(evidence, pair, b) for b in BUDGETS} for k, pair in routes.items()})


def counts(values):
    c = Counter(values)
    return {k: c[k] for k in reversed(LABELS)}


def changes(before, after):
    check(len(before) == len(after), "Unpaired observations")
    table = Counter((a, b) for a, b in zip(before, after))
    wins = sum(n for (a, b), n in table.items() if a != b and b == "direct")
    losses = sum(n for (a, b), n in table.items() if a != b and a == "direct")
    return dict(wins=wins, losses=losses, ties=len(before)-wins-losses,
                transitions={a: {b: table[a, b] for b in LABELS} for a in LABELS})


def action(row):
    if row["results"]["combined"]["title"]["grade"] == "direct":
        return "retain"
    if row["wider"] == "direct":
        return "improve retrieval"
    if row["wider"] == "partial":
        return "complete explanation"
    return "investigate coverage"


def summary(scores, tasks):
    methods = list(scores[0]["results"])

    def grades(m, b, items=scores):
        return [r["results"][m][b]["grade"] for r in items]

    def subgroup(items):
        return {"n": len(items), "previous": counts(grades("previous", "title", items)),
                "combined": counts(grades("combined", "title", items)),
                "both": counts(grades("combined", "both", items)),
                "wider": counts(r["wider"] for r in items)}

    return {
        "totals": {m: {b: counts(grades(m, b)) for b in BUDGETS} for m in methods},
        "vs_previous": {m: {b: changes(grades("previous", b), grades(m, b)) for b in BUDGETS}
                        for m in methods if m != "previous"},
        "combined_vs": {m: {b: changes(grades(m, b), grades("combined", b)) for b in BUDGETS}
                        for m in methods if m not in ("combined", "previous")},
        "wider": counts(r["wider"] for r in scores),
        "diagnosis": {state: [r["n"] for r in scores if action(r) == state]
                      for state in ["retain", "improve retrieval", "complete explanation", "investigate coverage"]},
        "by_task": {k: subgroup([r for q, r in zip(tasks, scores) if q["kind"] == k])
                    for k in sorted({q["kind"] for q in tasks})},
        "by_area": {label: subgroup(scores[i*10:i*10+10]) for i, label in enumerate(AREAS)},
    }


def analyze(packet=False, private=False):
    check(__debug__, "Use Python without -O to preserve selector checks")
    check(not (packet and private), "Unselected titles are excluded from the packet")
    questions = verify_questions()
    sites, mid, final = layout(packet)
    a = verify_lock(SECOND, "fresh", mid, private)
    b = verify_lock(LAST, "third", final, private)
    texts = {}
    pins = [a["previous"], a["combined"], b["combined"]]
    owners = [verify_book(s, p, i, texts) for i, (s, p) in enumerate(zip(sites, pins))]
    verify_ui(mid, 0, owners[1], sites[1])
    refs = verify_ui(final, 1, owners[2], sites[2])
    overview = dict(sites={k: p for k, p in zip(BOOKS, pins)}, sources=refs, stages={})
    prior = load(mid / "prior-routes.json")
    historic = load(EARLY / "review.json")
    check(historic["routes_sha256"] == a["prior_routes_sha256"] and len(prior) == 100, "Initial routes")
    data = {}
    for stage, (tag, folder) in enumerate([("sim-80", mid), ("sim-81", final)]):
        methods = conditions(stage)
        overview["stages"][tag] = dict(methods=methods, cohorts={})
        data[tag] = {}
        for cohort in list(QUESTIONS)[:2+stage]:
            judgments = reviews(stage, cohort, owners, texts)
            rows = load(folder / f"{cohort}-routes.json")
            pool = check_routes(rows, owners, methods)
            scores = [score(j, row["routes"]) for j, row in zip(judgments, rows)]
            if not stage and cohort == "original":
                check(pool == load(SECOND / "original-review.json")["pooled_question_page_pairs"], "Pool")
                for i, (j, row) in enumerate(zip(historic["assessments"], rows)):
                    check(row["routes"]["previous"] == prior[i]["routes"][6:8], "Prior ranking")
                    old = grade_one(j, prior[i]["routes"])
                    new = scores[i]["results"]["previous"]
                    check(new["first"]["grade"] == old["first"][3] and all(
                        new[k] == old[k][3] for k in ("title", "both")), "Prior evidence")
            elif cohort == ("third" if stage else "fresh"):
                receipt = load((LAST if stage else SECOND) / f"{cohort}-review.json")
                check(pool == receipt["pool_count"], "Unseen review pool")
            else:
                earlier = data["sim-80"][cohort]
                for i, row in enumerate(rows):
                    for old, current in [("previous", "base"), ("combined", "previous")]:
                        check(earlier["rows"][i]["routes"][old] == row["routes"][current], "Shared search")
                        check(earlier["scores"][i]["results"][old] == scores[i]["results"][current],
                              "Prior judgment changed")
            report = summary(scores, questions[cohort])
            report.update(pool=pool, credits=sum(len(r["passages"]) for r in judgments),
                          exposure="unseen" if cohort == ("third" if stage else "fresh") else "development")
            overview["stages"][tag]["cohorts"][cohort] = report
            data[tag][cohort] = dict(judgments=judgments, rows=rows, scores=scores)
    return overview, data, questions, owners


def as_json(obj):
    return (json.dumps(obj, indent=2, ensure_ascii=False) + "\n").encode("utf-8")


def tsv(rows):
    out = io.StringIO(newline="")
    writer = csv.writer(out, delimiter="\t", lineterminator="\n")

    def safe(cell):
        word = str(cell)
        return "'" + word if word.lstrip().startswith(("=", "+", "-", "@")) else word

    for row in rows:
        writer.writerow([safe(k) for k in row])
    return out.getvalue().encode("utf-8")


def exports(result):
    overview, data, questions, _ = result
    table = [["edition", "cohort", "exposure", "number", "method", "budget", "grade",
              "via", "rank", "path", "question", "source"]]
    queue = [["number", "area", "community", "task", "question", "minimum_answer", "prior_five",
              "new_first", "new_five", "new_with_retry", "widest_evidence", "priority", "assessment",
              "direct_pages_found", "partial_pages_found", "author", "profile", "source", "license", "license_url"]]
    for edition, cohorts in data.items():
        for cohort, study in cohorts.items():
            label = overview["stages"][edition]["cohorts"][cohort]["exposure"]
            for task, judgment, row in zip(questions[cohort], study["judgments"], study["scores"]):
                n, scores = row["n"], row["results"]
                for method, budgets in scores.items():
                    for budget, item in budgets.items():
                        table.append([edition, cohort, label, n, method, budget, item["grade"],
                                      item.get("via", ""), item.get("rank", ""), item.get("path", ""),
                                      task["question"], task["source"]])
                if cohort == "third":
                    queue.append([n, AREAS[(n-1)//10], task["community"], task["kind"], task["question"],
                                  task["requirement"], scores["previous"]["title"]["grade"],
                                  *(scores["combined"][k]["grade"] for k in ("first", "title", "both")),
                                  row["wider"], action(row), judgment["assessment"],
                                  *[" | ".join(p["path"] for p in judgment["passages"] if p["grade"] == g)
                                    for g in ("direct", "partial")],
                                  *(task[k] for k in ("author", "profile", "source", "license", "license_url"))])
    check(len(table) == 11201 and len(queue) == 101, "Export denominators")
    return {"summary.json": as_json(overview), "outcomes.tsv": tsv(table), "next-work.tsv": tsv(queue)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--packet", action="store_true")
    parser.add_argument("--private", action="store_true")
    parser.add_argument("--record", action="store_true", help="Record the three derived ledgers once")
    args = parser.parse_args()
    check(not (args.packet and args.record), "Never write to the packet")
    result = analyze(args.packet, args.private)
    for name, expected in exports(result).items():
        file = LAST / name
        if args.record and not file.exists():
            with file.open("xb") as out:
                out.write(expected)
        check(read(file).encode() == expected, f"Recalculated results differ in {file}")
    for edition, stage in result[0]["stages"].items():
        for cohort, info in stage["cohorts"].items():
            print(edition, cohort, info["exposure"], info["totals"]["combined"]["title"])
    print("All budgets, direct gains and losses, literal passages, prior scores and browser receipts verified.")


if __name__ == "__main__":
    main()
