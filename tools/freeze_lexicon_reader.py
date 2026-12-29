"""Extract a final holdout from saved popular queues without displaying the questions."""
from collections import Counter
from pathlib import Path
import html
import json

from freeze_lexicon_reach import ROOT, STUDY, ORIGINAL, TEMP, SITES, digest, key, load, save

LATEST = ROOT / "fixtures/lexicon-reader"
STAGE = ROOT / "target/lexicon-reader"


def dataset():
    authors = {q["account_key"] for f in (ORIGINAL / "questions.json", STUDY / "fresh-questions.json")
               for q in load(f)}
    earlier = set()
    titles = set()
    for folder in (ROOT / "target/lexicon-questions-100/api", TEMP / "blind"):
        files = list(folder.glob("*.json"))
        assert len(files) == 60
        for f in files:
            for item in load(f)["items"]:
                earlier.add((f.stem.split("-")[0], item["question_id"]))
                titles.add(html.unescape(item["title"]).strip().casefold())
    assert len(authors) == 200
    queue, pools = {}, []
    for site in SITES:
        page = STAGE / "third" / (site + "-popular.json")
        raw = load(page)
        url = raw["url"]
        assert "questions?page=3&pagesize=100&order=desc&sort=votes&site="+site in url
        keep, dropped = [], Counter()
        for rank, item in enumerate(raw["items"], 1):
            owner = item["owner"]
            label = html.unescape(item["title"]).strip()
            if (site, item["question_id"]) in earlier or label.casefold() in titles:
                dropped["earlier_pools"] += 1
            elif item.get("closed_date") or not item["answer_count"]:
                dropped["closed_or_unanswered"] += 1
            elif not all(owner.get(k) for k in ("link", "account_id", "display_name")) or not item.get("content_license"):
                dropped["missing_credit"] += 1
            elif key(owner["account_id"]) in authors:
                dropped["earlier_authors"] += 1
            elif not 2 <= len(label.split()) <= 24:
                dropped["length"] += 1
            else:
                license = item["content_license"]
                assert license in ("CC BY-SA 2.5", "CC BY-SA 3.0", "CC BY-SA 4.0")
                keep.append(dict(community=site, question=label, source=item["link"],
                                 author=html.unescape(owner["display_name"]), profile=owner["link"],
                                 license=license, license_url="https://creativecommons.org/licenses/by-sa/"+license.split()[-1]+"/",
                                 pool="popular", rank=rank, account_key=key(owner["account_id"]), pool_url=url))
        assert len(keep) >= 5
        queue[site] = keep
        pools.append(dict(site=site, url=url, sha256=digest(page.read_bytes()), fetched=len(raw["items"]),
                          automatic_exclusions=dropped, queued=len(keep)))
    payload = (json.dumps(queue, indent=2, ensure_ascii=False) + "\n").encode()
    return queue, dict(collected="2026-12-29", earlier_posts=len(earlier),
                       earlier_authors=len(authors), queue_sha256=digest(payload), pools=pools)


if __name__ == "__main__":
    rows, register = dataset()
    save(STAGE / "third-queue.json", rows)
    save(LATEST / "pools.json", register)
    print(register["queue_sha256"], sum(map(len, rows.values())), "candidates across", len(rows), "communities.")
