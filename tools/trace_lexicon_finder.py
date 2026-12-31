"""Trace known direct pages through the additive Lexicon finder. No new grades."""

import argparse
import json
from pathlib import Path
import re

from check_lexicon_destination import SETS, earlier_reviews
from check_lexicon_octavo import FIX, PRIOR, check, digest, read, tasks, verify_selection


def identify(path):
    if path.startswith("tables/entries/"):
        return "concept/" + Path(path).stem
    if "/reader/" in path:
        return "reading/" + Path(path).stem
    if path.startswith(("case/", "recipe/")):
        return path
    # A full Atlas chapter cannot be credited to one of its separate components.
    return None


def normalize(text):
    return " ".join(re.findall(r"\w+", text.casefold()))


def controls(items):
    verdicts = earlier_reviews()
    for tag, extra in read(PRIOR / "known-review.json")["sets"].items():
        for entry in extra:
            verdicts[tag][entry["n"]-1]["passages"].append(entry)
    verdicts.update(read(FIX / "judgments.json")["sets"])
    previous = read(PRIOR / "scores.json")
    diagnosis = read(PRIOR / "diagnosis.json")["items"]
    tests = []
    for tag, path in [*SETS.items(), ("fifth", FIX / "fifth-questions.json")]:
        for n, q in enumerate(read(path), 1):
            check(n == q["n"], "Question order")
            passages = list(verdicts[tag][n-1]["passages"])
            if tag == "fourth":
                passages += diagnosis[n-1]["additional"]
            if tag not in ("fourth","fifth"):
                row = previous[tag]["items"][n-1]["results"]["combined"]["title"]
                check(row["grade"] == "direct" and row["rank"] == 1, "Prior target changed")
                passages = [p for p in passages if p["path"] == row["path"]]
            targets = []
            for entry in passages:
                key = identify(entry["path"])
                if entry["grade"] != "direct" or not key:
                    continue
                item = items[key]
                body = " ".join([item["name"], item["lead"], *item["body"]])
                check(normalize(entry["anchor"]) in normalize(body), f"Missing words in {key}")
                targets.append(key)
            if tag not in ("fourth","fifth"):
                check(len(targets) == 1, f"Missing prior control {tag} {n}")
            tests.append(dict(tag=tag,n=n,question=q["question"],targets=targets))
    return tests


def replay(path, tests):
    from playwright.sync_api import sync_playwright

    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chromium" if Path(pw.chromium.executable_path).is_file()
                                      else "msedge")
        page = browser.new_page()
        errors = []
        page.on("pageerror", lambda error:errors.append(str(error)))
        page.on("request", lambda req:errors.append(req.url) if not req.url.startswith("file:") else None)
        page.route("https://**",lambda route:route.abort())
        page.route("http://**",lambda route:route.abort())
        page.goto(path.resolve().as_uri())
        rows = page.evaluate("""queries => queries.map(q => {
          const field=document.getElementById('q');
          field.value=q;
          document.getElementById('searchbox').requestSubmit();
          const route=document.getElementById('suggestion');
          const link=route.hidden ? null : route.querySelector('[data-open]');
          return {
            top:Array.from(document.querySelectorAll('#results article')).slice(0,5).map(el=>el.dataset.id),
            guide:link?new URLSearchParams(new URL(link.href).hash.slice(1)).get('id'):null
          };
        })""",[r["question"] for r in tests])
        browser.close()
        check(not errors, f"Finder error or network request {errors[:2]}")
    return rows


def audit(path):
    verify_selection(tasks())
    page = path.read_text("utf-8")
    payload = json.loads(page.split('id="data">',1)[1].split("</script>",1)[0])
    items = {d["id"]:d for d in payload["items"]}
    check(len(items) == 2650, "Incomplete finder")
    tests = controls(items)
    rows = replay(path, tests)
    result = {}
    for test,row in zip(tests, rows, strict=True):
        group = result.setdefault(test["tag"],dict(queries=0, controls=0, first=0, top_five=0,
                                                   guide_only=[], unlocated=[]))
        group["queries"] += 1
        keys = row["top"]
        check(len(set(keys)) == len(keys) <= 5 and all(k in items for k in keys), "Bad ranking")
        targets = set(test["targets"])
        if not targets:
            continue
        group["controls"] += 1
        if keys and keys[0] in targets:
            group["first"] += 1
        if targets.intersection(keys):
            group["top_five"] += 1
        elif row["guide"] in targets:
            group["guide_only"].append(test["n"])
        else:
            group["unlocated"].append(test["n"])
    check(len(tests) == 500 and sum(x["controls"] for x in result.values()) == 310, "Control count")
    return dict(finder_sha256=digest(path), sets=result)


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--drive", type=Path, required=True)
    ap.add_argument("--freeze", action="store_true")
    args=ap.parse_args()
    output=FIX / "finder-check.json"
    result=audit(args.drive / "FIND IN FOLIO.html")
    if args.freeze:
        with output.open("x", encoding="utf-8", newline="\n") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
            f.write("\n")
    check(result == read(output), "Finder result changed")
    print(result)


if __name__ == "__main__":
    main()
