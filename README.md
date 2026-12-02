# `study-reviewer` — Mobile-First Agent Skill

An open Agent Skill for building accurate, verified, **mobile-first** interactive study reviewers and mastery guides from any learning material — course exams, certifications, textbooks, lecture slides, handwritten photo scans, technical documentation, or interview prep.

Works with **Antigravity**, **Claude Code**, **Cursor**, **Codex**, and any agent supporting the open Agent Skills specification.

---

## Highlights

- **Accuracy & Provenance First:** Every item is visibly tagged (`Transcribed`, `Synthesized`, or `Reconstructed`), source gaps/contradictions are surfaced instead of hidden, and executable/computational answers are verified programmatically before delivery.
- **Broad Learning Modes:** Supports Exam Mode (strict rubric/point mirroring), Certification Mode, Mastery/Self-Study Mode, Technical Docs/Onboarding Mode, and Interview Prep Mode.
- **Mobile-First, Desktop-Secondary UI:** App-like portrait phone shell (sticky compact header, thumb-zone bottom tab bar with safe-area padding, scrollable pill subtabs, 44px+ touch targets, bottom-sheet reference drawer, horizontal-scroll tables/code) that expands into a clean sidebar layout on desktop.
- **`frontend-design` Ready + Standalone Fallback:** Automatically delegates aesthetic craft to `frontend-design` when installed, and ships a complete anti-slop mobile-first UI playbook as a built-in fallback.
- **Strictly Offline-First Single File:** Generated HTML reviewers require zero internet access or external CDNs by default (curated system font stacks, inline SVGs, native CSS/JS).
- **Built-in Client-Side Study Engine:** Namespaced `localStorage` persistence, Leitner spaced-repetition confidence ratings (`Again / Hard / Good / Easy`), auto-captured mistake log, exam timer, dark/light theme, offline JSON progress export/import (phone ↔ desktop sync), Anki CSV export, and `@media print` support.
- **Zero-Dependency Validator (`scripts/verify-reviewer.mjs`):** Verifies mobile viewport meta, unique IDs, ARIA tab/panel wiring, inline JS syntax, offline compliance, and provenance labels.

---

## Install Anywhere

Once you push this repository to GitHub (replace `<your-username>` with your GitHub handle):

### Option 1: Skills CLI (Recommended)

```bash
# Install globally across supported coding agents
npx skills add <your-username>/study-reviewer-skill -g -y

# Optional companion skill for bespoke UI direction
npx skills add anthropics/skills@frontend-design -g -y
```

### Option 2: Manual / Direct Clone

Copy `skills/study-reviewer` into your agent's skills directory:

- **Global (Antigravity / Codex / multi-agent):** `~/.agents/skills/study-reviewer/`
- **Project-local:** `<repo>/.agents/skills/study-reviewer/`
- **Claude Code:** `~/.claude/skills/study-reviewer/`

---

## Repository Structure

```text
study-reviewer-skill/
├── README.md
├── LICENSE
└── skills/
    └── study-reviewer/
        ├── SKILL.md                                 # Core operating procedure
        ├── references/
        │   ├── source-intake-and-provenance.md      # Source trust ranking, messy/handwritten intake, provenance rules
        │   ├── subject-adaptations.md               # Domain & learning-mode playbooks
        │   ├── mobile-ui-spec.md                    # Mobile-first shell, frontend-design handoff & fallback playbook
        │   ├── study-engines.md                     # Leitner SRS, mistake log, timer, JSON sync, Anki CSV, Markdown mode
        │   └── verification-playbook.md             # Domain checks, HTML validator, mobile viewport testing
        ├── scripts/
        │   └── verify-reviewer.mjs                  # Zero-dependency Node.js HTML validator
        └── examples/
            └── mobile-shell-skeleton.html           # Verified offline mobile-first reference skeleton
```

---

## Running the Validator Manually

```bash
node skills/study-reviewer/scripts/verify-reviewer.mjs path/to/reviewer.html

# If you explicitly allowed CDN fonts/scripts:
node skills/study-reviewer/scripts/verify-reviewer.mjs path/to/reviewer.html --allow-external
```

---

## Publishing to GitHub (First-Time Push)

1. Create an empty repository named `study-reviewer-skill` on GitHub (do not initialize with README/license).
2. Run inside this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/study-reviewer-skill.git
   git branch -M main
   git push -u origin main
   ```

---

## License

MIT — see [LICENSE](./LICENSE).
