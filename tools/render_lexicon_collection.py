"""Build the human-facing parts of the offline collection from the sealed inputs."""
from collections import defaultdict
import html
from html import escape
import json
from pathlib import Path
import posixpath
import re
import subprocess
from urllib.parse import unquote, urlsplit

from analyze_lexicon_destination import NAMES
from check_lexicon_destination import ROOT, WAVE, SETS, load, check, read, relative

UI = ROOT / "tools/lexicon_collection"
BASE = "LEXICON-COLLECTION-WAVE-5-"
REPORTS = {
    "REPORT.html": "RESULT", "REVIEW.html": "ROLES-REVIEW", "REGISTER.html": "REGISTER",
    "PROTOCOL.html": "LOOKUP", "PLAN.html": "PLAN", "PLAN-REVIEW.html": "PLAN-REVIEW",
}
NAV = [
    ("START-HERE.html#books", "Books"), ("lexicon/readings.html", "Readings"),
    ("lexicon/atlas.html", "Atlas"), ("lexicon/coverage.html", "Coverage"),
    ("REGISTER.html", "New concepts"), ("QUESTIONS.html", "Questions"),
    ("REPORT.html", "Report"),
]
TOURS = (
    "desk-roster", "river-arc", "two-green-reports", "silent-bell", "second-letter", "zero-scale",
    "cart-brake", "floating-box", "speaker-band", "mint-leaves", "shift-coverage", "morale-caption",
    "workshop-batches",
)
FIELDS = "n question retry requirement author license profile license_url source community kind".split()


def page(name, title, content, css, pin):
    nav = []
    for target, label in NAV:
        current = ' aria-current="page"' if name == target.split("#")[0] else ''
        nav.append(f'<a href="{target}"{current}>{label}</a>')
    args = {"TITLE": escape(title), "NAV": "\n".join(nav), "CLASS": css, "PIN": pin[:8], "CONTENTS": content}
    return re.sub("%%([A-Z]+)%%", lambda m: args[m[1]], read(UI / "frame.html"))


def home(ledger, results):
    cases = {case["id"]: (guide["id"], case["question"]) for guide in ledger["guides"]
             for case in guide["cases"]}
    starts = []
    chapters = load(ROOT / "guides/atlas/collection.json")["sections"]
    for i, (part, pick) in enumerate(zip(chapters[31:], TOURS, strict=True), 31):
        guide, question = cases[pick]
        check(guide in part["guides"], f"Wrong chapter {i}")
        starts.append(f'<li><a href="lexicon/atlas.html?scope=topic-{i}#{pick}">'
                      f'<span>{escape(part["title"])}</span><b>{escape(question)}</b></a></li>')
    check(list(cases)[750] == "desk-roster", "Print example")
    totals = results["fourth"]["totals"]
    fields = {
        "TOURS": "\n".join(starts), "DESK": "959",
        "NEW": totals["combined"]["title"]["direct"], "OLD": totals["previous"]["title"]["direct"],
        "KNOWN": sum(results[s]["totals"]["combined"]["title"]["direct"] for s in SETS if s != "fourth"),
    }
    return re.sub("%%([A-Z]+)%%", lambda match: str(fields[match[1]]), read(UI / "start.html"))


def credits(questions):
    def link(q, key, title):
        return f'<a href="{escape(q[key])}" rel="noreferrer">{escape(title)}</a>'

    lines = [
        '<h1>Credits and licenses</h1>',
        '<p>Original Lexicon content © 2026 Gio Della-Libera under <a href="LICENSE-CONTENT.md">'
        'CC BY-NC 4.0</a>. See the <a href="LICENSE">software license</a> for the code.</p>',
        '<p>These 400 public titles come from Stack Exchange and retain the license indicated for each '
        'post. HTML entities have been decoded. The credited account may differ from a later editor. '
        'The short queries, criteria and judgments are editorial additions. No post bodies or forum '
        'answers are reproduced. No questioner was contacted.</p>',
        '<div class="jump">' + "".join(f'<a href="#{s}">Set {i}</a>' for i, s in enumerate(SETS, 1))
        + '<a href="QUESTIONS.html">Open comparison</a></div>'
    ]
    for i, (s, records) in enumerate(questions.items(), 1):
        role = "Held out" if s == "fourth" else "Development"
        lines.append(f'<h2 id="{s}">{role} · Set {i}</h2><ol>')
        for q in records:
            lines.append(f'<li id="{s}-{q["n"]}">{link(q, "source", q["question"])}<br>'
                         f'<small>{escape(NAMES[q["community"]])} · {link(q, "profile", q["author"])} · '
                         f'{link(q, "license_url", q["license"])} · '
                         f'<a href="QUESTIONS.html?sample={s}&amp;n={q["n"]}#detail">Compare editions</a></small></li>')
        lines.append("</ol>")
    return "\n".join(lines)


