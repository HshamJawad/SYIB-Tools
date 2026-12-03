# People and Productivity — implementation notes (Phase 1, v0.38.0)

Source: ILO, *Improve Your Business (IYB): People and Productivity*, 2015 (English original) — the **sole content authority**. Arabic in the app is a **preliminary translation** (not an official ILO translation). The Arabic edition, if supplied later, is a comparison reference only.

## Module identity (owner-approved)

| Item | Value |
|---|---|
| id / modes | `peopleproductivity` |
| Title | EN **People and Productivity** · AR **العاملون والإنتاجية** |
| Global / root / body class / badge | `SIYBPeopleProductivity` · `#ppRoot` · `mode-peopleproductivity` · `PP` |
| Registry | order **7**, group `iyb`, directly after Record Keeping (6) and before Help (99) |
| Storage key | `siyb.iyb.peopleproductivity.v1` (schema 1; header + last section only in Phase 1; `.unreadable` copy on bad data) |
| CSS prefix | `pp-` (stylesheet `styles/peopleproductivity.css`, every selector `.pp-` scoped) |
| Action prefix | **`ppx-`** (`data-act="ppx-go"`). Planning's `pp-add` / `pp-del` are never reused |

## Phase 1 scope

Shell and navigation (overview + introduction + Parts I–IX + end matter = 12 sub-menu items), bilingual landing page with 11 cards, per-section table-of-contents lists with activity ranges and assessment numbers, a later-phase placeholder, credit line on every section page and the full "Source and licence" card on the overview, privacy reminder, store, service-worker/version integration, Help "Source and licence" table entry, base QA suite. **No** learning content, activities, assessments, templates, calculators or charts.

## SIYB brand restriction (documented)

The licence (English original, p. iv) states: *"Adaptations not endorsed by the SME Unit of the ILO cannot use the SIYB brand name and logo."* Therefore:
- the module title is "People and Productivity" (no "SIYB" in titles, labels or badge text);
- no ILO emblem, no SIYB logo and no ILO icon artwork or illustrations are used — diagrams, when needed, are original simple SVG drawings;
- the overview's licence card states the restriction in both languages; the CC BY-SA 3.0 IGO, adaptation and translation disclaimers are reproduced as required;
- the code identifier `SIYBPeopleProductivity` and the repository name are internal and are not displayed to learners.

## Source-inconsistency decisions (owner-approved) — to be applied from Phase 2

| # | Finding | Decision |
|---|---|---|
| A6-Q2 | Assessment 6 Q2 ("Good housekeeping refers to…"): printed key is **a**, but the glossary defines Good housekeeping as "Maintaining an efficient and productive workplace" (option c) | Keep the printed key **(a)**; record the conflict in the notes/QA report |
| A5-Q3 | Assessment 5 Q3 ("People like to work in a team, because…"): printed key **c**; options a and b are also supported by p. 42 | Keep the printed key **(c)**; record the ambiguity |
| Act. 15 | Printed answer says "trail day" | Show **"trial day"**; document the typographical correction (the English printed text is "trail day", p. 38) |
| Other | "seven" types of waste (six listed, p. 55); "Action Plan on page 82" (it is on pp. 101–102); discrimination grounds differ between Part IV and Part VII; Contents lists Part II at "05"; glossary "Troubled worker" vs "troubled employee"; Activity 15 Q1 answer wording; sub-headings missing from the Contents | **Preserved as printed, not silently harmonised**; each documented when the affected content is implemented |

## Rules for later phases (from the approval)

- Only source-supported activities, assessments and templates (free-text fields with printed model answers, MC quiz with the printed key, job description, employment agreement, Act. 5 table, Action Plan). **No calculators, chart builders or organisational-chart builders.**
- The 53 activities are organised inside their parts (I 1–3, II 4–7, III 8–10, IV 11–17, V 18–27, VI 28–33, VII 34–38, VIII 39–42, IX 43–53); never all fields at once; learner entries kept locally.
- Assessments never reveal answers before completion; no pass marks or scoring rules are invented.
- A privacy reminder precedes the sensitive free-text activities (data list `SENSITIVE_ACTIVITIES` = 36, 38–42); no request for names or personal health details.
- English strings are copied verbatim from the source; Arabic is labelled preliminary.

## Existing files changed (integration points only)

`src/modules/registry.js` (one register block) · `service-worker.js` (APP_SHELL + version) · `index.html` (stylesheet link + version) · `src/app.js` (version strings) · `src/modules/help.js` (one row in the original-works table) · `tests/run-all.js` (new suite) · order assertions in `gyb-qa.js`, `marketing-qa.js`, `planning-qa.js` · `help-qa.js` (row count 4 → 5) · version strings in the Marketing, Record Keeping and Help suites. No functional change to Planning, Marketing, GYB, Costing, Stock or Record Keeping.
