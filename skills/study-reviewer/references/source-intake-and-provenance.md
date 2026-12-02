# Source Intake, Messy Inputs, and Provenance

Use this guide whenever building a reviewer from multiple files, scanned images, handwritten notes, lecture transcripts, or incomplete/conflicting materials.

---

## 1. Source Trust Hierarchy

Inventory every provided file or snippet before drafting content and rank it:

1. **Tier 1 — Authoritative Primary Sources:** Official exam papers, official grading rubrics, lab handouts, certification blueprints, RFCs/official API documentation, statutory texts.
   - *Rule:* Copy exact wording, numbering, point values, and constraints verbatim.
2. **Tier 2 — Instructional Materials:** Instructor lecture slides, course textbooks, official study guides, curated reference manuals.
   - *Rule:* Use for definitions, rules, worked procedures, and canonical examples.
3. **Tier 3 — Secondary / Informal Notes:** Classmate notes, third-party summaries, forum posts, auto-generated audio/video transcripts, whiteboard photos.
   - *Rule:* Useful for coverage and intuition, but expect typos, transcription errors, and missing edge cases. Cross-check against Tiers 1–2 whenever possible.
4. **Tier 4 — Agent Reconstructions:** Practice items written in the style of the source, or missing fragments inferred from context.
   - *Rule:* Lowest trust; **must** be visibly tagged `Reconstructed` with assumptions stated in one line.

---

## 2. Handling Messy & Multimodal Sources

Learners frequently supply imperfect real-world inputs. Handle each systematically:

### Photos of Handwritten Notes & Whiteboards
- Read carefully before transcribing. Watch for easily confused glyphs (`1/l/I`, `0/O`, `2/Z`, `5/S`, `u/v`, `μ/u`, `−/+`, subscripts vs. multipliers).
- When a word, symbol, or number is smudged, cropped, or ambiguous:
  - Insert `[illegible — verify on original]` or `[unclear: possibly X]` inline.
  - Never silently "auto-correct" a formula or code line without noting the ambiguity.
- Preserve spatial diagrams (arrows, flowcharts, Venn diagrams, circuit/anatomy callouts) using inline SVG or structured ASCII/tables rather than flattening them into prose.

### Scanned PDFs & Screenshots
- Check page numbers and question indices to detect missing, folded, cut-off, or out-of-order pages.
- Watch for OCR artifacts in tables (shifted columns, merged headers, broken decimal points, dropped negative signs).
- When a screenshot references an external figure or table not included in the attachments, flag it explicitly as a missing dependency.

### Lecture Audio / Video Transcripts
- Expect homophone errors in domain jargon (e.g., "sequel" for `SQL`, "cache" vs. "cash", "eigen" misspellings, misheard drug/case names).
- Cross-check all technical terms, dates, statutes, and formulas against authoritative docs or slides. If no authoritative source is provided, flag uncertain spellings for the learner to verify.

### Technical Docs, Codebases & Books
- Record the version, edition, or commit/date of the source material in the reviewer header (frameworks, laws, and clinical guidelines change over time).
- Extract executable invariants and edge cases rather than summarizing marketing prose.

---

## 3. Detecting and Recording Source Problems

Before writing lessons or practice questions, audit the inventory for:

- **Missing pieces:** Referenced tables, figures, code files, or cut-off pages not provided.
- **Internal contradictions:** A prompt says "find exactly 5 bugs" while only 4 exist; a header says "10 rows" with 11 listed; slide A contradicts slide B.
- **Cross-file conflicts:** Lecture slide gives one formula/threshold while the exam rubric uses another.
- **Ambiguous grading rules:** Unclear whether partial credit applies, whether units are required, or how rounding is specified.

### Conflict Resolution Rules
1. **Never pick a side silently.** Keep the authoritative wording as written and attach a visible callout box (`Check against your source`) explaining the discrepancy.
2. When two sources conflict, surface both in a compact **Source Conflict Note** at the top of the affected item (and summarize all conflicts in the final handoff message).
3. Only ask the user to resolve a conflict upfront if it invalidates a large portion of the reviewer (e.g., two conflicting exam rubrics).

---

## 4. Provenance Badge Specification

Every practice item, exam prompt, and standalone reference block must carry an explicit provenance badge in the UI **and** a `data-provenance` attribute in HTML (for filtering and automated verification):

| Badge | `data-provenance` | Meaning | Visual Treatment |
|---|---|---|---|
| **Transcribed** | `transcribed` | Taken directly from a provided official/source document | High-contrast neutral/accent pill |
| **Synthesized** | `synthesized` | Distilled, structured, or combined from provided notes/docs/books | Secondary calm tint pill |
| **Reconstructed** | `reconstructed` | Rebuilt from partial/illegible material or newly authored practice matching source style | Distinct warm/amber outline pill |

### Mandatory Labeling Rules
1. Show the provenance badge directly on the item card header — never buried only in a footer.
2. Place an inline warning banner at the top of any item whose answer depends on reconstructed, illegible, or contradictory data.
3. Never invent exam wording and label it `Transcribed`.
4. Whenever an item is `Reconstructed`, include a one-line **Assumption / Basis** note (e.g., *"Reconstructed in the format of Exam Set A Q3; assumed 2 decimal places per General Rule 4."*).
5. If the user later asks for plain-text answers or an exported subset, **preserve all provenance labels and caveats**.
