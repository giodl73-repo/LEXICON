"""Check the two local sim-78 PDFs against each other and the guide records.

Requires Poppler's pdftotext on PATH. Uses the actual Reader sheets in the
PDF, independently of the JavaScript page-numbering routine.
"""

from collections import defaultdict
from hashlib import sha256
from pathlib import Path
import html
import json
import re
import subprocess
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "target/proof-set-sim-78"
ATLAS = ROOT / "guides/atlas"


def read(path):
    return path.read_text(encoding="utf-8")


def norm(text):
    return "".join(unicodedata.normalize("NFKC", text).split())


def check(condition, message):
    if not condition:
        raise ValueError(message)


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
    text = subprocess.check_output(["pdftotext", "-raw", "-enc", "UTF-8", file, "-"]).decode("utf-8")
    pages = text.rstrip("\r\n").split("\f")
    if not pages[-1].strip():
        pages.pop()
    check(len(pages) == details["pages"] and all(s.strip() for s in pages), file.name + " pages")
    return list(map(norm, pages))


def check_books():
    proof = json.loads(read(SITE / "manifest.json"))
    ledger = ATLAS / "ledger.json"
    check(proof["site_checks"]["atlas_ledger_sha256"] == sha256(ledger.read_bytes()).hexdigest(), "ledger")
    counts = json.loads(read(ledger))["counts"]
    book = sheets("Lexicon-book-proof-sim-78.pdf", proof)
    reader = sheets("Lexicon-Reader-Atlas-sim-78.pdf", proof)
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
    callouts = [s for page in book for s in page.split(norm("Lexicon Reader · p."))[1:]]
    check(len(articles) == len(callouts) == len(uses) == counts["entries"], "Table routes")
    total = 0
    for (title, body), card in zip(articles, callouts):
        (owner,) = re.findall(r'data-reader-entry="([^"]+)"', body)
        heading = read(ROOT / "tables/entries" / (owner + ".md")).splitlines()[0].removeprefix("# ")
        check(html.unescape(title) == heading, "wrong Table for " + owner)
        pages = uses.pop(owner)
        example = (pages["Test"] or pages["Context"])[0]
        cid, question = cases[example]
        expected = f"{example} · {cid} {question}"
        for role, numbers in pages.items():
            if numbers:
                expected += role + ", ".join(map(str, numbers))
                total += len(numbers)
        check(card.startswith(norm(expected)), f"wrong Reader route for {owner} ({cid})")
        check(not re.match(r"^(?:,?\d|Test\d|Context\d)", card[len(norm(expected)):]), "extra page for " + owner)
    check(not uses and total == 1083, "Reader references")
    print(f"OK {len(book)} reference pages, {len(callouts)} Tables, {total} page references, "
          f"{len(reader)} Reader pages, {len(order)} recipes and {len(cases)} cases")


if __name__ == "__main__":
    check_books()
