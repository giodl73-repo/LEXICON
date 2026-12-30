"""Run the paired comparison locally. No title leaves the machine."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import subprocess
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
FIX = ROOT / "fixtures/lexicon-octavo"
PRIOR = ROOT / "fixtures/lexicon-destination"
LOCK = json.loads((FIX / "selection-lock.json").read_bytes())
SURFACES = ("folio", "drive", "book", "bm25")


def read(path):
    return json.loads(path.read_bytes())


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def tasks():
    fifth = FIX / "fifth-questions.json"
    assert hashlib.sha256(fifth.read_text("utf-8").encode()).hexdigest() == LOCK["questions_sha256"]
    earlier = read(PRIOR / "fourth-questions.json")
    assert len(earlier) == len(read(fifth)) == 100
    return {"fourth":earlier,"fifth":read(fifth)}


def urls(port):
    return f"http://127.0.0.1:{port}/api/"


def retrieve(port, resource, **values):
    with urlopen(urls(port)+resource+"?"+urlencode(values),timeout=120) as result:
        return json.load(result)


def folio(port, queries):
    version = LOCK["source"]["octavo"]
    assert retrieve(port, "bootstrap")["commit"] == version
    def select(text):
        document = retrieve(port,"browse",q=text,collection="lexicon",page=1,sort="catalog",snapshot=version)
        assert all(item["collection"]=="lexicon" for item in document["items"])
        return [item["id"] for item in document["items"][:5]]
    with ThreadPoolExecutor(max_workers=4) as pool:
        rows = list(pool.map(select,queries))
    assert retrieve(port,"bootstrap")["commit"] == version
    return rows


def drive_search(path, queries):
    from playwright.sync_api import sync_playwright
    page_path = path / "START HERE.html"
    assert digest(page_path) == LOCK["source"]["start_sha256"]
    with sync_playwright() as pw:
        if Path(pw.chromium.executable_path).is_file():
            browser = pw.chromium.launch(channel="chromium")
        else:
            browser = pw.chromium.launch(channel="msedge")
        page=browser.new_page()
        errors=[]
        page.on("pageerror",lambda err:errors.append(str(err)))
        page.route("https://**",lambda route:route.abort())
        page.goto(page_path.resolve().as_uri())
        assert page.locator("#list .entry").count()==24
        rows=page.evaluate("""queries=>queries.map(q=>{
            const field=document.getElementById('q');
            field.value=q;
            field.dispatchEvent(new Event('input',{bubbles:true}));
            return [...document.querySelectorAll('#list .entry')].slice(0,5).map(a=>a.hash.slice(1));
        })""",queries)
        browser.close()
        assert not errors, errors
        return rows


def search(book, folder, port):
    sets=tasks()
    queries=[q[k] for tasks_in_set in sets.values() for q in tasks_in_set for k in ("question","retry")]
    assert len(queries)==400 and max(map(len, queries))<=180
    books = json.loads(subprocess.check_output(
        ["node", str(ROOT / "tools/run_lexicon_octavo.js"), str(book)],input=json.dumps(queries).encode()))
    readings=drive_search(folder,queries)
    web=folio(port,queries)
    combined=[dict(folio=f,drive=d,**b) for f,d,b in zip(web,readings,books,strict=True)]
    it=iter(combined)
    result={}
    for tag, batch in sets.items():
        result[tag]=[]
        for q in batch:
            pair=[next(it),next(it)]
            result[tag].append(dict(n=q["n"],routes={k:[v[k] for v in pair] for k in SURFACES}))
    assert next(it,None) is None
    return result


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--book",type=Path,required=True)
    ap.add_argument("--drive",type=Path,required=True)
    ap.add_argument("--port",type=int,default=8812)
    ap.add_argument("--capture",action="store_true")
    args=ap.parse_args()
    rows=search(args.book,args.drive,args.port)
    log=FIX/"routes.json"
    if args.capture:
        with log.open("x",encoding="utf-8",newline="\n") as writer:
            json.dump(rows,writer,ensure_ascii=False,indent=2)
            writer.write("\n")
    assert read(log)==rows
    print("Verified 2 sets of 100 paired titles, 4 systems and 2 attempts each.")


if __name__=="__main__":
    main()
