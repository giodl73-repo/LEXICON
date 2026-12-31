"""Check the two local sim-82 PDFs against each other and the guide records.

Requires Poppler's pdftotext on PATH. Uses the actual Reader sheets in the
PDF, independently of the JavaScript page-numbering routine.
"""

import argparse
from collections import defaultdict
from hashlib import sha256
from pathlib import Path
import html
import json
import re
import subprocess
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "target/proof-set-sim-82"
ATLAS = ROOT / "guides/atlas"


def read(path):
    return path.read_text(encoding="utf-8")


def norm(text):
    return "".join(unicodedata.normalize("NFKC", text).split())


def check(condition, message):
    if not condition:
        raise ValueError(message)


def extract(file):
    text = subprocess.check_output(["pdftotext", "-raw", "-enc", "UTF-8", file, "-"]).decode("utf-8")
    pages = text.rstrip("\r\n").split("\f")
    if not pages[-1].strip():
        pages.pop()
    check(all(s.strip() for s in pages), file.name + " blank page")
    return list(map(norm, pages))


def index_rows(book, source):
    # Printed headings supply physical positions. Do not infer these from a
    # fixed number of sheets per Table or from a previous proof.
    def key(text):
        return re.sub("[^a-z0-9]", "", unicodedata.normalize("NFKD", text).lower())

    starts = [re.sub(r"^canonicaltableslexicon\d+", "", key(page)) for page in book]
    rows = re.findall(r'<a class="at-list-row" href="#([^"]+)"><span>([^<]+)</span>'
                      r'<b data-table-page="([^"]+)">([^<]+)</b><span>(\d+)</span></a>', source)
    headings = dict(re.findall(r'<article class="dictionary-book__print-table-item"[^>]+'
                               r'data-print-table-title="([^"]+)">\s*<div [^>]+><h2 id="([^"]+)">', source))
    headings = {html.unescape(title): dest for title, dest in headings.items()}
    check(len(rows) == len(headings) == len({row[2] for row in rows}) == {"proof-set-sim-78": 625, "proof-set-sim-79": 800, "proof-set-sim-82": 1000}[SITE.name], "index size")
    result = {}
    last = 0
    for dest, title, owner, printed, example in rows:
        title = html.unescape(title)
        check(headings.get(title) == dest, "index target for " + owner)
        prefix = key(title)
        found = [i + 1 for i, text in enumerate(starts) if text.startswith(prefix)]
        check(len(found) == 1 and found[0] > last, "ambiguous page for " + owner)
        last = found[0]
        result[owner] = (title, last, printed, int(example))
    return result


def number_index(file, output):
    source = read(SITE / "book.html")
    rows = index_rows(extract(file), source)

    def replace(match):
        owner = match[1]
        return f'data-table-page="{owner}">{rows[owner][1]}'

    source, total = re.subn(r'data-table-page="([^"]+)">→', replace, source)
    check(total == len(rows), "incomplete first pass")
    with output.open("x", encoding="utf-8", newline="\n") as out:
        out.write(source)


def check_index(pages):
    rows = index_rows(pages, read(SITE / "book.html"))
    # A sheet must fit all 25 rows. Match each complete printed row on the
    # expected sheet, in order, with page numbers from the second pass.
    sheet = -1
    for i, (owner, (title, number, _, example)) in enumerate(rows.items()):
        if i % 25 == 0:
            label = norm(f"Table index · {i // 25 + 1} of {(len(rows) + 24) // 25}")
            hits = [j for j, page in enumerate(pages) if label in page]
            check(len(hits) == 1 and (sheet == -1 or hits[0] == sheet + 1), "index sheet " + label)
            sheet = hits[0]
            text = pages[sheet]
        line = norm(title) + str(number) + str(example)
        check(line in text, f"index p. {sheet + 1} missing {owner} / {number} / {example}")
        text = text.partition(line)[2]
    return rows


def sheets(pdf_name, proof):
    file = SITE / pdf_name
    receipt = json.loads(read(SITE / (pdf_name + ".manifest.json")))
    details = receipt.get("pdf", receipt)
    for key in ("source_commit", "edition", "workspace_dirty_at_render"):
        check(proof[key] == receipt[key], f"{key} mismatch in {file.name}")
    check(receipt["artifact"] == file.name, file.name)
    check(sha256(file.read_bytes()).hexdigest() == details["sha256"], file.name)
    if "ledger_sha256" in receipt:
        check(receipt["ledger_sha256"] == proof["site_checks"]["atlas_ledger_sha256"], "Reader ledger")
    pages = extract(file)
    check(len(pages) == details["pages"], file.name + " pages")
    return pages


