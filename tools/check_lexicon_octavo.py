"""Check the Octavo access review locally, including all evidence excerpts."""

import argparse
from collections import Counter, defaultdict
import hashlib
import html
import json
from pathlib import Path
import re

from check_lexicon_questions_100 import body, primary, check
from check_lexicon_destination import SETS, book as original_book
from select_lexicon_reach import words
from collect_lexicon_octavo import FIX, PRIOR, ROOT, LOCK, SURFACES, tasks, read, digest


PLAN = ROOT / "context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-OCTAVO-PLAN-REVIEW.md"
ROUTES = FIX / "routes.json"
TAGS = ("fourth", "fifth")
GRADES = ("miss", "partial", "direct")


def sha_text(path):
    return hashlib.sha256(path.read_text("utf-8").encode()).hexdigest()


def visible(text):
    article = re.split(r"<h2>(?:Explore in Lexicon|Sources(?: and provenance)?|Follow the Tables|Cross-references)</h2>", text)[0]
    return " ".join(html.unescape(re.sub(r"<[^>]*>", " ", article)).split())


def documents(book, drive, rows):
    """Resolve work IDs. Keep a separate proof of the words on each surface."""
    start = drive / "START HERE.html"
    check(digest(start) == LOCK["source"]["start_sha256"], "Unexpected Drive edition")
    works = json.loads(start.read_text("utf-8").split('id="catalog">',1)[1].split('</script>',1)[0])["records"]
    pin = read(PRIOR / "edition-lock.json")["combined"]
    owners = primary(book)
    check(len(owners) == pin["groups"] and len(works) == 2650, "Wrong edition")
    for name, sha in pin["files"].items():
        check(digest(book / name) == sha, f"Book changed: {name}")

    aliases = {("reading" if "/reader/" in k else "concept") + "/" + Path(k).stem: k
               for k in owners if "/reader/" in k or k.startswith("tables/entries/")}
    check(len(aliases) == 1400 and aliases.keys() <= works.keys(), "Unresolved reading or concept")
    aliases.update({k:k for k in works if k.startswith(("recipe/", "case/"))})
    check(aliases.keys() == works.keys() and len(set(aliases.values())) == len(works), "Bad links")
    labels = {k: v["title"] for k,v in owners.items()}
    labels.update({aliases[k]:v["title"] for k,v in works.items() if aliases[k] not in labels})
    sources = defaultdict(dict)
    pools = {}
    check(tuple(rows) == TAGS, "Unexpected sets")
    for tag, batch in rows.items():
        check(len(batch) == 100, tag)
        pools[tag] = []
        for n, item in enumerate(batch, 1):
            check(item["n"] == n and set(item["routes"]) == set(SURFACES), f"Routes {tag} {n}")
            pages = set()
            for method, pair in item["routes"].items():
                check(len(pair) == 2, f"Attempts {n}")
                for result in pair:
                    check(len(result) == len(set(result)) <= 5, f"Budget {n}")
                    for key in result:
                        if method in ("folio", "drive"):
                            path = aliases[key]
                            if "entry" not in sources[path]:
                                sources[path]["entry"] = visible(works[key]["body"])
                        else:
                            path = key
                            if "book" not in sources[path]:
                                sources[path]["book"] = body(book / owners[path]["href"])
                        pages.add(path)
            pools[tag].append(sorted(pages))
    return pools, sources, labels, aliases, owners

def outcome(attempts, grades):
    result = {}
    for name, pages in dict(first=attempts[0][:1], title=attempts[0], retry=attempts[1],
                            both=attempts[0]+attempts[1]).items():
        result[name] = max((grades.get(page, 0) for page in pages), default=0)
    return result


