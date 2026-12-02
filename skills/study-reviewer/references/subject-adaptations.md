# Subject & Learning-Mode Adaptations

Adapt the three layers (**Lessons**, **Practice**, **Tools**) to match both the **learning mode** and the **subject domain**.

---

## 1. Learning Modes

Select the mode that best fits the user's materials (multiple modes can coexist when helpful):

| Mode | Trigger Signals | Primary Focus |
|---|---|---|
| **Exam Mode** | Past papers, rubrics, point breakdowns, grading rules | Mirror exam format, exact wording, point totals, timing, trap analysis, and grading strictness |
| **Certification Mode** | Official exam blueprint/domains, weighted objectives | Map every item to blueprint domain weights; emphasize scenario-based MCQ elimination & weak-domain filtering |
| **Mastery / Self-Study Mode** | Textbooks, lecture notes, papers, personal study goals | Conceptual clarity, mental models, spaced-repetition flashcards, progressive difficulty (recall → apply → synthesize) |
| **Technical Onboarding / Docs Mode** | API docs, RFCs, architecture specs, codebases | Architecture mental models, CLI/API quick-reference cheatsheets, "what happens when..." scenarios, debugging drills |
| **Interview Prep Mode** | Role description, system design, behavioral/coding banks | Timed verbal/written prompts, structured rubrics (STAR / complexity / trade-offs), follow-up probes, red-flag traps |

---

## 2. Subject-Domain Playbooks

| Domain | Lesson Emphasis | Practice Formats | High-Value Tools |
|---|---|---|---|
| **Quantitative** (math, physics, chemistry, accounting, stats, finance) | Formula derivations, variable/unit definitions, boundary conditions, worked multi-step examples | Given → Step-by-step solution → Final value with units & sig figs; trap/sign-error drills | Formula sheet drawer, unit/conversion reference, step-reveal calculator or interactive numeric checker |
| **Programming & Technical** (CS, SQL, systems, DevOps, frameworks) | Execution models, syntax cards, state transitions, edge-case tables | Code/query tracing (line-numbered), bug hunting (exact line + fix + why), exact-output prediction, complexity analysis | Quick syntax/CLI reference drawer, interactive state/truth-table checker, runnable snippets (when safe in-browser JS) |
| **Memorization-Heavy** (anatomy, pharmacology, nursing, history, taxonomy, vocabulary) | High-yield comparison tables, mnemonics, visual diagrams (inline SVG), red-flag lists | Rapid identification drills, flashcard flip deck, "differentiate A vs. B" pairs, fill-in-the-blank | Leitner spaced-repetition queue, timeline view, high-yield filter, Anki CSV export |
| **Essay & Analysis** (literature, philosophy, humanities, policy) | Key frameworks/thinkers, thesis-evidence maps, counterarguments, rubric criteria | Essay prompts with hidden model thesis, outline checkpoints, and rubric self-score checklist | Rubric self-grader checklist, thinker/concept comparison matrix |
| **Case & Application** (law, medicine, clinical, business, ethics) | Decision trees, diagnostic/legal thresholds, statutory elements, contraindications | Vignettes/fact patterns → Issue, Rule, Application, Conclusion (IRAC) or Differential → Next Best Step | Decision/triage table drawer, exception & threshold quick-lookup |
| **Language Learning** | Grammar rules in tables, usage contrasts, false friends, register notes | Cloze/fill-in-blank, conjugation/inflection drills, short translation with acceptable variants, reading passages | Verb/grammar table drawer, vocabulary flashcard deck with spaced repetition, Anki CSV export |

---

## 3. Question-Type Reveal Matrix

Always hide the answer until the learner taps to reveal. Match what is shown vs. hidden to the question type:

| Question Type | Visible Prompt | Hidden Until Reveal |
|---|---|---|
| **Identification / Recall** | Clues, definition, or diagram | Exact target term + acceptable aliases + 1-sentence anchor |
| **Multiple Choice (MCQ)** | Stem + options (tappable on mobile for self-check) | Correct option + 1-sentence reason + why **each** distractor fails |
| **Computation** | Givens, required units, rounding/sig-fig rule | Formula selected, substituted steps, final answer with units, common slip-ups |
| **Code / Process Tracing** | Numbered code/steps + input state | Step-by-step state table + exact output (whitespace/types explicit) |
| **Debugging / Error Finding** | Faulty snippet + intended behavior + error count (if specified) | Exact line/location, corrected snippet, root cause for each bug |
| **Short Answer / Essay** | Prompt + word/point guidance | Model response + itemized rubric checklist (e.g., 1 pt per required point) |
| **Case / Clinical / Legal Vignette** | Fact pattern + question | Structured analysis (IRAC / SOAP / Differential), decisive fact, why runner-up fails |
| **Flashcard** | Front cue (question, term, prompt) | Back answer + mnemonic/trap + confidence rating buttons (`Again / Hard / Good / Easy`) |

---

## 4. Lesson Card Anatomy (Mobile-Optimized)

Keep every lesson scannable on a 390px screen without walls of text:

1. **Title + provenance/module tag**
2. **One-sentence core definition** (visually anchored at the top)
3. **Rules / Steps** (short numbered list or scannable bullets; max 2–3 lines per bullet)
4. **Comparison Table** (whenever comparing 3+ concepts; wrapped in a horizontal-scroll container)
5. **Worked Example** (collapsed or clearly inset card so the learner can test themselves first)
6. **Watch Out / Common Traps** (concise callout highlighting off-by-one errors, lookalike terms, or exam tricks)
7. **How It's Tested / Applied** (1–2 lines connecting the concept directly to practice items)

Drop any subsection that does not genuinely help the concept — never pad with filler.