def viewer(context):
    record, books, questions, judgments, rows, notes = context
    idx = {key: i for i, key in enumerate(sorted(books[82]))}
    pages = [dict(title=books[82][k]["title"], href=books[82][k]["href"]) for k in idx]
    for key in books[81]:
        check(books[81][key]["href"] == pages[idx[key]]["href"], "Edition link changed " + key)

    def passage(p):
        return dict(page=idx[p["path"]], **{k: v for k, v in p.items() if k != "path"})

    samples = {}
    for s, group in questions.items():
        items = []
        for q, review, runs, score in zip(group, judgments[s], rows[s], record[s]["items"], strict=True):
            fields = {k: q[k] for k in FIELDS}
            routes = {method: [[idx[p] for p in paths[:5]] for paths in both]
                      for method, both in runs["routes"].items()}
            item = dict(**fields, routes=routes, passages=[passage(p) for p in review["passages"]],
                        results={m: {b: {k: v for k, v in w.items() if k != "path"} for b, w in budgets.items()}
                                 for m, budgets in score["results"].items()})
            if s == "fourth":
                action = notes["items"][q["n"] - 1]
                item.update(screened=review["screened"], assessment=review["assessment"],
                            priority=action["priority"], next=action["next"],
                            leads=[passage(p) for p in action["leads"]])
            items.append(item)
        samples[s] = dict(totals=record[s]["totals"], rows=items)
    payload = dict(pages=pages, communities=NAMES, samples=samples, work=notes["work"])
    return "window.LEXICON_COMPARISON=" + json.dumps(
        payload, ensure_ascii=True, separators=(",", ":")).replace("<", r"\u003c") + ";\n"


def finder(label):
    return (f'<div id="finder" class="finder" hidden><label>{label}'
            '<input type="search" id="term" autocomplete="off"></label>'
            '<button type="button" id="clear">Clear</button>'
            '<output id="total" aria-live="polite"></output></div>')


def bibliography(books):
    citations = defaultdict(list)
    for row in read(WAVE / (BASE + "SOURCES.tsv")).splitlines()[1:]:
        key, label, url, method = row.split("\t")
        check(url.startswith("https://") and method in ("http-200", "web-record"), "Malformed source")
        kind = "HTTP 200" if method == "http-200" else "Web record"
        citations[key].append(f'<li><a href="{escape(url)}" rel="noreferrer">{escape(label)}</a>'
                              f'<small>{escape(urlsplit(url).netloc)} · {kind}</small></li>')
    divisions = {r.split("\t")[2]: r.split("\t")[0]
                 for r in read(WAVE / (BASE + "DEWEY.tsv")).splitlines()[1:]}
    check(len(citations) == 200 and sum(map(len, citations.values())) == 463, "Citation count")
    sections = [
        '<h1>Sources for the 200 additions</h1>',
        '<p>The Tables cite 463 works by occurrence at 416 distinct document addresses. The examples '
        'are synthetic. Of the 416 addresses, 396 returned an ordinary HTTP 200 response and 20 were '
        'located through a web record. A catalog record or an abstract may be the only public text. '
        'A response code cannot validate an interpretation. External reading requires a connection.</p>',
        '<p>The 92 new short readings carry their own sources. Follow the links in the '
        '<a href="lexicon/readings.html">Reader</a> or open the '
        '<a href="data/verification/reading-sources.tsv">reading inventory</a>.</p>',
        f'<div class="jump"><a href="data/{relative(WAVE)}/{BASE}SOURCES.tsv">Table inventory</a>'
        '<a href="data/signals/discover/literature/lexicon-collection-wave-5-sources.md">Research notes</a>'
        '<a href="REGISTER.html">Return to the register</a></div>',
        finder("Filter by term, publisher or division"),
    ]
    for key, links in citations.items():
        slug = Path(key).stem
        sections.append(f'<section class="source" id="source-{slug}"><div>'
                        f'<p class="tag">Dewey {divisions[key]}</p>'
                        f'<h2><a href="lexicon/{books[key]["href"]}">{escape(books[key]["title"])}</a></h2>'
                        f'<a class="source-link" href="REGISTER.html#concept-{slug}">See the question and cases</a>'
                        f'</div><ul>{"".join(links)}</ul></section>')
    return "\n".join(sections) + '<script src="edition/filter.js"></script>'


