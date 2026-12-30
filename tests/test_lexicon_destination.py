"""Small independent tests of the public-title comparison protocol."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import check_lexicon_destination as study


class ComparisonTests(unittest.TestCase):
    def test_one_page_and_one_budget(self):
        pair = [["related", "second", "generic", "tangent", "other", "late"], ["different", "follow"]]
        claims = {"related": "partial", "second": "partial", "late": "direct", "follow": "direct"}
        self.assertEqual(study.best(claims, pair, "title"),
                         dict(grade="partial", via="title", rank=1, path="related"))
        self.assertEqual(study.best(claims, pair, "both"),
                         dict(grade="direct", via="retry", rank=2, path="follow"))
        self.assertEqual(study.best(claims, [[], []], "both"), {"grade": "miss"})

    def test_old_page_requires_same_passage_in_both_editions(self):
        item = dict(path="old", anchor="Precise support")
        books = {81: {"old": "Early passage"}, 82: {"old": "Precise support", "new": "Another passage"}}
        with self.assertRaises(ValueError):
            study.validate_one(item, books)
        study.validate_one(dict(path="new", anchor="Another passage"), books)
        with self.assertRaises(ValueError):
            study.validate_one(dict(path="new", anchor="Fabricated words"), books)

    def test_control_cannot_return_a_future_page(self):
        pages = {81: {"old": {}}, 82: {"old": {}, "new": {}}}
        rows = [dict(n=n+1, routes={k: [["old"], ["old"]] for k in study.METHODS}) for n in range(100)]
        rows[0]["routes"]["material"] = [["new", "old"], ["new"]]
        self.assertEqual(study.pools(rows, pages)[0], ["new", "old"])
        rows[0]["routes"]["ranking"] = [["new"], ["old"]]
        with self.assertRaises(ValueError):
            study.pools(rows, pages)

    def test_duplicate_and_oversized_result_lists(self):
        pages = {81: {str(i) for i in range(25)}, 82: {str(i) for i in range(25)}}
        rows = [dict(n=n+1, routes={k: [[], []] for k in study.METHODS}) for n in range(100)]
        for invalid in (["0", "0"], [str(i) for i in range(21)]):
            rows[1]["routes"]["combined"] = [invalid, []]
            with self.assertRaises(ValueError):
                study.pools(rows, pages)

    def test_a_partial_gain_is_distinct_from_a_direct_gain(self):
        result = study.changes(["miss", "direct", "partial"], ["partial", "miss", "direct"])
        self.assertEqual((result["wins"], result["losses"], result["ties"]), (1, 1, 1))
        self.assertEqual(result["transitions"]["miss"]["partial"], 1)


if __name__ == "__main__":
    unittest.main()
