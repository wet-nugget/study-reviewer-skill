# Mobile-First UI Spec & `frontend-design` Integration

This specification governs all interactive HTML reviewers. It works in two modes:
1. **With `frontend-design` installed:** Load `frontend-design` to craft a memorable, domain-authentic aesthetic direction (palette, typography pairing, surface hierarchy, micro-interactions), while strictly obeying the mobile-first layout, accessibility, and offline-first constraints below.
2. **Standalone fallback (no `frontend-design` installed):** Use Section 2 below as a complete anti-slop visual design playbook so every reviewer still looks intentional, calm, crisp, and study-grade.

---

## 1. Mobile-First Layout Architecture (Desktop Secondary)

Design first at **`390×844` (portrait phone)** for comfortable one-handed thumb operation. Enhance for tablet/desktop only via progressive breakpoints (`@media (min-width: 900px)`).

### 1.1 Mandatory App-Shell Regions
1. **Compact Sticky Top Bar (`48–56px` height):**
   - Left: Reviewer title (truncated cleanly to 1 line) + compact module/mode indicator.
   - Right: At most 2–3 icon buttons (e.g., Search/Filter, Reference Sheet Drawer, Theme Toggle). Never cram full nav links into the mobile top bar.
   - Include a slim `3px` mastery progress hairline directly beneath the header.
2. **Thumb-Zone Bottom Tab Bar (`position: fixed; bottom: 0`):**
   - Houses the **3 primary layers**: `Lessons`, `Practice`, `Tools` (with crisp inline SVG icons + short labels).
   - Minimum height `56px` + `padding-bottom: env(safe-area-inset-bottom)`.
   - Main scroll container must have bottom padding (`calc(76px + env(safe-area-inset-bottom))`) so content is never hidden behind the bottom bar.
3. **Horizontal Scrollable Pill Subtabs:**
   - Placed at the top of each primary view (e.g., Chapters / Exam Sets / Domains).
   - Use `overflow-x: auto; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch;` with subtle fade/edge breathing room and `white-space: nowrap`.
4. **Bottom Sheet / Slide-Up Drawer (Mobile) → Side Drawer (Desktop):**
   - Use for shared reference materials (formula sheets, datasets, exam rules, mistake log quick-view) so learners can peek at a reference without losing their place in a question.
   - Include backdrop tap-to-close, explicit close button (`≥44×44px`), and `Escape` key handler.
5. **Desktop Responsive Enhancement (`@media (min-width: 900px)`):**
   - Hide the bottom tab bar and promote primary navigation + subtabs into a sticky left sidebar (`240–260px`).
   - Keep reading and practice cards constrained to a comfortable measure (`max-width: 720–780px`) centered in the main pane.

### 1.2 Non-Negotiable Mobile Ergonomics
- **Viewport meta:** `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`
- **Touch targets:** Every interactive control (tabs, pill subtabs, `<summary>` reveal headers, MCQ options, confidence rating buttons, icon buttons) must have a minimum hit target of **`44×44px`**.
- **Zero accidental horizontal page scroll:** Never allow the body to overflow horizontally on a `360px` screen.
  - Wrap every `<table>` in `<div class="table-scroll" role="region" tabindex="0">` with `overflow-x: auto; -webkit-overflow-scrolling: touch;`.
  - Wrap every `<pre><code>` block with `overflow-x: auto; max-width: 100%;` and readable monospace sizing (`13–14px`).
  - Use `overflow-wrap: anywhere` on long inline code tokens, URLs, or identifiers.
- **Readable mobile typography:** Body text `16px` (`1rem`, never smaller than `15px` for prose; prevents iOS input zoom on `<input>`/`<select>`/`<textarea>` by keeping form inputs at `16px`), line-height `1.55–1.65`.
- **Single-column card rhythm:** Generous vertical spacing (`12–16px` between cards, `16px` card padding on mobile) so thumb scrolling feels effortless.

---

## 2. Anti-Slop Visual Craft (Standalone Playbook & `frontend-design` Guardrails)