def evaluate(batch, pools, sources, judgments, aliases):
    check(len(batch) == len(judgments) == 100, "Incomplete review")
    rows = []
    for item, paths, verdict in zip(batch, pools, judgments, strict=True):
        n = item["n"]
        check(n == verdict["n"] and verdict["screened"] == len(paths), f"Review {n}")
        check(len(verdict["assessment"]) > 35, f"Review reason {n}")
        grades = {}
        for entry in verdict["passages"]:
            key = entry["path"]
            check(key in paths and key not in grades, f"Duplicate or absent evidence {n} {key}")
            check(entry["grade"] in GRADES[1:] and len(entry["reason"]) >= 30, f"Grade {n}")
            quote = entry["anchor"]
            check(len(quote) >= 16 and all(quote in text for text in sources[key].values()),
                  f"Excerpt absent {n} {key}")
            grades[key] = GRADES.index(entry["grade"])
        rows.append({method:outcome([[aliases.get(key, key) for key in order] for order in pair], grades)
                     for method, pair in item["routes"].items()})
    report = {}
    for method in SURFACES:
        totals = {}
        paired = {}
        for metric in rows[0][method]:
            count = Counter(row[method][metric] for row in rows)
            totals[metric] = {grade:count[GRADES.index(grade)] for grade in reversed(GRADES)}
            if method != "book":
                diffs = [(row[method][metric], row["book"][metric]) for row in rows]
                paired[metric] = {
                    "better": [i for i,(a,b) in enumerate(diffs,1) if a > b],
                    "worse": [i for i,(a,b) in enumerate(diffs,1) if a < b],
                    "direct_gained": [i for i,(a,b) in enumerate(diffs,1) if a == 2 > b],
                    "direct_lost": [i for i,(a,b) in enumerate(diffs,1) if a < 2 == b]
                }
        empty = Counter()
        for item in batch:
            full, short = item["routes"][method]
            empty.update(title=not full, retry=not short, both=not (full or short))
        report[method] = dict(totals=totals, empty=dict(empty), vs_book=paired)
    return dict(n=len(rows), pooled_pairs=sum(map(len,pools)), systems=report)


def score(book, drive):
    rows = read(ROUTES)
    review = read(FIX / "judgments.json")
    check(review["routes_sha256"] == sha_text(ROUTES), "Unrecognized route log")
    pools, sources, _, aliases, _ = documents(book, drive, rows)
    return {tag:evaluate(rows[tag], pools[tag], sources, review["sets"][tag], aliases)
            for tag in TAGS}

def verify_selection(sets, queue=None):
    check(sha_text(FIX / "selection-lock.json") ==
          "0b5946a0c4623b3683300ec43a74a07a790c27c1870a3958f20653c22d7ad554", "Selection lock")
    check(sha_text(FIX / "judgments.json") ==
          "cbd18816a8a082035af6dba9dd102018542bd5978ed3d5736490dca78854fbd8", "Evidence lock")
    check(sha_text(PLAN) == LOCK["plan_sha256"], "Review plan")
    check(sha_text(SETS["fourth"]) == read(PRIOR / "fourth-lock.json")["questions_sha256"],
          "Earlier task definitions")
    previous = [q for path in SETS.values() for q in read(path)]
    all_questions = previous + sets["fifth"]
    for key in ("account_key", "question", "source"):
        unique = {q[key].strip().casefold() for q in all_questions}
        check(len(unique) == LOCK["accounts_including_prior"] == len(all_questions) == 500, key)
    pools = read(PRIOR / "pools.json")
    check(pools["queue_sha256"] == LOCK["queue_sha256"], "Snapshot identity")
    sites = {p["site"]:p for p in pools["pools"]}
    check(list(sites) == list(LOCK["decisions"]) and len(sites) == 20, "Sampling frame")
    if queue is not None:
        check(digest(queue) == LOCK["queue_sha256"], "Queue changed")
        archive = read(queue)
    for i, (site, choices) in enumerate(LOCK["decisions"].items()):
        group = sets["fifth"][i*5:i*5+5]
        kept = [r for r, reason in choices if reason == "keep"]
        ranks = [r for r,_ in choices]
        check(ranks == sorted(set(ranks)) and min(ranks) >= 51 and max(ranks) == kept[-1], site)
        check(kept == [q["rank"] for q in group] and len(kept) == 5, f"Selections {site}")
        check(all(v == "keep" or len(v) > 12 for _, v in choices), f"Skipped titles {site}")
        if queue is not None:
            prefix = [q for q in archive[site] if 51 <= q["rank"] <= kept[-1]]
            check([q["rank"] for q in prefix] == ranks, f"Rank gaps {site}")
            for q in group:
                raw = {k:v for k,v in q.items() if k not in ("n", "retry", "requirement")}
                check(raw in prefix, f"Snapshot title {q['n']}")
        for n, q in enumerate(group, i*5+1):
            check(q["community"] == site and q["n"] == n and q["pool_url"] == sites[site]["url"], site)
    for batch in sets.values():
        for q in batch:
            check(all(q[k].startswith("https://") for k in ("source", "profile", "pool_url")), "Link")
            check(q["author"].strip() and re.fullmatch("[a-f0-9]{64}", q["account_key"]), "Author")
            version = q["license"].split()[-1]
            check(version in ("2.5", "3.0", "4.0") and q["license"] == "CC BY-SA " + version and
                  q["license_url"] == f"https://creativecommons.org/licenses/by-sa/{version}/", "License")
            check(2 <= len(q["question"].split()) <= 24 and len(q["requirement"]) >= 28, "Task")
            check(1 <= len(q["retry"].split()) <= 5 and words(q["retry"]) and
                  not (Counter(words(q["retry"])) - Counter(words(q["question"]))), f"Retry {q['n']}")


