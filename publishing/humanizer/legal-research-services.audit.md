# Humanizer audit: legal research services

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.

Passes run: humanize, audit, final_fix on the complete article, section by section.

What changed: the first draft used longer sentences and formal words such as "researcher", "citation checking", and "practical guidance". The final pass split long sentences into one-idea sentences, cut multi-syllable filler ("worker" for "researcher", "cite checks" for "citation checking", "note" for "report or summary", "sites" for "sources"), and kept each body paragraph to three sentences or fewer. The required internal legal research support link and all source names were kept unchanged.

Audit: checked every heading and paragraph for AI-style filler, repeated claims, forced groups of three, sales wording, and jargon. The final read includes the secondary-phrase lines added for keyword coverage ("legal technology", "court research", and "case research"), and they keep the same short-sentence voice. The simple-language gate passes (prose words within the 950 to 1,450 target, average sentence 10.59 words, grade estimate 3.59, zero sentences over 25 words). There are no em dashes or en dashes. Straight quotes are used. The integrated repository article in app/blog/blog-2026-12-17.ts matches this Markdown section by section.

Facts preserved: Thomson Reuters descriptions of CoCounsel Legal, Westlaw Advantage, and Practical Law (more than 650 lawyer-editors); LexisNexis Lexis+ description and Shepard's Citation Services; Bloomberg Law all-in-one platform description; Fastcase statement about more than 80 bar associations / groups and its statement that Fastcase is part of Clio; Northwestern Pritzker Legal Research Center court research guide coverage (court files, filings, case law, Supreme Court); that AI output is not a substitute for reading the cited source; that a licensed lawyer gives advice and makes the final call.

Repair pass: split eight body paragraphs that ran past three sentences at natural idea breaks, and re-ran review_errors on the final Markdown (average sentence 10.59 words, grade estimate 3.59, zero sentences over 25 words). No facts, links, or headings changed.