Whether using `frontend-design` or running standalone, **ban generic AI slop** (purple-indigo gradients on stark white, floating neon glows, cramped dashboards, gratuitous glassmorphism, generic emoji icons). Study interfaces must stay legible for 60+ minutes of reading.

### 2.1 Choose a Domain-Authentic Palette (Light + Dark Modes)
Pick **one** cohesive, warm/editorial or crisp-technical palette suited to the subject and define CSS custom properties for both `[data-theme="light"]` and `[data-theme="dark"]` (respecting `prefers-color-scheme` on first load):

| Subject Vibe | Surface (Light / Dark) | Primary Ink | Accent (1 primary + 1 semantic warning) |
|---|---|---|---|
| **Editorial / Humanities / Law** | Warm paper `#FAF8F5` / `#141311` | `#1C1917` / `#F2EFE9` | Deep forest `#1F5E4B` + ochre `#B45309` |
| **Clinical / Nursing / Bio** | Crisp alabaster `#F7FAFC` / `#0F172A` | `#0F172A` / `#E2E8F0` | Clinical teal `#0F766E` + coral `#C2410C` |
| **Quantitative / STEM / Code** | Neutral slate `#F8FAFC` / `#0D1117` | `#111827` / `#E6EDF3` | Cobalt ink `#1D4ED8` + amber `#B45309` |
| **Language / Flashcard Deck** | Soft ivory `#FCFBF8` / `#171614` | `#1F2937` / `#F3F4F6` | Terracotta `#B84A27` + sage `#2F6F4E` |

Contrast rules:
- Body ink vs. surface: **≥ 7:1** preferred (**≥ 4.5:1** strict minimum).
- Muted metadata & provenance badges: **≥ 4.5:1**.
- Reserve saturated accent color for active navigation, primary reveals, and mastery states — keep reading surfaces calm.

### 2.2 Strictly Offline-First Typography & Icons
Unless the user explicitly requests external CDN assets:
- **Zero external URLs** (no Google Fonts, no CDN JS/CSS, no external images).
- Use intentional, native system font stacks matched to the domain:
  - *Editorial serif headings:* `"Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif`
  - *Clean humanist UI/body:* `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
  - *Code / Formulas / Exact terms:* `ui-monospace, "SFMono-Regular", "Cascadia Code", Consolas, "Liberation Mono", Menlo, monospace`
- **Icons:** Use crisp, lightweight inline `<svg>` icons (`width="20" height="20"`, `stroke="currentColor"`, `stroke-width="1.75"`, `fill="none"`) rather than raw emojis for navigation and toolbars.

### 2.3 Tactile Interaction & Motion
- Subtle, fast transitions (`120–180ms ease`) on tab switches, reveal expansion, and bottom sheet slides.
- Respect `@media (prefers-reduced-motion: reduce)` by disabling non-essential animations.
- Give tapped controls crisp `:active` press feedback and visible `:focus-visible` outlines for keyboard accessibility.

---

## 3. Accessibility & Print Support

### 3.1 ARIA Tab & Disclosure Discipline
- Primary nav tabs and subtabs use `role="tablist"`, `role="tab"`, `aria-selected="true|false"`, and `aria-controls="<panel-id>"`.
- Panels use `role="tabpanel"`, `id="<panel-id>"`, `aria-labelledby="<tab-id>"`, and the `hidden` attribute when inactive.
- Every `<details>` reveal has a clearly styled `<summary>` with an animated chevron and readable prompt ("Reveal Answer & Explanation").

### 3.2 Clean `@media print` Stylesheet
Every generated HTML reviewer must include `@media print` rules so the learner can print or save to PDF cleanly:
- Hide bottom nav, top action buttons, search bars, timers, and rating buttons.
- Expand all visible content panels cleanly (or keep answers hidden/shown based on a print toggle, defaulting to readable full-width cards with `break-inside: avoid` on individual questions).
- Force high-contrast black-on-white surfaces and remove shadows/fixed positioning.
