"""Audit the decision log against the prospective pool. No retriever is loaded.

In the checkout, python -B tools/select_lexicon_reach.py additionally checks
the saved private queue and source hashes. --packet checks the distributed
selection and public decision register, without the unselected material.
"""
from pathlib import Path
from collections import Counter
import argparse
import json
import re
import subprocess
import unicodedata

from freeze_lexicon_reach import ROOT, STUDY, ORIGINAL, TEMP, SITES, digest, load, save

POOLS = ("pair", "pair", "what", "popular", "popular")
KINDS = ("Distinction", "Distinction", "Meaning", "Application", "Open")
CODES = {"pair": "P", "what": "W", "popular": "PO"}
LOCK = STUDY / "fresh-lock.json"
TASKS = STUDY / "fresh-questions.json"


def text_hash(path):
    return digest(path.read_text(encoding="utf-8").encode())


def words(s):
    return re.findall(r"[a-z0-9]+", unicodedata.normalize("NFKD", s).lower())


def bindings():
    return dict(edition_lock_sha256=text_hash(STUDY / "edition-lock.json"),
                pools_sha256=text_hash(STUDY / "pools.json"),
                queue_sha256=load(STUDY / "edition-lock.json")["queue_sha256"])


def private_queue():
    queue = TEMP / "queue.json"
    assert digest(queue.read_bytes()) == bindings()["queue_sha256"]
    for pool in load(STUDY / "pools.json")["pools"]:
        f = TEMP / "blind" / (pool["site"] + "-" + pool["pool"] + ".json")
        assert digest(f.read_bytes()) == pool["sha256"]
    return load(queue)


def prefix(queue, rows):
    return {cat: [r["rank"] for r in pool if r["rank"] <= max(
                 t["rank"] for t in rows if t["pool"] == cat)]
            for cat, pool in queue.items()}


def validate(tasks, decisions, queue=None):
    old = load(ORIGINAL / "questions.json")
    pool = load(STUDY / "pools.json")
    assert pool["prior_questions_sha256"] == text_hash(ORIGINAL / "questions.json")
    assert bindings()["queue_sha256"] == pool["queue_sha256"]
    assert bindings()["pools_sha256"] == load(STUDY / "edition-lock.json")["pools_sha256"]
    assert list(decisions) == SITES and len(tasks) == len(old) == 100
    sources = {(p["site"], p["pool"]): p for p in pool["pools"]}
    assert len(sources) == 60
    for field in ("account_key", "source", "question"):
        assert len({r[field].casefold() for r in old + tasks}) == 200, field
    for i, site in enumerate(SITES):
        rows = tasks[5*i:5*i+5]
        log = decisions[site]
        chosen = set()
        for j, t in enumerate(rows):
            assert t["n"] == 5*i+j+1 and t["community"] == site
            assert t["kind"] == KINDS[j] and t["pool"] == POOLS[j]
            assert t["pool_url"] == sources[site, t["pool"]]["url"]
            assert 2 <= len(t["question"].split()) <= 24 and 1 <= len(t["retry"].split()) <= 5
            assert words(t["retry"]) and not (Counter(words(t["retry"])) - Counter(words(t["question"])))
            assert len(t["requirement"]) >= 28 and t["author"].strip()
            assert re.fullmatch("[a-f0-9]{64}", t["account_key"])
            assert t["profile"].startswith("https://") and t["source"].startswith("https://")
            assert t["license"] in ("CC BY-SA 2.5", "CC BY-SA 3.0", "CC BY-SA 4.0")
            assert t["license_url"] == "https://creativecommons.org/licenses/by-sa/" + t["license"].split()[-1] + "/"
            chosen.add(CODES[t["pool"]] + str(t["rank"]))
            if queue is not None:
                basis = {k: v for k, v in t.items() if k not in ("n", "kind", "retry", "requirement")}
                assert basis in queue[site][t["pool"]], t["n"]
        assert rows[0]["rank"] < rows[1]["rank"] and rows[4]["rank"] < rows[3]["rank"]
        assert set(log["through"]) == set(CODES)
        eligible = set()
        for cat, ranks in log["through"].items():
            assert ranks == sorted(set(ranks)) and 1 <= ranks[0] <= ranks[-1] <= sources[site, cat]["fetched"]
            assert ranks[-1] == max(t["rank"] for t in rows if t["pool"] == cat)
            eligible.update(CODES[cat]+str(r) for r in ranks)
        skipped = set(log["skips"])
        assert all(len(r) > 12 for r in log["skips"].values())
        assert not skipped & chosen and eligible == chosen | skipped
        if queue is not None:
            assert log["through"] == prefix(queue[site], rows)


def select(picks):
    assert not LOCK.exists() and not TASKS.exists()
    assert not (TEMP / "fresh-routes.json").exists()
    queue, decisions, tasks = private_queue(), {}, []
    for site in SITES:
        choice = picks[site]
        for j, row in enumerate(choice["tasks"]):
            src = next(x for x in queue[site][row["pool"]] if x["rank"] == row["rank"])
            assert src["question"] == row["q"] and src["account_key"].startswith(row["aid"])
            tasks.append(dict(n=len(tasks)+1, kind=KINDS[j], **src, retry=row["retry"],
                              requirement=row["requirement"]))
        decisions[site] = dict(through=prefix(queue[site], tasks[-5:]), skips=dict(choice["skips"]))
    validate(tasks, decisions, queue)
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT).decode().strip()
    assert commit.startswith("47dd0a3")
    save(TASKS, tasks)
    save(LOCK, dict(edition_lock_commit=commit, **bindings(), questions_sha256=text_hash(TASKS),
                    order="Two comparisons, meaning, application, open. The open question was selected first among popular titles.",
                    decision_key="P = pair, W = what, PO = popular. Numbers are original API ranks after paging. "
                                 "Through lists every automatically eligible rank up to the last pick in each pool. "
                                 "Skips explain every row not selected in that prefix.",
                    decisions=decisions))


def check(packet=False):
    data = load(LOCK)
    assert data["questions_sha256"] == text_hash(TASKS)
    assert all(data[k] == v for k, v in bindings().items())
    validate(load(TASKS), data["decisions"], None if packet else private_queue())
    print("100 fresh tasks, 200 distinct accounts, 60 pool prefixes and",
          sum(len(p["skips"]) for p in data["decisions"].values()), "editorial skips.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seal", type=Path, help="One-time editorial choices from the locked queue")
    parser.add_argument("--packet", action="store_true")
    args = parser.parse_args()
    if args.seal:
        select(load(args.seal))
    check(args.packet)
