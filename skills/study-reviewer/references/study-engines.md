# Client-Side Study Engines, Persistence & Export Modes

Include these lightweight, zero-dependency JavaScript capabilities in interactive HTML reviewers so they work seamlessly offline on mobile and desktop. Keep all logic clean, modular, and strictly contained inside the single HTML file.

---

## 1. Safe `localStorage` Persistence

Multiple HTML reviewers are often opened from the same `file://` origin on a phone or laptop. **Never** use a generic storage key like `"progress"` or `"state"`.

- Define a unique, slugified reviewer ID constant at the top of the script:
  `const STORAGE_KEY = 'study-reviewer:<subject-slug>:<version>';`
- Wrap all `localStorage.getItem` / `setItem` calls in `try { ... } catch {}` so strict mobile private-browsing modes degrade gracefully without throwing runtime errors.
- Persist a clean, versioned JSON schema:
  ```json
  {
    "schemaVersion": 1,
    "reviewerId": "sql-midterm-v1",
    "updatedAt": "2026-01-15T10:00:00.000Z",
    "theme": "light",
    "lastTab": "lessons",
    "lastSubtab": { "lessons": "ch1", "practice": "set-a" },
    "items": {
      "q-1": { "box": 2, "nextDue": 1768500000000, "attempts": 3, "misses": 1, "lastRating": "good" }
    },
    "mistakes": [
      { "id": "m-1", "itemId": "q-1", "date": "2026-01-15", "myAnswer": "...", "whyMissed": "..." }
    ]
  }
  ```

---

## 2. Leitner Spaced-Repetition & Confidence Rating

After revealing an answer on any practice question or flashcard, display a 4-button mobile thumb row (`min-height: 44px` each):

| Rating | Leitner Box Update | Next Review Interval | Side Effect |
|---|---|---|---|
| **Again** | Reset to Box `1` | Due immediately (same session) | Prompts/auto-adds entry to **Mistake Log** |
| **Hard** | Keep current box (min `1`) | `+1 day` | Marks item as needing reinforcement |
| **Good** | Advance `+1` (max `5`) | Box 2: `2d`, Box 3: `4d`, Box 4: `7d`, Box 5: `14d` | Increments mastery progress bar |
| **Easy** | Advance `+2` (max `5`) | Box 3: `4d`, Box 4: `10d`, Box 5: `21d` | Increments mastery progress bar |

In the **Tools** tab (or a quick filter chip in Practice), expose a **"Due Now / Weak Items"** queue that surfaces:
1. Items rated `Again` in this session
2. Items where `nextDue <= Date.now()`
3. Unseen items

---

## 3. Automatic & Editable Mistake Log

In the **Tools** tab (and accessible via drawer):
- Whenever the learner taps **Again** on an item, automatically create or update a mistake log entry capturing: `date`, `itemId` (with jump-to-item link), `topic`, and an optional quick note field (`My answer / Why I missed it`).
- Allow marking a mistake as **Resolved** once answered `Good` or `Easy` twice.
- Support copying the mistake log as Markdown for external note apps.

---

## 4. Timed Exam / Mock Runner (Exam & Certification Modes)

Include when the assessment has a time limit (or when the user asks for timed practice):
- Configurable countdown timer defaulting to the real exam's duration (with Pause, Resume, Reset).
- **Exam Mode Toggle:** hides hints and provenance/trap previews until the learner submits or finishes the set, then reveals a self-grading summary with total points earned vs. possible points.
- Never force-lock the learner out when time expires — show a clear non-blocking banner ("Time's up — review & self-grade") so they can still check their work.

---

## 5. Search, Filtering & Shared Reference Toggle

- Provide a lightweight instant filter bar (text search across card titles/terms + filter chips: `All`, `Unseen`, `Due / Missed`, `Transcribed`, `Reconstructed`).
- Whenever multiple questions rely on one shared dataset, schema, statute, or formula table, put that shared reference inside a **reusable bottom sheet/drawer** (with a one-tap `"View Reference"` pill button in the top bar or question header) and offer a toggle to view **All** or **One Part** at a time.

---

## 6. Cross-Device Progress Sync (Offline JSON Export / Import)

Because single-file HTML reviewers run locally on a phone or laptop without a backend server, learners need a frictionless way to move progress between devices:
- **Export Progress (JSON):** Downloads `<reviewer-slug>-progress.json` (plus a `"Copy JSON"` fallback button for mobile webviews where file downloads are restricted).
- **Import Progress (JSON):** Accepts either a `.json` file upload or pasted JSON text, validates `schemaVersion` and `reviewerId` (warns before overwriting if `reviewerId` differs), and restores state immediately.
- **Reset Progress:** Requires explicit confirmation before clearing `localStorage`.

---

## 7. Extra Output & Export Modes

### Anki Flashcard Export (CSV / TSV)
Provide a one-tap **"Export Anki CSV"** button in the Tools tab that generates a UTF-8 CSV/TSV file directly in-browser from practice items and flashcards:
- Columns: `Front`, `Back`, `Tags` (RFC-4180 properly quoted, escaping internal quotes `""` and newlines cleanly).
- Include the provenance tag and topic/module slug in the `Tags` column (space-separated, Anki-compatible, e.g., `ch02 transcribed`).

### Plain Markdown Mode
When the user explicitly asks for plain Markdown notes instead of HTML:
- Keep the exact same 3-layer outline, lesson anatomy, provenance labels (`[Transcribed]`, `[Synthesized]`, `[Reconstructed]`), conflict callouts, and hidden answers using `<details><summary>` (GitHub/Obsidian-compatible Markdown).
- Append a Markdown mistake-log table and a 1-3-7-14 day spaced-repetition schedule table at the end.
