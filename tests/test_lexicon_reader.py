"""Offline invariants for the paired Lexicon Reader studies. No rendered edition is required."""
import copy
import csv
import io
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from check_lexicon_reader import (  # noqa: E402
    LAST, SECOND, action, best, changes, check_routes, conditions, load, safe_target,
    score, sha, tsv, validate_passages, verify_questions,
)
from select_lexicon_reader import validate  # noqa: E402


class LexiconReaderTests(unittest.TestCase):
    def test_sealed_tasks(self):
        tasks = verify_questions()
        self.assertEqual(sum(map(len, tasks.values())), 300)
        for folder, tag in [(SECOND, "fresh"), (LAST, "third")]:
            questions = folder / (tag + "-questions.json")
            lock = folder / (tag + "-lock.json")
            review = load(folder / (tag + "-review.json"))
            self.assertEqual(sha(questions, True), review["questions_sha256"])
            self.assertEqual(sha(lock, True), review[tag + "_lock_sha256"])
            self.assertEqual(sha(folder / "edition-lock.json", True), load(lock)["edition_lock_sha256"])
            self.assertEqual(len(review["assessments"]), 100)
        decisions = load(LAST / "third-lock.json")["decisions"]
        validate(tasks["third"], decisions)
        for field, replacement in [("account_key", tasks["original"][0]["account_key"]),
                                   ("retry", "newwordingfromanswers")]:
            altered = copy.deepcopy(tasks["third"])
            altered[0][field] = replacement
            with self.assertRaises(AssertionError):
                validate(altered, decisions)

    def test_no_addition_or_out_of_budget_credit(self):
        hits = {"a": "partial", "b": "partial", "c": "direct"}
        pair = [["q", "a", "w", "e", "r", "c"], ["b"]]
        self.assertEqual(best(hits, pair, "first"), {"grade": "miss"})
        self.assertEqual(best(hits, pair, "both"),
                         dict(path="a", grade="partial", via="title", rank=2))
        self.assertEqual(best(hits, [[], []], "both"), {"grade": "miss"})
        pair[1].append("c")
        self.assertEqual(best(hits, pair, "both")["via"], "retry")
        self.assertEqual(best(hits, pair, "title")["grade"], "partial")

    def test_retrieval_gap_keeps_miss(self):
        sample = dict(n=1, passages=[dict(path="elsewhere", grade="direct")])
        result = score(sample, {"combined": [["a"], ["b"]]})
        self.assertEqual(action(result), "improve retrieval")
        self.assertEqual(result["results"]["combined"]["both"]["grade"], "miss")

    def test_paired_counts_keep_lower_grade_loss(self):
        before = ["direct", "partial", "miss", "direct"]
        after = ["partial", "miss", "direct", "direct"]
        outcome = changes(before, after)
        self.assertEqual([outcome[k] for k in ("wins", "losses", "ties")], [1, 1, 2])
        self.assertEqual(outcome["transitions"]["partial"]["miss"], 1)
        with self.assertRaises(ValueError):
            changes(before[:-1], after)

    def test_link_can_only_target_its_own_material(self):
        methods = conditions(1)
        groups = [{"old"}, {"old", "prev"}, {"old", "prev", "new"}]
        rows = [dict(n=i+1, routes={k: [["old"], []] for k in methods}) for i in range(100)]
        rows[0]["routes"]["combined"][1] = ["new"]
        self.assertEqual(check_routes(rows, groups, methods), 101)
        for bad in [["new"], ["old", "old"], ["old"] * 21]:
            rows[0]["routes"]["ranking"][0] = bad
            with self.assertRaises(ValueError):
                check_routes(rows, groups, methods)

    def test_no_unknown_or_duplicate_credits(self):
        sentence = "Literal text from inside the page."
        passages = [dict(path="a", grade="partial", reason=sentence, anchor=sentence)]
        rows = [dict(n=i+1, assessment=sentence, passages=passages) for i in range(100)]
        validate_passages(rows, {"a": sentence})
        with self.assertRaises(ValueError):
            validate_passages(rows, {"a": "No match."})
        passages.append(passages[0])
        with self.assertRaises(ValueError):
            validate_passages(rows, {"a": sentence})

    def test_packet_paths_and_tabular_export(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            page = root / "book"
            page.mkdir()
            (root / "file").write_text("test")
            (page / "file").write_text("test")
            self.assertTrue(safe_target(page, "file#example").is_file())
            for link in ("../file", "%2e%2e/file", "https://example.com", "//example.com/file"):
                with self.assertRaises(ValueError):
                    safe_target(page, link)
        cells = next(csv.reader(io.StringIO(tsv([["=1", "ordinary", "a\tb"]]).decode()), delimiter="\t"))
        self.assertEqual(cells, ["'=1", "ordinary", "a\tb"])

    def test_no_unseen_scores_overwritten_by_repairs(self):
        stages = load(LAST / "summary.json")["stages"]
        new = stages["sim-81"]["cohorts"]
        old = stages["sim-80"]["cohorts"]["fresh"]
        self.assertEqual(old["exposure"], "unseen")
        self.assertEqual(old["totals"]["combined"], new["fresh"]["totals"]["previous"])
        self.assertEqual(old["totals"]["combined"]["title"]["direct"], 3)
        self.assertEqual(new["fresh"]["exposure"], "development")
        self.assertEqual(new["third"]["exposure"], "unseen")
        self.assertEqual(new["third"]["totals"]["combined"]["title"], dict(direct=7, partial=14, miss=79))
        self.assertEqual(new["third"]["diagnosis"]["improve retrieval"], [32, 48, 82])
        self.assertEqual(new["third"]["totals"]["bm25"]["both"]["direct"], 8)
        self.assertEqual([new[k]["totals"]["combined"]["first"]["direct"]
                          for k in ("original", "fresh")], [100, 100])


if __name__ == "__main__":
    unittest.main()
