---
name: study-reviewer
description: >-
  Build accurate, verified, mobile-first interactive study reviewers and mastery
  guides from any learning material — course exams, certifications, textbooks,
  lecture slides, handwritten notes, technical documentation, or interview prep.
  Use whenever a user asks to create, extend, or verify a study reviewer, exam
  prep app, flashcard set, practice quiz, cheat sheet, or interactive learning
  guide from source materials.
license: MIT
metadata:
  version: "1.0.0"
  compatibility: "Works across Antigravity, Claude Code, Codex, Cursor, and any agent supporting the open Agent Skills specification."
  tags: "study-reviewer, learning, flashcards, spaced-repetition, mobile-first, exam-prep, offline-html"
---

# Study Reviewer Builder

Build accurate, verified, **mobile-first** study reviewers from any user-supplied learning material (course exams, certifications, technical docs, books, lecture notes, handwritten scans, or interview prep). Follow this procedure in order. Load reference files only when needed.

---

## 0. Non-Negotiable Core Principles

1. **Accuracy over polish.** A wrong answer key is actively harmful because the learner memorizes it.
2. **Never present AI inventions as source material.** Tag every item with its provenance (`Transcribed`, `Synthesized`, or `Reconstructed`).
3. **Verify, do not assume.** Execute code, compute math programmatically, cross-check facts, and validate the delivered HTML before handoff.
4. **Match the target goal.** When official exams, rubrics, or certification blueprints exist, their wording, point values, notation, time limits, and grading rules outrank stylistic preferences.
5. **Preserve what exists.** When extending an existing reviewer, modify only what was requested. Keep its palette, structure, IDs, and untouched sections intact.
6. **Respect the learner's conventions.** Use the exact terminology, notation, units, and symbols from their materials, not generic substitutes.
7. **Mobile-first, offline-first by default.** Design primarily for one-handed phone use with zero external runtime dependencies unless the user explicitly requests online assets; treat desktop as a graceful responsive expansion.

---

## 1. Intake: Establish Mode, Scope, and Constraints

Read every supplied file fully before writing anything. Determine:

| Dimension | How to determine | Default if unspecified |
|---|---|---|
| **Learning mode** | Exam papers/rubrics → **Exam Mode**; cert blueprint → **Certification Mode**; docs/repo/book → **Mastery / Onboarding Mode**; job role → **Interview Mode** | Infer from files; state in one line |
| **Subject & level** | Syllabus, headers, terminology | Infer; ask only if ambiguous |
| **Assessment rules** | Exam instructions (exact spelling, sig figs, units, citation style, no erasures, time limits) | Copy verbatim into reviewer |
| **Point values & variants** | Exam sheets / blueprints | Mirror source exactly |
| **Output format** | User request | Single self-contained offline HTML file (`mobile-first`); Markdown notes or Anki CSV if requested |
| **Existing reviewer** | Attachments | Treat as design & structure source of truth |

Ask the user a question **only** when a wrong assumption would be costly to redo (e.g., conflicting official sources). Otherwise pick a sensible default, state it in one line, and proceed.

---

## 2. Inventory Sources, Handle Messy Input, and Flag Gaps

Rank every source by trust level and inspect for contradictions, omissions, OCR noise, or illegible handwriting.
Read [references/source-intake-and-provenance.md](./references/source-intake-and-provenance.md) whenever dealing with multiple sources, scanned photos, handwritten notes, transcripts, or conflicting materials.

Mandatory rules:
- **Never fix contradictions or missing data silently.** Record every gap/conflict and attach a visible callout to affected items.
- **Label every item** with a visible provenance badge:
  - `Transcribed` — directly from an authoritative source.
  - `Synthesized` — distilled/reorganized faithfully from source explanations or docs.
  - `Reconstructed` — rebuilt from partial/illegible material or written as new practice in the source's style (state any assumption in one line).

---

## 3. Design the Architecture & Subject Adaptation

Organize interactive reviewers into **three top-level layers**:
1. **Lessons** — concise, scannable concept cards (one concept per section).
2. **Practice** — active-recall questions matching the real assessment or mastery goal, with hidden answers by default.
3. **Tools** — subject-relevant utilities (spaced-repetition queue, mistake log, exam timer, formula/reference sheet, Anki CSV export, progress JSON export/import, or interactive calculators/tracers).

Consult [references/subject-adaptations.md](./references/subject-adaptations.md) to tailor lesson blocks, question formats, and tools to the domain (quantitative, programming, memorization-heavy, essay/analysis, case/application, language, certification, or technical docs).

Structural consistency rules:
- If multiple exam variants or modules exist, give every variant the **exact same** subtab structure and point scheme.
- Every interactive control and panel must have a unique `id`, with `aria-selected`, `aria-controls`, and active classes kept strictly in sync.

---

## 4. UI & Mobile-First Design (`frontend-design` Integration)

**Always prioritize mobile usability first, desktop second.**

