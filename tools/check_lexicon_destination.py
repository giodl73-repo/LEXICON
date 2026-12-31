"""Verify and replay the paired sim-81 / sim-82 lookup study.

The resolver reads the two sealed editions. Judgments refer to a single
visible destination. Build-time shortcuts, guesses and linked pages do
not supply credit. The offline packet uses the same scorer and budgets.
"""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
import subprocess

from check_lexicon_questions_100 import ROOT, WAVE, LABELS, body, check, primary, read, load, sha
from check_lexicon_reader import best, counts, changes, validate_passages, safe_target, BUDGETS
from select_lexicon_destination import check as verify_selection

FIX = ROOT / "fixtures"
F = FIX / "lexicon-destination"
EARLY = FIX / "lexicon-questions-100"
SECOND = FIX / "lexicon-reach"
THIRD = FIX / "lexicon-reader"
WORK = ROOT / "target/wave5"
PRODUCT = F / "edition-lock.json"
RESULT = F / "comparison-lock.json"
SETS = dict(original=EARLY / "questions.json", fresh=SECOND / "fresh-questions.json",
            third=THIRD / "third-questions.json", fourth=F / "fourth-questions.json")
KNOWN = list(SETS)[:3]
METHODS = dict(previous=(81, 81), ranking=(82, 81), material=(81, 82),
               combined=(82, 82), bm25=("BM25", 82))
TOOLS = ["run_lexicon_destination.js", "run_lexicon_questions_100.js",
         "check_lexicon_destination.py", "select_lexicon_destination.py",
         "freeze_lexicon_destination.py", "check_lexicon_reader.py",
         "check_lexicon_questions_100.py", "select_lexicon_reach.py",
         "freeze_lexicon_reach.py", "select_lexicon_reader.py", "freeze_lexicon_reader.py"]
MANIFEST = ["manifest.json", "assets/site-data.js", "assets/search.js", "assets/site.css",
            "search-index.json", "index.html", "readings.html", "atlas.html"]
BUDGET = {"records_before_grouping": 20, "groups_read": 5, "retries": 1}
EARLIER = [EARLY / "lock.json", EARLY / "review.json", SECOND / "original-review.json",
           SECOND / "fresh-review.json", THIRD / "known-review.json", THIRD / "third-review.json",
           THIRD / "edition-lock.json"]


def relative(p):
    return p.relative_to(ROOT).as_posix()


def digest(p):
    return sha(p, text=True)


def encode(x):
    return json.dumps(x, indent=2, ensure_ascii=False) + "\n"


def save_once(p, value):
    with p.open("x", encoding="utf-8", newline="\n") as stream:
        stream.write(encode(value))


def published(p):
    committed = subprocess.check_output(["git", "show", "HEAD:" + relative(p)], cwd=ROOT)
    check(committed.decode("utf-8") == read(p), f"Commit {p} before unblinding")


def folders(packet):
    if packet:
        return [ROOT / "previous", ROOT / "lexicon"], ROOT / "evidence/queries", ROOT / "evidence/prior"
    return [ROOT / "target/lexicon-reader/frozen", ROOT / "target/proof-set-sim-82"], WORK, ROOT / "target/lexicon-reader"


def book(site, n):
    man = load(site / "manifest.json")
    check(man["edition"] == f"sim-{n}" and man["workspace_dirty_at_render"] is False, f"Unsealed {n}")
    check(man["site_checks"]["missing_local_targets"] == 0, f"Broken links in {n}")
    main = safe_target(site, man["output"]["path"])
    check(sha(main) == man["output"]["sha256"], f"Proof {n}")
    pages = primary(site)
    records = load(site / "search-index.json")
    check((len(records), len(pages)) == {81: (1431, 1331), 82: (1788, 1688)}[n], "Catalog size")
    pin = dict(edition=man["edition"], commit=man["source_commit"], identity=man["output"]["site_identity"],
               records=len(records), groups=len(pages), files={k: sha(site / k) for k in MANIFEST})
    # Bind every target, not just the selected excerpts.
    visible, page_hashes = {}, {}
    for key, item in pages.items():
        dest = safe_target(site, item["href"])
        visible[key] = body(dest)
        page_hashes[item["href"]] = sha(dest)
    from hashlib import sha256
    pin["pages_sha256"] = sha256(encode(sorted(page_hashes.items())).encode()).hexdigest()
    return pin, pages, visible


