"""Bind the fourth 100 title-only tasks before retrieval. No Lexicon index is read here.

A checkout checks source hashes, earlier exclusions and the ordered queue.
A packet can check the distributed prefixes and choices without unselected posts.
"""
from collections import Counter
from pathlib import Path
import argparse
import re
import subprocess

from freeze_lexicon_destination import LATEST, STAGE, dataset
from freeze_lexicon_reach import ORIGINAL, ROOT, STUDY, SITES, digest, load, save
from select_lexicon_reach import text_hash, words

LOCK = LATEST / "fourth-lock.json"
QUESTIONS = LATEST / "fourth-questions.json"
PRODUCT = LATEST / "edition-lock.json"
KINDS = {"Distinction", "Meaning", "Application", "Open"}


def bindings():
    edition = load(PRODUCT)
    pool = load(LATEST / "pools.json")
    assert edition["pools_sha256"] == text_hash(LATEST / "pools.json")
    assert edition["queue_sha256"] == pool["queue_sha256"]
    assert edition["known_review_sha256"] == text_hash(LATEST / "known-review.json")
    return {"edition_lock_sha256": text_hash(PRODUCT),
            "pools_sha256": edition["pools_sha256"], "queue_sha256": pool["queue_sha256"]}


def private_queue():
    path = STAGE / "fourth-queue.json"
    assert digest(path.read_bytes()) == bindings()["queue_sha256"]
    queue, pool = dataset()
    assert load(LATEST / "pools.json") == pool
    assert load(path) == queue
    return queue


def validate(tasks, log, queue=None):
    earlier = (load(ORIGINAL / "questions.json") + load(STUDY / "fresh-questions.json") +
               load(ROOT / "fixtures/lexicon-reader/third-questions.json"))
    assert len(tasks) == 100 and len(earlier) == 300
    for key in ("source", "question", "account_key"):
        assert len({q[key].strip().casefold() for q in earlier + tasks}) == 400, key
    pools = {p["site"]: p for p in load(LATEST / "pools.json")["pools"]}
    assert list(pools) == list(log) == SITES
    for i, site in enumerate(SITES):
        group = tasks[i * 5:i * 5 + 5]
        ranks = [q["rank"] for q in group]
        assert ranks == sorted(set(ranks)) and 1 <= ranks[0] <= ranks[4] <= pools[site]["fetched"]
        decision = log[site]
        skipped = {int(k): reason for k, reason in decision["skipped"].items()}
        assert set(skipped).isdisjoint(ranks)
        assert all(len(v) >= 14 and 1 <= k < ranks[-1] for k, v in skipped.items())
        assert decision["through"] == sorted(set(skipped) | set(ranks))
        if queue is not None:
            assert decision["through"] == [q["rank"] for q in queue[site] if q["rank"] <= ranks[-1]]
        for j, q in enumerate(group, 1):
            assert q["n"] == i * 5 + j and q["community"] == site
            assert q["pool"] == "popular" and q["pool_url"] == pools[site]["url"]
            assert q["kind"] in KINDS and len(q["requirement"]) >= 28
            assert 2 <= len(q["question"].split()) <= 24 and 1 <= len(q["retry"].split()) <= 5
            assert words(q["retry"]) and not (Counter(words(q["retry"])) - Counter(words(q["question"])))
            assert q["author"].strip() and re.fullmatch("[0-9a-f]{64}", q["account_key"])
            assert q["profile"].startswith("https://") and q["source"].startswith("https://")
            assert q["license"] in {"CC BY-SA 2.5", "CC BY-SA 3.0", "CC BY-SA 4.0"}
            assert q["license_url"] == "https://creativecommons.org/licenses/by-sa/" + q["license"].split()[-1] + "/"
            if queue is not None:
                prior = {k: v for k, v in q.items() if k not in ("n", "kind", "retry", "requirement")}
                assert prior in queue[site]


def seal(choices):
    assert not LOCK.exists() and not QUESTIONS.exists()
    assert not (STAGE / "fourth-routes.json").exists()
    queue = private_queue()
    tasks, log = [], {}
    for site in SITES:
        through, skipped, keep = [], {}, 0
        for item in queue[site]:
            if keep == 5:
                break
            rank = str(item["rank"])
            row = choices[site][rank]
            through.append(int(rank))
            if "skip" in row:
                skipped[rank] = row["skip"]
                continue
            tasks.append(dict(n=len(tasks)+1, kind=row["kind"], **item,
                              retry=row["retry"], requirement=row["requirement"]))
            keep += 1
        assert set(choices[site]) == set(map(str, through))
        log[site] = dict(through=through, skipped=skipped)
    validate(tasks, log, queue)
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT).decode().strip()
    locked = subprocess.check_output(["git", "show", "HEAD:fixtures/lexicon-destination/edition-lock.json"], cwd=ROOT)
    assert digest(locked) == text_hash(PRODUCT)
    save(QUESTIONS, tasks)
    save(LOCK, dict(edition_lock_commit=commit, **bindings(), questions_sha256=text_hash(QUESTIONS),
                    order="First five eligible popular posts in each page-four queue. No type quotas.",
                    decision_key="Original API rank on the page. Through covers every eligible row examined. "
                                 "Each omission before the fifth task has a reason. Type is descriptive.",
                    decisions=log))


def check(packet=False):
    lock = load(LOCK)
    assert lock["questions_sha256"] == text_hash(QUESTIONS)
    assert all(lock[k] == v for k, v in bindings().items())
    validate(load(QUESTIONS), lock["decisions"], None if packet else private_queue())
    print("100 further tasks, 400 distinct accounts, 20 ordered prefixes and",
          sum(len(d["skipped"]) for d in lock["decisions"].values()), "editorial skips.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seal", type=Path)
    parser.add_argument("--packet", action="store_true")
    args = parser.parse_args()
    if args.seal:
        seal(load(args.seal))
    check(args.packet)