1. **Check for `frontend-design` skill first.** If the `frontend-design` skill is available in your environment, load and apply its aesthetic direction (bold, subject-appropriate color palette, visual hierarchy, typography craft, micro-interactions, anti-slop discipline) **within** the mobile-first and offline-first constraints below.
2. **Always load [references/mobile-ui-spec.md](./references/mobile-ui-spec.md)** — it defines the mandatory mobile shell (sticky compact header, thumb-zone bottom navigation bar with safe-area padding, scrollable pill subtabs, 44px+ touch targets, bottom sheets for reference data, horizontal-scroll tables/code, `@media print`, and desktop sidebar breakpoint) AND acts as a complete standalone anti-slop UI design playbook if `frontend-design` is not installed.
3. **Offline-first constraint:** Unless the user explicitly approves external assets, produce **one self-contained HTML file** with zero external URLs (no CDN fonts, scripts, icons, or CSS). Use curated system font stacks, inline SVGs, and semantic HTML/Unicode math.
4. For the baseline accessible DOM, ARIA tab wiring, and responsive CSS architecture, reference [examples/mobile-shell-skeleton.html](./examples/mobile-shell-skeleton.html) — adapt its visual aesthetic to the subject rather than shipping a generic clone.

---

## 5. Author Content & Study Engine

### 5.1 Lessons
Use this concise scannable block per concept (drop parts that do not apply):
- **One-sentence definition**
- **Rules / steps / key distinctions** (use a comparison table for 3+ items)
- **Worked example**
- **Common traps & mistakes**
- **How it is tested or applied**

Put exact graded terms (commands, keywords, formulas, legal citations, symbols) in `<code>` formatting. Keep paragraphs short for phone screens.

### 5.2 Practice & Answer Keys
- **Hide answers by default** (`<details><summary>` or reveal button) so the learner attempts first.
- Include a **one-sentence rationale** with every answer, explain traps/distractors, note acceptable alternative forms, and enforce grading rules (units, sig figs, exact spelling).
- Number items and point values for self-grading.

### 5.3 Client-Side Study Engine & Export Modes
Read [references/study-engines.md](./references/study-engines.md) to implement:
- Namespaced `localStorage` persistence (unique key per reviewer so files never collide)
- Confidence rating / Leitner spaced-repetition queue (`Again / Hard / Good / Easy`)
- Automatic mistake log capture + manual review notes
- Optional timed exam mode matching real exam rules
- Dark/light theme toggle + search/tag/provenance filter
- **JSON Progress Export/Import** (so learners can sync progress between phone and desktop offline)
- **Anki CSV/TSV export** and clean **`@media print`** layout (or plain Markdown output if requested)

---

## 6. Verify Before Delivery

Check everything that can be checked. Prefer **execution over reasoning**.
Load [references/verification-playbook.md](./references/verification-playbook.md) for the full domain verification matrix and browser test steps.

Mandatory verification gates:
1. **Domain accuracy:** Run code/queries, compute math with a script/calculator (never mentally), execute faulty debugging items to verify both failure and fix, cross-check facts/citations. Make build scripts fail loudly on mismatches.
2. **Automated HTML validation:** Run the bundled zero-dependency validator on every generated HTML reviewer:
   ```bash
   node <skill-dir>/scripts/verify-reviewer.mjs path/to/reviewer.html
   ```
   (Pass `--allow-external` only if the user explicitly requested CDN dependencies.) Fix all errors before delivery.
3. **Interactive & mobile rendering check:** If a browser/DOM tool (e.g., `agent-browser`, Playwright) is available, test at mobile (`390×844`) and desktop (`1280×800`) viewports: verify zero console errors, no horizontal page overflow, working tabs/subtabs/reveals/bottom sheets, and persisted progress.
4. **Extension diff check:** When extending an existing reviewer, diff against the original to confirm untouched sections are byte-identical.
5. **Honest reporting:** If any check could not be run (no runtime, no browser, no network), explicitly state what was not verified in the final message.

---

## 7. Deliver

1. Save/send the deliverable file(s). Never paste massive HTML files into chat.
2. Open with a 1–2 sentence summary of what was built (including mode, coverage, and any sensible defaults chosen).
3. Report **deviations, gaps, and verification status** clearly:
   - Incomplete, illegible, or contradictory source items and how they were handled.
   - All `Reconstructed` items and any assumptions made.
   - Automated checks passed and any checks that could not be run.
4. Offer **one** natural next step (e.g., adding a timed mock set, importing another chapter, or exporting to Anki), not a menu.

---

## Quick Reference Index

- [Source Intake, Messy Inputs & Provenance](./references/source-intake-and-provenance.md)
- [Subject & Learning-Mode Adaptations](./references/subject-adaptations.md)
- [Mobile-First UI Spec & `frontend-design` Fallback](./references/mobile-ui-spec.md)
- [Client-Side Study Engines, Sync & Export Modes](./references/study-engines.md)
- [Verification Playbook](./references/verification-playbook.md)
- [Automated HTML Validator Script](./scripts/verify-reviewer.mjs)
- [Mobile-First Reference Skeleton](./examples/mobile-shell-skeleton.html)