def books(packet):
    (old, new), _, _ = folders(packet)
    before, first, texts = book(old, 81)
    after, last, expanded = book(new, 82)
    previous = load(THIRD / "edition-lock.json")["combined"]
    for k in ("commit", "identity", "edition", "records", "groups"):
        check(before[k] == previous[k], f"Changed sim-81 {k}")
    for name, bound in previous["files"].items():
        check(sha(old / name) == bound, f"Sim-81 file changed {name}")
    check(first.keys() <= last.keys(), "An earlier destination disappeared")
    # The new cross-links add case labels to earlier Table pages. Text for
    # grading must still occur verbatim on both destinations, checked below.
    check(all(first[k] == last[k] for k in first if k != "guides/atlas/INDEX.md"), "Changed earlier record")
    print(f"Verified {len(first)} earlier and {len(last)} expanded destinations")
    return (before, after), {81: first, 82: last}, {81: texts, 82: expanded}


def earlier_reviews():
    # Preserve all previous classifications. The first review allowed
    # case-insensitive excerpt matching. Restore display case in memory only.
    rows = {s: load(file)["assessments"] for s, file in zip(KNOWN, (
        EARLY / "review.json", SECOND / "fresh-review.json", THIRD / "third-review.json"))}
    extra = load(SECOND / "original-review.json")["assessments"]
    for a, b in zip(rows["original"], extra):
        check(a["n"] == b["n"], "Earlier ID")
        for item in a["passages"]:
            item.setdefault("reason", a["assessment"])
        a["passages"].extend(b["passages"])
    for s, group in load(THIRD / "known-review.json")["sets"].items():
        for item in group:
            rows[s][item.pop("n") - 1]["passages"].append(item)
    return rows


def validate_one(item, texts):
    key = item["path"]
    check(key != "guides/atlas/INDEX.md", "A contents list cannot earn credit")
    check(key in texts[82], f"Unknown page {key}")
    for version in [81, 82] if key in texts[81] else [82]:
        check(item["anchor"] in texts[version][key], f"Unreturned passage {key} in {version}")


def known(texts):
    rows = earlier_reviews()
    for s in KNOWN:
        for task in rows[s]:
            for item in task["passages"]:
                if s == "original":
                    match = re.search(re.escape(item["anchor"]), texts[81][item["path"]], re.I)
                    check(match is not None, "Lost earlier evidence")
                    item["anchor"] = match.group()
                check(item["path"] in texts[81], "Unexpected older credit")
                validate_one(item, texts)
    extra = load(F / "known-review.json")
    check(list(extra["sets"]) == KNOWN, "Development set order")
    for s, updates in extra["sets"].items():
        for item in updates:
            i = item.pop("n") - 1
            check(0 <= i < 100 and item["path"] not in texts[81], f"Existing assessment changed {s} {i+1}")
            validate_one(item, texts)
            rows[s][i]["passages"].append(item)
        validate_passages(rows[s], texts[82])
    return rows


def pools(rows, owners):
    check(len(rows) == 100, "Expected 100 questions")
    result = []
    for n, row in enumerate(rows, 1):
        check(row["n"] == n and list(row["routes"]) == list(METHODS), f"Method set {n}")
        pages = set()
        for method, pair in row["routes"].items():
            check(len(pair) == 2, f"Two searches {n}")
            for route in pair:
                check(len(route) == len(set(route)) <= 20, f"Result limit {n}")
                check(all(k in owners[METHODS[method][1]] for k in route), f"Missing result {n}")
                pages.update(route[:5])
        result.append(sorted(pages))
    return result


def receipt(data, s, owners):
    rows = load(data / f"{s}-routes.json")
    paths = pools(rows, owners)
    browser = load(data / f"{s}-browser.json")
    check(browser == dict(set=s, network=[], errors=[], previous=200, combined=200, deep_links=200),
          f"Browser coverage {s}")
    return rows, paths


def study_files(data, sets):
    names = [s + "-" + kind + ".json" for s in sets for kind in ("routes", "browser")]
    return {name: digest(data / name) for name in names}


def edition_lock(versions, owners, packet):
    _, data, prior = folders(packet)
    catalog = load(data / "catalog.json")
    for key, size in (("canonical-entry", 1000), ("reader-record", 400), ("case", 1000)):
        check(catalog[key] == dict(n=size, first=size, top5=size, exceptions=[]), f"Exact lookup {key}")
    for s in KNOWN:
        rows, _ = receipt(data, s, owners)
        former = load(prior / (s + "-routes.json"))
        check(len(former) == len(rows) and all(
            a["routes"]["previous"] == b["routes"]["combined"] for a, b in zip(rows, former)),
            f"Earlier result drift {s}")
    files = EARLIER + [ROOT / "tools" / p for p in TOOLS]
    return dict(protocol="Three development sets. Only the fourth set is held out. Judge one page at a time.",
                previous=versions[0], combined=versions[1],
                plan_sha256=digest(WAVE / "LEXICON-COLLECTION-WAVE-5-PLAN.md"),
                comparison_sha256=digest(WAVE / "LEXICON-COLLECTION-WAVE-5-LOOKUP.md"),
                methods={k: list(pair) for k, pair in METHODS.items()}, budget=BUDGET,
                pools_sha256=digest(F / "pools.json"), queue_sha256=load(F / "pools.json")["queue_sha256"],
                files={relative(p): digest(p) for p in files}, questions={s: digest(SETS[s]) for s in KNOWN},
                known_review_sha256=digest(F / "known-review.json"),
                known_results={"catalog.json": digest(data / "catalog.json"), **study_files(data, KNOWN)},
                earlier_results={s: digest(prior / (s + "-routes.json")) for s in KNOWN})