def register(source):
    source = re.sub(r'<h2[^>]*>(\d00)</h2>', r'<h2 id="d\1">\1</h2>', source)
    jump = '<div class="jump" id="divisions">' + "".join(
        f'<a href="#d{i}00">{i}00</a>' for i in range(10)) + '</div>'
    source = source.replace('<h2 id="d000">', finder("Filter by question, term or division") +
                            jump + '<h2 id="d000">')
    check(source.count('<h2 id="d') == 10, "Division navigation")
    check(source.count('href="lexicon/atlas.html#') == 250, "Case links")

    def label(m):
        found = re.search(r'<a href="lexicon/entries/tables-entries-([\w-]+)\.html"', m[0])
        if not found:
            return m[0]
        key = found[1]
        source_link = f'<br><a class="source-link" href="SOURCES.html#source-{key}">Sources</a>'
        return m[0].replace("<tr", f'<tr id="concept-{key}"', 1).replace("</td>", source_link + "</td>", 1)

    source = re.sub(r"<tr\b[^>]*>[\s\S]*?</tr>", label, source)
    check(source.count(' id="concept-') == 200, "Register rows")
    return source + '<script src="edition/filter.js"></script>'


def documents(books, ledger, pin):
    links = {key: "lexicon/" + page["href"] for key, page in books.items()}
    paths = {html_name: WAVE / (BASE + kind + ".md") for html_name, kind in REPORTS.items()}
    links.update({relative(p): name for name, p in paths.items()})
    links[relative(WAVE / (BASE + "SOURCES.tsv"))] = "SOURCES.html"
    cases = {c["id"]: (g["id"], c["question"]) for g in ledger["guides"] for c in g["cases"]}

    def reroute(match):
        original = html.unescape(match[1])
        parsed = urlsplit(original)
        if parsed.scheme in ("https", "http") or not parsed.path:
            return match[0]
        raw, fragment = unquote(parsed.path), unquote(parsed.fragment)
        path = posixpath.normpath(posixpath.join(relative(WAVE), raw))
        check(not path.startswith(("../", "/")) and not parsed.scheme, original)
        title = match[2]
        if fragment and path.startswith("guides/atlas/"):
            check(cases[fragment][0] == Path(path).stem, original)
            if title == fragment:
                title = escape(cases[fragment][1])
            dest = "lexicon/atlas.html#" + fragment
        else:
            fallback = path if path.startswith(("fixtures/", "tools/")) else "data/" + path
            dest = links.get(path, fallback)
            if fragment:
                dest += "#" + fragment
            if title == Path(path).stem and path in books:
                title = escape(books[path]["title"])
        return '<a href="' + escape(dest) + '">' + title + '</a>'

    for name, src in paths.items():
        raw = subprocess.check_output(
            ["pandoc", "-f", "gfm", "-t", "html5", "--wrap=none", str(src)]).decode()
        source = re.sub(r'<a href="([^"]+)">([\s\S]*?)</a>', reroute, raw)
        source = re.sub(r"<colgroup>[\s\S]*?</colgroup>", "", source)
        source = source.replace("<table>", '<div class="frame" tabindex="0"><table>').replace(
            "</table>", "</table></div>")
        kind = "wide" if name == "REGISTER.html" else "report"
        if kind == "wide":
            source = register(source)
        elif name in ("REPORT.html", "REVIEW.html"):
            jumps = re.findall(r'<h2 id="([a-z0-9-]+)">([^<>]+)</h2>', source)
            check(len(jumps) >= 4, name + " has no section index")
            choices = "".join(f'<a href="#{key}">{text}</a>' for key, text in jumps)
            overview = ('<div class="guide-links"><b>In this review</b><div class="jump">' +
                        choices + '</div></div>')
            source = source.replace("<h2 ", overview + "<h2 ", 1)
            if name == "REPORT.html":
                samples = [("n=82", "82 · New answer"), ("n=97", "97 · Lost partial"),
                           ("n=81", "81 · Useful retry"), ("n=59", "59 · Missing explanation"),
                           ("work=route&amp;n=100", "100 · Overlooked project")]
                options = "".join(f'<a href="QUESTIONS.html?{query}#detail">{text}</a>'
                                  for query, text in samples)
                heading = "Where the score moved</h3>"
                check(heading in source, "Question examples")
                source = source.replace(heading, heading + '<div class="jump">' + options + "</div>", 1)
        yield name, page(name, read(src).splitlines()[0].lstrip("# "), source, kind, pin)


def reports(context, ledger, pin, preview=False):
    result, books, questions, _, _, _ = context
    for filename, heading, source, css in [
        ("START-HERE.html", "The collection", home(ledger, result), "start"),
        ("QUESTIONS.html", "Question study", read(UI / "questions.html"), "questions"),
        ("CREDITS.html", "Credits", credits(questions), "credits"),
        ("SOURCES.html", "Sources", bibliography(books[82]), "bibliography"),
    ]:
        yield filename, page(filename, heading, source, css, pin)
    if not preview:
        yield from documents(books[82], ledger, pin)
    yield "edition/results.js", viewer(context)
    for name in ("desk.js", "filter.js", "questions.js", "collection.css"):
        yield "edition/" + name, read(UI / name)
