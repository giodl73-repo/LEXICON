# Question source and attribution

The titles in [questions.json](questions.json) are reader questions
posted on Stack Exchange. Each `question` preserves the title returned
by the API on 2026-12-29 with HTML character references decoded.
Follow `source` to the post and edit history and `profile` to its author's
public page. The name is in `author`. No answers or post bodies are
reproduced. The `license` and `license_url` fields attach to each original
question title independently. See [Stack Exchange's licensing page](https://stackoverflow.com/help/licensing)
and [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/),
[3.0](https://creativecommons.org/licenses/by-sa/3.0/) and
[4.0](https://creativecommons.org/licenses/by-sa/4.0/).
The Lexicon content license does not replace these terms.

The number `n` identifies a simulated task. The digest `account_key`
checks that the 100 posts come from distinct network accounts. It is
SHA-256 of the UTF-8 string `lexicon-100-se-network:` followed by the
decimal account ID. This is a deduplication key, not anonymization.
`pool_url` and `rank` describe the one-based position in the API response
at collection. Vote order, attribution and titles can change. Reproduce
with the frozen list instead of resampling the live service.

The subject bands, task types, short retries and minimum answer
requirements are editorial. The account holders did not take part in a
Lexicon study. The original posters may have intended more than the
title states. The unit evaluated is the standalone title. The query
budget, exclusions and scoring standard are in the
[plan](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-100-QUESTIONS-PLAN.md).
The question and plan hashes use UTF-8 with LF line endings.