def review_lock(data):
    return dict(edition_lock_sha256=digest(PRODUCT), fourth_lock_sha256=digest(F / "fourth-lock.json"),
                questions_sha256=digest(SETS["fourth"]), results=study_files(data, ["fourth"]),
                review_sha256=digest(F / "fourth-review.json"))


def score(s, judgments, rows, paths):
    scores = []
    for q, task, group, review in zip(load(SETS[s]), rows, paths, judgments, strict=True):
        check(q["n"] == task["n"] == review["n"], f"ID order {s}")
        evidence = {it["path"]: it["grade"] for it in review["passages"]}
        methods = {method: {budget: best(evidence, routes, budget) for budget in BUDGETS}
                   for method, routes in task["routes"].items()}
        scores.append(dict(n=q["n"], results=methods))
    totals = {method: {b: counts(r["results"][method][b]["grade"] for r in scores)
                       for b in BUDGETS} for method in METHODS}
    change = {b: changes(*[[r["results"][m][b]["grade"] for r in scores]
                           for m in ("previous", "combined")]) for b in BUDGETS}
    return dict(n=len(scores), pooled_pairs=sum(map(len, paths)), totals=totals, changes=change, items=scores)


def run(args):
    _, data, _ = folders(args.packet)
    versions, owners, texts = books(args.packet)
    prior = known(texts)
    freeze = edition_lock(versions, owners, args.packet)
    if args.seal_edition:
        check(not args.packet and not SETS["fourth"].exists() and not (data / "fourth-routes.json").exists(),
              "A first seal must predate selection and retrieval")
        save_once(PRODUCT, freeze)
    check(load(PRODUCT) == freeze, "Publication or protocol changed")
    routes = {s: receipt(data, s, owners) for s in KNOWN}
    if not (args.seal_edition or args.known):
        verify_selection(packet=args.packet or not args.private)
        routes["fourth"] = receipt(data, "fourth", owners)
        pages = routes["fourth"][1]
        if args.screen:
            check(not args.packet and not RESULT.exists(), "Internal screening only")
            # Path order carries no rank, method, query route or availability flag.
            save_once(WORK / "screen.json", [
                dict(n=q["n"], question=q["question"], requirement=q["requirement"],
                     pages=[dict(path=k, title=owners[82][k]["title"], text=texts[82][k]) for k in group])
                for q, group in zip(load(SETS["fourth"]), pages, strict=True)])
            print(f"Prepared {sum(map(len, pages))} distinct question and page pairs")
            return
        last = load(F / "fourth-review.json")
        check(last["fourth_lock_sha256"] == digest(F / "fourth-lock.json"), "Review identity")
        judgments = last["assessments"]
        validate_passages(judgments, texts[82])
        for row, pool in zip(judgments, pages, strict=True):
            check(row["screened"] == len(pool), f"Screened count {row['n']}")
            for item in row["passages"]:
                check(item["path"] in pool, "Review must refer to the ordered screen")
                validate_one(item, texts)
        if args.seal_review:
            check(not args.packet, "Internal review only")
            published(F / "fourth-review.json")
            save_once(RESULT, review_lock(data))
        check(load(RESULT) == review_lock(data), "Comparison changed")
        prior["fourth"] = judgments
    report = {s: score(s, rows, *routes[s]) for s, rows in prior.items()}
    for s, row in report.items():
        print(s, row["pooled_pairs"], "pairs")
        for m, stats in row["totals"].items():
            print(" ", m, " ".join(b+"="+"/".join(str(c[v]) for v in ("direct", "partial", "miss"))
                                     for b, c in stats.items()))
    if args.seal_edition or args.known:
        return
    out = F / "scores.json"
    if args.seal_review:
        save_once(out, report)
    check(encode(report) == read(out), "Scores must reproduce byte for byte")
    print("Matched all 400 tasks across five methods and four budgets.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    steps = parser.add_mutually_exclusive_group()
    for flag in ("seal-edition", "known", "screen", "seal-review"):
        steps.add_argument("--" + flag, action="store_true")
    parser.add_argument("--private", action="store_true")
    parser.add_argument("--packet", action="store_true")
    run(parser.parse_args())
