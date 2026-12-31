# Information retrieval and information extraction

Information retrieval finds relevant documents or passages. Information extraction turns statements in those sources into structured records, such as an event with a place, date and participants. The two tasks can fail independently.

## From a folder to a fact

For a project on railway openings, retrieval might return a newspaper story about a station. Extraction must identify which station opened when. If a story dated May 8 says the ceremony will be held on May 19, copying the issue date into an opening-date field is an extraction error. A planned ceremony still needs confirmation.

## Check the unit you count

If six of ten returned passages are relevant, retrieval precision is six tenths. Recall requires knowing how many relevant passages were available in total. Evaluate extraction separately by checking the fields and relationships against the source. Returning the right article does not settle which dates are supported.

## Change one thing

A correct opening date is missing from the catalog. How could you locate the fault?

Look first for the supporting article in the returned set. Failure to retrieve it limits the downstream task. If it is present, inspect how the date was attached to the event and whether the source confirms that event.

## Follow the Tables

- [Indexing and retrieval unit](../../../../tables/entries/indexing-retrieval-unit.md) · `retrieval-unit`
- [Retrieval precision and recall](../../../../tables/entries/retrieval-effectiveness.md) · `retrieval-precision`
- [Does the archive permit every reader to copy its photographs?](../../../../guides/atlas/retrieve-the-right-record.md#indexed-exception)

## Sources

- [Stanford CS224N · Information extraction](https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1122/handouts/cs224n-lecture-07-2011-IE.pdf)
- [Stanford · Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf)
