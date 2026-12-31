"""Regression tests for the frozen reader study. No browser or old books required."""
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from check_lexicon_questions_100 import (  # noqa: E402
    G_HASH, Q_HASH, WAVE, body, browser_record, grade_one, load, sha, summarize, verify_files,
)

FIXTURES = ROOT / "fixtures/lexicon-questions-100"


def judgment(*support):
    return {"n": 1, "passages": [{"path": p, "grade": g} for p, g in support]}


def trial(evidence, original, retry=(), control=()):
    return grade_one(evidence, [original, retry] * 4 + [control])


class ReaderStudyTests(unittest.TestCase):
    def test_titles_plans_and_assessments_frozen(self):
        lock = load(FIXTURES / "lock.json")
        self.assertEqual(sha(FIXTURES / "questions.json", True), Q_HASH)
        self.assertEqual(sha(FIXTURES / "review.json", True), G_HASH)
        self.assertEqual(sha(WAVE / "LEXICON-100-QUESTIONS-PLAN.md", True), lock["plan_sha256"])
        questions = load(FIXTURES / "questions.json")
        for key in ("question", "account_key", "source"):
            self.assertEqual(len({q[key] for q in questions}), 100)
        self.assertEqual(len(questions), 100)

    def test_two_fragments_cannot_become_a_direct_answer(self):
        results = trial(judgment(("a", "partial"), ("b", "partial")), ["a"], ["b"])
        self.assertEqual(results["both"][3], {"grade": "partial", "via": "title", "rank": 1, "path": "a"})

    def test_rank_six_cannot_affect_first_search(self):
        results = trial(judgment(("f", "direct")), list("abcdef"), ["f"])
        self.assertEqual(results["title"][3], {"grade": "miss"})
        self.assertEqual(results["first"][3], "miss")
        self.assertEqual(results["both"][3], {"grade": "direct", "via": "retry", "rank": 1, "path": "f"})

    def test_best_page_then_original_route_then_rank(self):
        result = trial(judgment(("a", "partial"), ("b", "direct"), ("c", "direct")),
                       ["a", "c", "b"], ["b"])
        self.assertEqual(result["first"][0], "partial")
        self.assertEqual(result["both"][0], {"grade": "direct", "via": "title", "rank": 2, "path": "c"})

    def test_wider_and_control_cannot_rescue_empty_routes(self):
        results = trial(judgment(("c", "direct")), [], [], ["c"])
        self.assertEqual(results["both"][3]["grade"], "miss")
        self.assertEqual(results["wider"], "direct")
        self.assertEqual(results["bm25"]["via"], "control")

    def test_bad_judgment_fails_closed(self):
        with self.assertRaisesRegex(ValueError, "Duplicate"):
            trial(judgment(("a", "partial"), ("a", "direct")), ["a"])
        with self.assertRaisesRegex(ValueError, "Unknown"):
            trial(judgment(("b", "maybe")), ["b"])

    def test_boilerplate_is_not_answer_text(self):
        with tempfile.TemporaryDirectory() as tmp:
            target = Path(tmp) / "doc.html"
            target.write_text('<nav>before</nav><main id="text"><nav>menu</nav><p>A &amp; B</p>'
                              '<aside>links</aside><script>code</script></main>outside', encoding="utf-8")
            self.assertEqual(body(target), "A & B")

    def test_changed_historical_browser_receipt_rejected(self):
        receipts = load(FIXTURES / "scores.json")["browser"]
        browser_record(receipts)
        receipts[0]["blank_status"] = 0
        with self.assertRaises(ValueError):
            browser_record(receipts)

    def test_manifest_rejects_changed_content(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            p = folder / "START-HERE.html"
            p.write_text("original", encoding="utf-8")
            (folder / "SHA256SUMS.txt").write_text(sha(p)+"  START-HERE.html\n", encoding="utf-8")
            p.write_text("changed", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "START-HERE"):
                verify_files(folder)

    def test_saved_scores_reconstruct_headlines(self):
        scores = load(FIXTURES / "scores.json")
        summary = summarize(scores["rows"], load(FIXTURES / "questions.json"))
        self.assertEqual(summary, {k: v for k, v in scores.items() if k not in ("rows", "browser")})
        self.assertEqual(summary["waves"][-1]["title"], {"direct": 11, "partial": 9, "miss": 80})
        self.assertEqual(summary["waves"][-1]["both"], {"direct": 12, "partial": 13, "miss": 75})
        self.assertEqual(summary["changes"]["miss to direct"], [76])
        self.assertEqual(summary["changes"]["partial to miss"], [31])
        self.assertEqual(summary["changes"]["miss to partial"], [73, 78, 86])


if __name__ == "__main__":
    unittest.main()