def verify_sources(book, drive, catalog):
    pin = read(PRIOR / "edition-lock.json")["combined"]
    binding = LOCK["source"]
    check(pin["commit"] == binding["lexicon"], "Source commit")
    receipt = read(catalog / "edition.json")
    check(receipt["zip_sha256"] == binding["zip_sha256"] and receipt["source_commit"] == pin["commit"],
          "Wrong producer")
    manifest = drive / "_Folio/sim-82/SHA256SUMS.txt"
    check(digest(manifest) == receipt["manifest_sha256"] ==
          "f267cd35732b7330e479a2a973bf04e1dafd1496f34e8aa5dc48439ef847a88a", "Drive manifest")
    for key, value in binding["catalog_sha256"].items():
        check(sha_text(catalog / key) == value, f"Catalog changed: {key}")
    frozen, _, _ = original_book(book, 82)
    check(frozen == pin, "Site pages or edition identity changed")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--book", type=Path, required=True, help="The extracted lexicon site directory")
    ap.add_argument("--drive", type=Path, required=True, help="Directory containing START HERE.html")
    ap.add_argument("--catalog", type=Path, required=True, help="Octavo catalog/lexicon directory")
    ap.add_argument("--queue", type=Path, help="Optional private fourth-queue.json")
    ap.add_argument("--previous", type=Path, help="Optional previous fourth-routes.json")
    ap.add_argument("--freeze", action="store_true", help="Exclusively create the initial score file")
    args = ap.parse_args()
    check(__debug__, "Run this check without optimization")
    verify_selection(tasks(), args.queue)
    verify_sources(args.book, args.drive, args.catalog)
    results = score(args.book, args.drive)
    systems = results["fourth"]["systems"]
    for old, new in (("combined", "book"), ("bm25", "bm25")):
        check(systems[new]["totals"] == read(PRIOR / "scores.json")["fourth"]["totals"][old],
              f"Fourth results changed: {new}")
        if args.previous:
            for a, b in zip(read(args.previous), read(ROUTES)["fourth"], strict=True):
                check(a["n"] == b["n"] and [route[:5] for route in a["routes"][old]] ==
                      b["routes"][new], f"Earlier search changed: {old} {a['n']}")
    output = FIX / "scores.json"
    if args.freeze:
        with output.open("x", encoding="utf-8", newline="\n") as f:
            json.dump(results, f, indent=2, ensure_ascii=False)
            f.write("\n")
    check(results == read(output), "Score changes")
    print(f"Verified 500 distinct accounts, 1,600 searches, "
          f"{sum(x['pooled_pairs'] for x in results.values()):,} pooled question-page pairs.")
    for method, result in results["fifth"]["systems"].items():
        print(method, result["totals"]["title"], "empty", result["empty"]["title"])


if __name__ == "__main__":
    main()