def check_books():
    proof = json.loads(read(SITE / "manifest.json"))
    ledger = ATLAS / "ledger.json"
    check(proof["site_checks"]["atlas_ledger_sha256"] == sha256(ledger.read_bytes()).hexdigest(), "ledger")
    counts = json.loads(read(ledger))["counts"]
    book = sheets("Lexicon-book-proof-sim-82.pdf", proof)
    rows = check_index(book)
    reader = sheets("Lexicon-Reader-Atlas-sim-82.pdf", proof)
    # Find the first recipe by title and method, then verify every page in sequence.
    order = [gid for s in json.loads(read(ATLAS / "collection.json"))["sections"] for gid in s["guides"]]
    cases = {}
    uses = defaultdict(lambda: {"Test": [], "Context": []})
    index = None
    for gid in order:
        guide = json.loads(read(ATLAS / (gid + ".json")))
        recipe = guide["recipe"]
        if index is None:
            index = next(i for i, text in enumerate(reader) if norm(recipe["method"]) in text)
        for key in ("title", "reader", "method", "limit"):
            check(norm(recipe[key]) in reader[index], f"{gid} {key} p. {index + 1}")
        index += 1
        for case in guide["cases"]:
            question = case["question"]
            cid = case["id"]
            number = index + 1
            check(number not in cases, "duplicate Reader sheet")
            cases[number] = (cid, question)
            values = [case[key] for key in ("id", "question", "observations", "proposal", "rival", "judgment")]
            values.extend(case["revision"][key] for key in ("evidence", "judgment"))
            roles = {}
            for role, bindings in (("Test", case["inputs"].values()), ("Context", case.get("context", []))):
                for binding in bindings:
                    owner = binding["sense"].split("/")[0].removeprefix("sense:")
                    roles.setdefault(owner, role)  # a test takes priority over context
                    values.append(binding["reason"])
            for owner, role in roles.items():
                uses[owner][role].append(number)
            for text in values:
                check(norm(text) in reader[index], f"{cid} p. {number} missing {text}")
            index += 1
    check(len(order) == counts["recipes"] and len(cases) == counts["cases"], "guide totals")
    check(index + 1 == len(reader), "unexpected Reader sheet")
    # Check the full printed question, chosen example and ordered page lists
    # for each Table. Each callout must fit on one page.
    articles = re.findall(r'<article class="dictionary-book__print-table-item"[^>]+'
                          r'data-print-table-title="([^"]+)">([\s\S]*?)</article>', read(SITE / "book.html"))
    callouts = []
    for page in book:
        if norm("Lexicon Reader · p.") in page:
            # A floated return link can precede the rest of the page in
            # PDF text order. Require it on the same sheet as the question.
            check(page.count(norm("Table index")) == 1, "missing printed index return")
            callouts.append(page.replace(norm("Table index"), "").split(norm("Lexicon Reader · p."), 1)[1])
    check(len(articles) == len(callouts) == len(uses) == counts["entries"], "Table routes")
    total = 0
    for position, ((title, body), card) in enumerate(zip(articles, callouts)):
        (owner,) = re.findall(r'data-reader-entry="([^"]+)"', body)
        heading = read(ROOT / "tables/entries" / (owner + ".md")).splitlines()[0].removeprefix("# ")
        check(html.unescape(title) == heading, "wrong Table for " + owner)
        check(f'href="#lx-list-{position // 25 + 1}">Table index</a>' in body, "index return " + owner)
        pages = uses.pop(owner)
        check(pages["Test"], "no comparison for " + owner)
        example = pages["Test"][0]
        check(rows[owner][-1] == example, "index Reader page " + owner)
        cid, question = cases[example]
        expected = f"{example} · {cid} {question}"
        for role, numbers in pages.items():
            if numbers:
                expected += role + ", ".join(map(str, numbers))
                total += len(numbers)
        check(card.startswith(norm(expected)), f"wrong Reader route for {owner} ({cid})")
        check(not re.match(r"^(?:,?\d|Test\d|Context\d)", card[len(norm(expected)):]), "extra page for " + owner)
    check(not uses and total == 2208, "Reader references")
    print(f"OK {len(book)} reference pages, {len(rows)} index rows, {len(callouts)} Tables, {total} page references, "
          f"{len(reader)} Reader pages, {len(order)} recipes and {len(cases)} cases")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--edition", choices=("sim-78", "sim-79", "sim-82"), default="sim-82")
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--number-index", type=Path, nargs=2, metavar=("PDF", "HTML"))
    action.add_argument("--check-index", type=Path, metavar="PDF")
    args = parser.parse_args()
    SITE = ROOT / "target" / ("proof-set-" + args.edition)
    if args.edition != "sim-82" and not (args.number_index or args.check_index):
        parser.error("Check each earlier pair from the matching historical commit with its own ledger.")
    if args.number_index:
        number_index(*args.number_index)
    elif args.check_index:
        check_index(extract(args.check_index))
    else:
        check_books()
