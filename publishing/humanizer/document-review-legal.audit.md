# Humanizer audit: document review legal

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.

Passes run: humanize, audit, final_fix on the complete article, section by section.

What changed: this revision starts from the previous committed article (`publishing/humanizer/document-review-legal.before.md`, sha256 5e444e398f522957155005de7b591c893c1a1709205ea7090f1e98317753f2d6). The short walk-through paragraph and six-item list in "Tips for efficient and accurate document review" were replaced with a plain-language intro and a seven-row Markdown walkthrough table. Each row names one step, what the team does, who leads it, and the check before moving on. The made-up example stays labeled as an illustration, not real case results, and keeps the original week one to week nine scope, source log, search test, tag calls, privilege flag, second-person check, and firm sign-off. The internal link to https://legalservicesoffshore.com/services/litigation-document-review stayed in the service handoff paragraph, and all nine source names and legal rules stayed unchanged.

Audit: read every heading and paragraph in the revised article for clarity, repeated openings, staged phrasing, sales wording, and jargon. The new intro uses two short sentences, and each table cell uses short direct sentences. The simple-language gate passes: 2603 words, 231 sentences, average sentence 11.27 words, estimated grade 3.00, zero sentences over 25 words. There are no em dashes or en dashes, and straight quotes are used. The rendered article in app/blog/blog-2026-12-18.ts matches this Markdown section by section, and its contextual service link now points to /services/litigation-document-review instead of the fallback /services/legal-research-support.

Facts preserved: every rule, deadline, source, link target, and example detail from the pre-edit article was kept. The walkthrough stays labeled as a made-up illustration, and the guide stays general information, not legal advice.
