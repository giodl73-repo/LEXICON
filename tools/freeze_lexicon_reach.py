import hashlib, html, json
from pathlib import Path
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
STUDY = ROOT / "fixtures/lexicon-reach"
ORIGINAL = ROOT / "fixtures/lexicon-questions-100"
TEMP = ROOT / "target/lexicon-reach"
SITES = "cs academia philosophy psychology christianity buddhism economics politics english linguistics stats physics engineering cooking music photo writing literature history gis".split()


def digest(b):
    return hashlib.sha256(b).hexdigest()


def load(p):
    return json.loads(p.read_text(encoding="utf-8"))


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("xb") as stream:
        stream.write((json.dumps(value, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))


def key(account):
    return digest(("lexicon-100-se-network:" + str(account)).encode())


def freeze():
    before = ROOT / "target/lexicon-questions-100/api"
    files = sorted(before.glob("*.json"))
    assert len(files) == 60
    seen = {(p.stem.split("-")[0], x["question_id"]) for p in files for x in load(p)["items"]}
    titles = {html.unescape(x["title"]).strip().casefold() for p in files for x in load(p)["items"]}
    authors = {q["account_key"] for q in load(ORIGINAL / "questions.json")}
    register = []
    queue = {}
    for site in SITES:
        queue[site] = {}
        for cat in ("pair", "what", "popular"):
            src = TEMP / "blind" / f"{site}-{cat}.json"
            obj = load(src)
            keep = []
            counts = Counter()
            for rank, x in enumerate(obj["items"], 1):
                author = x["owner"]
                q = html.unescape(x["title"]).strip()
                if (site, x["question_id"]) in seen or q.casefold() in titles:
                    counts["prior_pool"] += 1
                elif x.get("closed_date") or not x["answer_count"]:
                    counts["closed_or_unanswered"] += 1
                elif not all(author.get(k) for k in ("link", "account_id", "display_name")) or not x.get("content_license"):
                    counts["missing_credit"] += 1
                elif key(author["account_id"]) in authors:
                    counts["prior_account"] += 1
                elif not 2 <= len(q.split()) <= 24:
                    counts["length"] += 1
                else:
                    license = x["content_license"]
                    assert license in ("CC BY-SA 2.5", "CC BY-SA 3.0", "CC BY-SA 4.0")
                    keep.append(dict(community=site, question=q, source=x["link"],
                                     author=html.unescape(author["display_name"]), profile=author["link"],
                                     license=license, license_url="https://creativecommons.org/licenses/by-sa/"+license.split()[-1]+"/",
                                     pool=cat, rank=rank, account_key=key(author["account_id"]), pool_url=obj["url"]))
            assert keep
            queue[site][cat] = keep
            register.append(dict(site=site, pool=cat, url=obj["url"], sha256=digest(src.read_bytes()),
                                 fetched=len(obj["items"]), automatic_exclusions=counts,
                                 queued=len(keep), order="one-based API rank"))
    p = TEMP / "queue.json"
    save(p, queue)
    record = dict(as_of="2026-12-29", prior_unique_posts=len(seen),
                  prior_questions_sha256=digest((ORIGINAL / "questions.json").read_text(encoding="utf-8").encode()),
                  queue_sha256=digest(p.read_bytes()), pools=register)
    save(STUDY / "pools.json", record)
    print(len(register), "ranked candidate pools.", sum(r["queued"] for r in register), "rows including overlaps.")
    print(record["queue_sha256"])


if __name__ == "__main__":
    freeze()
