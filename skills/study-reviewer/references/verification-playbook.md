# Verification Playbook

Verify **before** delivery. Prefer execution and programmatic checks over mental reasoning. Never claim a check passed unless you actually ran it.

---

## 1. Content & Domain Accuracy Matrix

| Content Type | Mandatory Verification |
|---|---|
| **Code, SQL, CLI commands, scripts** | Execute them in the actual runtime/interpreter; diff exact stdout/stderr against the answer key. |
| **Debugging / error-finding items** | Run the faulty version first (confirm it fails as described), apply your exact answer-key fixes, re-run, and confirm it achieves the target output. |
| **Math, physics, accounting, stats** | Compute every intermediate step and final number via Python/Node/calculator tool — never mentally. Check units and significant figures. |
| **Derived data tables / query results** | Generate result tables programmatically from the source data; do not type derived rows by hand. |
| **Frameworks, APIs, web behavior** | Test behavior in a minimal throwaway script/instance when feasible, or verify against official documentation matching the source version. |
| **Facts, dates, statutes, clinical thresholds** | Cross-check directly against the user's authoritative source. If absent from provided files, verify via reliable documentation and cite, or explicitly mark `[Unverified — check source]`. |
| **Definitions & procedures** | Cross-check wording and notation against the learner's notes/rubric. |

### Fail-Loud Build Scripts
If you use a generator script to compile data/questions into HTML, assert computed values against expected values and **throw/exit non-zero** on any mismatch. Investigate the root cause — never blindly overwrite either side.

---

## 2. Automated HTML Structural Verification (Mandatory)

Run the bundled zero-dependency Node.js validator on every generated HTML reviewer:

```bash
node <path-to-skill>/scripts/verify-reviewer.mjs path/to/reviewer.html
```

Options:
- `--allow-external` — use **only** when the user explicitly approved CDN fonts/scripts/stylesheets.
- `--json` — emit machine-readable JSON output for pipelines.

What the script checks:
1. **Mobile viewport meta:** Presence of `width=device-width` and `viewport-fit=cover`.
2. **Duplicate IDs:** Zero duplicate `id="..."` attributes anywhere in the document.
3. **ARIA tab/panel integrity:** Every `role="tab"` with `aria-controls` targets a real element ID in the DOM; `aria-selected` is present.
4. **Inline JS syntax:** Compiles every inline `<script>` block with Node's `vm.Script` to guarantee zero syntax errors without executing untrusted code.
5. **Offline-first compliance:** Flags any external `http://` or `https://` `<script src>`, `<link href>`, or CSS `@import` unless `--allow-external` is set.
6. **Provenance labeling:** Confirms practice items carry explicit provenance (`data-provenance="transcribed|synthesized|reconstructed"`).
7. **Responsive & print guardrails:** Checks that `<table>` elements sit inside scroll wrappers (or responsive overflow CSS exists) and that `@media print` rules are present.

Fix every **error** reported by the script and re-run until it exits `0`. Review all **warnings** and resolve any that apply.

---

## 3. Interactive & Mobile Viewport Verification

Whenever a browser automation tool (e.g., `agent-browser`, Playwright, Puppeteer) is available in the environment, test the rendered HTML file:

1. **Mobile portrait (`390×844`):**
   - Assert zero `console.error` and zero uncaught `pageerror` exceptions.
   - Check `document.documentElement.scrollWidth <= window.innerWidth` on every primary tab and subtab (no unintended horizontal page scroll).
   - Tap every primary bottom tab (`Lessons`, `Practice`, `Tools`) and at least one subtab per layer; verify active state and `aria-selected` update properly.
   - Expand a `<details>` answer reveal, tap a confidence rating (`Again` / `Good`), reload the page, and confirm state persisted via `localStorage`.
   - Open and close the reference drawer / bottom sheet.
2. **Desktop (`1280×800`):**
   - Confirm layout transitions cleanly to sidebar navigation, bottom bar is hidden, and reading column remains well-proportioned.

---

## 4. Extending an Existing Reviewer (Regression Guard)

When asked to add a chapter, exam set, or fix to an existing reviewer:
- Run a diff (`git diff` or `diff -u`) between the original file and your updated file.
- Verify that untouched sections, existing IDs, `localStorage` keys, and styling are **byte-identical** to the original unless explicitly asked to change them.

---

## 5. Honest Reporting Rule

Never imply a verification step passed if you could not run it. In your final handoff, explicitly list:
- Checks executed and passed (e.g., Python math check, `verify-reviewer.mjs`, mobile headless browser test).
- Checks skipped and why (e.g., "No browser tool available to test live mobile rendering; validated DOM/JS via `verify-reviewer.mjs`").
