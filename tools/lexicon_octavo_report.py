"""Render a self-contained internal review with links to the original destinations."""

import argparse
import json
from pathlib import Path
from urllib.parse import urlencode

from check_lexicon_octavo import (FIX, ROUTES, TAGS, check, digest, documents, read, score, tasks,
                                  verify_selection, verify_sources)


def render(book, drive, catalog, port):
    verify_selection(tasks())
    verify_sources(book, drive, catalog)
    scores = score(book, drive)
    check(scores == read(FIX / "scores.json"), "Score change")
    routes = read(ROUTES)
    review = read(FIX / "judgments.json")["sets"]
    pools, _, labels, aliases, owners = documents(book, drive, routes)
    rows = {r["work_id"]:r for r in read(catalog / "reading.json")["rows"]}
    check(rows.keys() == aliases.keys(), "Edition mismatch")
    base = f"http://127.0.0.1:{port}/?collection=lexicon&view=all"
    reader = (drive / "START HERE.html").resolve().as_uri()
    keys = {path:key for key,path in aliases.items()}
    def destination(path):
        links = {}
        if path in keys:
            key = keys[path]
            record = rows[key]
            links["Folio"] = base + "#" + urlencode(dict(collection="lexicon",kind="markdown",
                                                         id=key,edition=record["sha256"]))
            links["Drive"] = reader + "#" + key
        if path in owners:
            page = (book / owners[path]["href"]).resolve()
            check(page.is_relative_to(book.resolve()) and page.is_file(), "Bad book link")
            links["Book"] = page.as_uri()
        return dict(name=labels[path], links=links)
    guides = read(catalog.parent / "guided-collections.json")["guides"]
    shortcuts = {}
    for n, group, step, key in [(81, "whose-voice", 2, "concept/implied-author"),
                                (100, "first-map", 1, "reading/first-spatial-project")]:
        guide = next(g for g in guides if g["id"] == "lexicon/" + group)
        route = guide["steps"][step-1]["route"]
        check(route["id"] == key and route["expectedPin"] == "sha256:" + rows[key]["sha256"],
              "Guide link drift")
        shortcuts[n] = dict(guide=guide["title"], step=step, destination=destination(aliases[key]))
    paths = sorted({k for batch in pools.values() for entry in batch for k in entry})
    indices = {k:i for i,k in enumerate(paths)}
    finder = drive / "FIND IN FOLIO.html"
    audit = read(FIX / "finder-check.json")
    check(digest(finder) == audit["finder_sha256"], "Companion changed")
    summary = {key:sum(x[key] for x in audit["sets"].values()) for key in ("controls", "top_five")}
    summary["guide_only"] = sum(len(x["guide_only"]) for x in audit["sets"].values())
    data = dict(pages=[destination(k) for k in paths], shortcuts=shortcuts, scores=scores, sets={},
                finder=finder.resolve().as_uri(), audit=summary)
    for tag, items in tasks().items():
        batch = []
        for q, verdict, row in zip(items, review[tag], routes[tag], strict=True):
            fields = ("n", "question", "community", "requirement", "retry", "source", "author",
                      "profile", "license", "license_url")
            doc = {k:q[k] for k in fields}
            doc["assessment"] = verdict["assessment"]
            doc["screened"] = verdict["screened"]
            doc["evidence"] = {indices[p["path"]]:{k:p[k] for k in ("grade", "reason", "anchor")}
                               for p in verdict["passages"]}
            doc["traces"] = {m:[[indices[aliases.get(k,k)] for k in order] for order in pair]
                             for m,pair in row["routes"].items()}
            batch.append(doc)
        data["sets"][tag] = batch
    check(tuple(data["sets"]) == TAGS, "Missing collection")
    document = Path(__file__).with_suffix(".html").read_text("utf-8")
    payload = json.dumps(data, ensure_ascii=False, separators=(",",":")).replace("<", "\\u003c")
    check(document.count("<!--DATA-->") == 1, "Bad report template")
    return document.replace("<!--DATA-->", payload)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    for flag in ("book","drive","catalog","output"):
        ap.add_argument("--"+flag, type=Path, required=True)
    ap.add_argument("--port", type=int, default=8812, metavar="PORT")
    args = ap.parse_args()
    check(1 <= args.port <= 65535, "Invalid local port")
    content = render(args.book, args.drive, args.catalog, args.port)
    with args.output.open("x", encoding="utf-8", newline="\n") as f:
        f.write(content)
    print("Saved",args.output)


if __name__ == "__main__":
    main()
