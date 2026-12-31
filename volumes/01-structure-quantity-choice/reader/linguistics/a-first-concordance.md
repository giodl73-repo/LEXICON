# A beginner’s route into computational linguistics

A good starting reference for computational linguistics is Natural Language Processing with Python by Bird, Klein and Loper. Its online NLTK book introduces Python alongside real texts. The first chapter lets a beginner inspect words in context before building a statistical model.

## Start with a concordance

Follow the book’s current setup instructions and load a sample text. Try the chapter’s concordance operation with a word that can have two meanings. For a text object named text1, the expression `text1.concordance("light")` requests nearby words for each occurrence. Classify a handful of lines by hand.

## A count needs a definition

Decide whether Light and light should count together, and whether lightness belongs. Try the same rule on another text. A concordance can reveal many senses, but the software has retrieved spellings. Check ambiguous cases yourself. Readers new to programming can work through the small Python expressions before tackling the larger corpus exercises.

## Change one thing

The second text contains twice as many matches and four times as many tokens. Is the word relatively more frequent?

No. With the same counting rule its rate per token has halved. A larger collection can raise the count while lowering the rate.

## Follow the Tables

- [Search tokens at indexing and query time](../../../../tables/entries/search-tokenization.md) · `term-split`
- [Phrase search and positional evidence](../../../../tables/entries/positional-search.md) · `position-list`
- [Word classes and the frames a base can enter](../../../../tables/entries/word-class-distribution.md) · `nominal-frame`
- [Can a search for cold frame admit this card as an exact phrase hit?](../../../../guides/atlas/explain-the-missing-hit.md#garden-phrase)

## Sources

- [NLTK · Language processing and Python](https://www.nltk.org/book/ch01.html)
- [Natural Language Processing with Python · Online book](https://www.nltk.org/book_1ed/)
- [Elastic, tokenizer reference](https://www.elastic.co/docs/reference/text-analysis/tokenizer-reference)
