"""Exercise the offline inventory, links, controls and diagnostics without a proof build."""
from contextlib import redirect_stdout
from hashlib import sha256
from io import StringIO
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import analyze_lexicon_destination as analysis
import package_lexicon_collection as package
import verify_lexicon_collection as verify


class OfflineTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.directory = Path(directory.name).resolve()
        root = patch.object(verify, "ROOT", self.directory)
        root.start()
        self.addCleanup(root.stop)

    def put(self, key, contents):
        path = self.directory / key
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(contents.encode("utf-8"))
        return key

    def test_missing_extra_and_modified_files(self):
        self.put("book/item", "alpha\n")
        key = "book/item"
        digest = sha256(b"alpha\n").hexdigest()
        self.put("SHA256SUMS.txt", f"{digest}  {key}\n")
        with redirect_stdout(StringIO()):
            self.assertEqual(verify.verify_files(), {key: digest})
        self.put("book/extra", "extra")
        with self.assertRaisesRegex(ValueError, "Unexpected"):
            verify.verify_files()
        self.put(key, "alpha\r\n")
        with self.assertRaisesRegex(ValueError, "Digest mismatch"):
            verify.verify_files()
        self.put("SHA256SUMS.txt", f"{digest}  absent\n")
        with self.assertRaisesRegex(ValueError, "absent"):
            verify.verify_files()

    def test_relative_paths_and_duplicates(self):
        plan = package.Packet()
        for key in ["../file", "/file", "D:/file", r"data\file", "."]:
            with self.assertRaisesRegex(ValueError, "Invalid entry"):
                plan.put(key, "unavailable")
        plan.put("pages/table", "one")
        with self.assertRaisesRegex(ValueError, "Duplicate"):
            plan.put("pages/table", "two")
        plan.put("pages/TABLE", "three")
        with self.assertRaisesRegex(ValueError, "collision"):
            plan.emit(self.directory / "packet", None)
        self.assertFalse((self.directory / "packet").exists())

    def test_refuse_existing_destination(self):
        folder = self.directory / package.NAME
        folder.mkdir()
        self.put(package.NAME + "/retained.txt", "original")
        with self.assertRaisesRegex(ValueError, "new output"):
            package.build(self.directory, self.directory, True)
        self.assertEqual((folder / "retained.txt").read_bytes(), b"original")

    def test_relative_targets_and_url_fragments(self):
        first = self.put("sub/one.html", '<a href="../two%20words.html?q=a#can%27t">Next</a>')
        second = self.put("two words.html", """<main id="can't"></main>""")
        with redirect_stdout(StringIO()):
            verify.verify_links([first, second])
        self.put(second, '<p id="wrong">Moved</p>')
        with self.assertRaisesRegex(ValueError, "missing fragment"):
            verify.verify_links([first, second])
        with self.assertRaisesRegex(ValueError, "missing file"):
            verify.verify_links([first])

    def test_markdown_relative_to_its_own_directory(self):
        src = self.put("notes/wave.md", "[Source](../reads/first%20page.md#section) [Web](https://example.org)")
        dest = self.put("reads/first page.md", "# Section")
        with redirect_stdout(StringIO()):
            verify.verify_notes([src, dest])
        with self.assertRaisesRegex(ValueError, "missing Markdown target"):
            verify.verify_notes([src])

    def test_pdf_page_bounds(self):
        book = self.put("book.pdf", "placeholder")
        self.put("book.pdf.manifest.json", '{"pdf":{"pages":2}}')
        home = self.put("index.html", '<a href="book.pdf#page=2">End</a>')
        with redirect_stdout(StringIO()):
            verify.verify_links([home, book])
        self.put(home, '<a href="book.pdf#page=3">Overrun</a>')
        with self.assertRaisesRegex(ValueError, "Unknown page"):
            verify.verify_links([home, book])

    def test_follow_up_preserves_a_partial_and_a_miss(self):
        tasks = analysis.load(analysis.DIAG)["items"]
        scores = analysis.load(analysis.F / "scores.json")["fourth"]["items"]
        self.assertEqual([x["n"] for x in tasks if x["priority"] == "route"], [81, 100])
        self.assertEqual(scores[80]["results"]["combined"]["title"]["grade"], "partial")
        self.assertEqual(scores[80]["results"]["combined"]["both"]["grade"], "direct")
        self.assertEqual(scores[99]["results"]["combined"]["both"]["grade"], "partial")
        self.assertEqual(tasks[99]["additional"][0]["grade"], "direct")
        self.assertEqual(scores[96]["results"]["previous"]["title"]["grade"], "partial")
        self.assertEqual(scores[96]["results"]["combined"]["title"]["grade"], "miss")

    def test_spreadsheet_safe_exports(self):
        row = analysis.tsv([["=note", " +word", "x\ty", "@note", "O'Brien", 1, None]])
        self.assertEqual(row, "'=note\t' +word\t\"x\ty\"\t'@note\tO'Brien\t1\t\n")


if __name__ == "__main__":
    unittest.main()
