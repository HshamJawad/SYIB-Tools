# People and Productivity — implementation notes (Phase 3, v0.40.0)

Source: ILO, *Improve Your Business (IYB): People and Productivity*, 2015 (English original) — the **sole content authority**. Arabic in the app is a **preliminary translation** (not an official ILO translation). The Arabic edition, if supplied later, is a comparison reference only.

## Module identity (owner-approved)

| Item | Value |
|---|---|
| id / modes | `peopleproductivity` |
| Title | EN **People and Productivity** · AR **العاملون والإنتاجية** |
| Global / root / body class / badge | `SIYBPeopleProductivity` · `#ppRoot` · `mode-peopleproductivity` · `PP` |
| Registry | order **7**, group `iyb`, directly after Record Keeping (6) and before Help (99) |
| Storage key | `siyb.iyb.peopleproductivity.v1` (schema 1; header, last section, `activities`, `assessments`; `.unreadable` copy on bad data) |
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

## Phase 2 (v0.39.0) — Introduction, Parts I–II

**Delivered:** Introduction (printed i–ii), Part I (pp. 1–8, Activities 1–3, Assessment 1), Part II (pp. 9–17, Activities 4–7, Assessment 2). Page references (printed / PDF = printed + 11) are shown on every block. Parts III–IX remain Phase 1 placeholders.

**Files added:** `peopleproductivity-content-intro|part1|part2.js`, `-activities.js`, `-assessments.js`, `tests/peopleproductivity-qa-phase2.js`.

**Storage:** one key `siyb.iyb.peopleproductivity.v1`; no record is created until the learner types or selects (dirty flag; 350 ms debounce). Groups: `activities.<id>` (free text; Activity 5 as `a5.rN.how|ind`), `assessments.sN.qM` (option index) and `assessments.sN.checked`. Last section is stored only once learner data exists. UI state (open card, revealed answers) is memory-only.

**Source / licence notices** are centralised in Help; the overview keeps one Help link and one short preliminary-translation line (Arabic-status label, not an ILO disclaimer — interpretation to confirm). Credit lines and the licence card were removed.

**Assessments:** key hidden until the learner checks all answers or presses "Show the answer key". Per-question "matches / does not match the printed key" only; no score, pass mark or certificate. Printed keys (p. 103): A1 = b, c, c; A2 = c, a, a.

**Source limitations and assumptions**
- Activity 6 Q1 (graphs) and its printed answer graphs are ILO artwork and are not reproduced; no graph builder. The learner is told to draw on paper; proposed alternative (for approval): a static, original, data-derived line chart of the printed table.
- The manual's cartoons (six situations, opener, salon) are not reproduced; their captions and speech-bubble wording are shown as text. The Introduction's six icons are listed by meaning only.
- Activity 5 printed answer is shown as the original nine-row, three-column table.
- Activities 1, 4, 7 have no printed answer in the manual; none is shown.
- Arabic is preliminary; English is the authority.
- Known platform behaviour (pre-existing, outside this module): the app's UI translator rewrites English words inside textarea values while the app is in Arabic mode (e.g. "of" → "من"); text typed in English may display changed after re-render. Not changed here; recommended for a separate fix.
- Digit localiser rewrites digits in `value` attributes; radio values therefore use letters (a–d).

## Phase 3 (v0.40.0) — Parts III–IV

**Delivered:** Part III (printed pp. 19–23, Activities 8–10, Assessment 3) and Part IV (pp. 25–38, Activities 11–17, Assessment 4), with printed/PDF page references on every block. Parts V–IX remain placeholders.

**Files added:** `peopleproductivity-content-part3.js`, `-content-part4.js`, `-activities-p34.js`, `-assessments-p34.js`, `tests/peopleproductivity-qa-phase3.js`. Shell gains four generic block types (`table`, `kv`, `form`, `tree`) and an optional summary lead-in; no new storage group.

**Templates (source-supported only):** Activity 13 = the manual's 10-field job-description template (labels as printed on pp. 28–29); Activity 15 Q3 = the 8 labelled lines of the manual's model employment agreement (p. 38). Entries stay on the device; no print/export (Phase 7 only if approved).

**Printed answers (shown on request):** Activity 9 (org chart), 11, 13, 15. Activities 8, 10, 12, 14, 16, 17 have none in the manual.

**Source limitations and decisions**
- The Activity 9 printed answer is an organization-chart image and the p. 20 Dunder Cement figure is an illustration with characters: neither is reproduced; each is shown as an indented outline list of the printed labels. No org-chart builder is provided. A faithful static original diagram could be proposed for approval.
- Activity 15 printed answer says "trail day"; shown as **"trial day"** with a visible note (owner-approved correction).
- Activity 15 Q1 answer is printed as two questions (preserved as printed).
- Part IV job-description example and answer use "Job requirements :" / "Salary and benefits" wording as printed; the template uses "Salary".
- The HIV/AIDS sentence that crosses pp. 33–34 is kept as one paragraph (ref p. 33).
- The page-25 cartoon text is shown as its printed speech bubbles.
- Printed keys (p. 103): A3 = b, a; A4 = b, a, c, a, c. Verified against the English manual.
- Privacy: Activities 8–17 are not in the sensitive list (36, 38–42); the existing local-storage notice appears on every activity card.

## Phase 4 (v0.41.0) — Parts V–VI
- Added: Part V (printed pp. 39–49, PDF 50–60) and Part VI (pp. 51–62, PDF 62–73); Activities 18–33; Assessments 5–6. Printed answers (shown only on request): Activities 19, 23, 25 (p. 50) and 29, 31, 32 (p. 63). Printed key (p. 103): A5 = c, a, c, b, a; A6 = b, a, c. No score, pass mark or certificate.
- New block types in the shell: `levels` (Maslow needs as a text list, level 5 → 1), `sub` (sub-heading), and `ol` with optional head/note/ref.
- Figures not reproduced (text shown instead): Maslow staircase, teamwork and Sweet Cake cartoons, Lungu workflow pictures, hazard illustrations, PPE picture, Sukuma shop picture. Printed speech-bubble text and captions/labels are shown.
- Source decisions kept as printed (not shown in the learner UI): A5-Q3 key = c although options a and b are also supported on p. 42; A6-Q2 key = a although the glossary describes good housekeeping as option c; “seven common types of waste” (p. 55) is followed by six items; the “Sweep” wording in the five S’s.
- Known pre-existing issue (unchanged): the app UI translator may alter English words inside textareas in Arabic mode.
- Not implemented: Parts VII–IX, end matter, print/PDF, backup/import.

## v0.41.1 — Learner-text protection (Option A of the Phase 4 audit)
- Cause: `src/app.js` treated learner-entered text in unfocused textareas as interface text (dictionary translation of words such as “of”, and digit localisation). Stored data was only altered when the learner edited again.
- Fix: People and Productivity textareas carry `translate="no"` and `data-user-text`; `app.js` skips value translation, text-node translation and digit localisation for elements marked `data-user-text`. Labels, headings, buttons, aria-labels and placeholders are still translated. Storage key and stored data unchanged. Other modules’ textareas are untouched (no global change).
- Source inconsistencies (documentation only, no learner-facing notes): A5-Q3 key c kept (option b appears on p. 42 as an effect of teamwork; option a has no direct support); A6-Q2 key a kept while the glossary (p. 109) words good housekeeping as option c; “seven common types of waste” (p. 55) with six items listed. Activity 31 depends on a figure that is not reproduced; its source-based text is kept and no replacement description is added.

## Phase 5 (v0.42.0) — Parts VII–VIII
- Added: Part VII (printed pp. 65–72, PDF 76–83) and Part VIII (pp. 73–81, PDF 84–92); Activities 34–42; Assessments 7–8. Printed answers (shown only on request): Activity 37 (p. 72), Activities 39 and 41 (p. 81). Printed key (p. 103): A7 = c, a, b, b, a; A8 = c, c, b. No score or pass mark.
- Privacy: a new `privacy` block (application text, tagged “Application guidance”) shows a reminder at the top of Part VIII and before Activities 36, 38, 40, 41, 42: answers stay on the device; no real names, identifiable employee information or personal medical information; answer in general terms. No structured employee or health fields exist. Sensitive text (HIV/AIDS confidentiality, Activity 41 case) is reproduced as printed; the application adds no legal or medical advice.
- Source points kept as printed (documentation only): Activity 41 case says the employee does not want to go to the police, while the printed answer advises counselling and/or the law enforcement agency for domestic violence; Activity 40 is an embedded prompt with no printed answer (one free-text field; guidelines kept as content); Activity 35 builds on Activity 34 (no automatic link); Assessment 7 intro says “exercises” (plural); the Part VII summary mentions “equitable treatment” while the body uses “positive action”.
- Figures not reproduced: conflict cartoon (p. 69), Nicolas/Henry illustration (p. 73), pp. 74 and 76 speech-bubble pictures; printed captions/bubbles shown as text.
- Not implemented: Part IX, Can You Help?, Action Plan, glossary, print/PDF, backup.

## Phase 6 (v0.43.0) – Part IX and end matter

Scope: Part IX Business Relations and Productivity (printed pp. 83–95), Activities 43–53, Assessment 9, and "What Did You Learn in This Manual?" (Can You Help? 1.1–1.6, Action Plan, Answers, Useful Business Words). English ILO 2015 text is authoritative; Arabic is preliminary.

Implementation decisions
- Can You Help? 1.1–1.6 are stored as activity cards with internal ids 101–106 and the Action Plan as 107, shown with a printed `label` (they are not numbered activities in the manual). Storage paths: `activities.c11…c16.*`, `activities.ap.what|how|who|when`.
- Action Plan: the printed blank page (p. 102) is one row of four large boxes; implemented as four textareas, no invented row count. The printed example row (p. 101) is shown as a static table. Privacy reminder before the plan and before 1.5 (Steely).
- Wood's tables (1.1) shown as printed; no calculator. Printed arithmetic was checked and is consistent.
- Printed Answers section (pp. 103–107) is delivered inside each exercise card on request; the key list for Assessments 1–9 (p. 103) is delivered in each assessment card. No separate Answers page, no score, no pass mark.
- Glossary: 19 entries as printed, "More on page" values kept as printed manual pages.

Source observations (documented only, not shown to learners)
- p. 97 says "prepare the Action Plan on page 82"; the Action Plan is on pp. 101–102.
- The printed answer to 1.6 says Brown paid "a bribe", an inference beyond the scenario; preserved as printed.
- The answer to Activity 49 continues across pp. 94–95.
- The back-cover promotional text is not included (attribution stays in Help).

## Phase 7 (v0.44.0) – Practical tools: print / PDF of templates

Review result (verified gaps only): the module already contains the three source-based templates as fillable forms – job description (Activity 13, labels from p. 28–29/37), employment agreement (Activity 15 question 3, labels from the model answer p. 38) and the Action Plan (id 107, pp. 101–102). They had no clean print output. No other form-style template exists in the manual, so none was added.

Implemented
- "Print / save as PDF" button on those three cards only (`ppx-print`). It builds a print-only document (`#ppPrint`, `.pp-printdoc`) from stored learner entries, prints, and removes it. Nothing is written to storage.
- Print layout: title, labelled table (10 rows job description, 8 rows agreement, 4 columns WHAT/HOW/WHO/WHEN for the Action Plan), the learner's text with line breaks, and a note that it is not an official ILO form or certificate. Navigation and controls are hidden in print media.
- Arabic RTL / English LTR follow the current language; learner text keeps `translate="no" data-user-text`.
- Tests render the print media and generate real PDFs (checked with pdftotext/pdfinfo).

Decisions to confirm
- No signature lines were added to the printed agreement (the manual says both parties should sign, p. 31, but the printed model has no signature fields).
- The printed Action Plan excludes the manual's example row; only the learner's entries are printed.
- Print for the rest of the manual is deliberately not provided (Phase 7 scope).

## Phase 8 (v0.45.0) – Export, restore, erase and final QA

Added (home page, "My data" panel; actions `ppx-export`, `ppx-import`, `ppx-erase`)
- **Export:** JSON file `siyb-iyb-peopleproductivity-backup-YYYY-MM-DD.json`: `{ format: "siyb-tools.iyb-peopleproductivity.backup", schemaVersion: 1, exportedAt, data: { schemaVersion, moduleId, language, lastSection, updatedAt, activities, assessments } }`. Learner entries only; no other module's data. With nothing entered, no file is produced (a message explains).
- **Restore:** validated before anything changes: JSON syntax, format id, module id, schema version (1 only; newer rejected), only the `activities` and `assessments` groups accepted, plain values only, no prototype keys, string/array/depth/size limits (2 MB). If data already exists a warning names the backup date and says it will replace the current data; declining changes nothing. Before replacing, a safety copy is kept at `siyb.iyb.peopleproductivity.v1.beforeImport`.
- **Erase:** two steps – a confirmation explaining what is erased (answers, assessment choices, Action Plan; other modules untouched), then typing a confirmation word (ERASE / مسح). Removes the module key, the safety copy and the unreadable copy only.
- Storage key and data structure unchanged. Nothing is transmitted.
- Home "Development status" text (still said Parts I–II only) replaced by an accurate "Available content" statement.

Final content audit (English manual vs module)
- 944 bilingual strings extracted from the content, activities, assessments and data files and compared with the manual text. All activity prompts, all assessment stems/options and all printed-answer paragraphs matched, apart from the items below, which are text-extraction artefacts or deliberate:
  - cartoon and picture wording (read from the page images, not machine-extractable), two-column and table layouts in the extracted text, and the module's own notes (e.g. "illustration not reproduced"): these differ by layout only;
  - Activity 5 answer table (kept as printed, per the owner decision on A5/A6 keys);
  - Activity 6 graph answer (graphs not reproduced; a note says so).
- Assessment keys equal the printed p. 103 list (1 bcc; 2 caa; 3 ba; 4 bacac; 5 cacba; 6 bac; 7 cabba; 8 ccb; 9 cab) – verified automatically.
- Previously documented source inconsistencies are unchanged (see the Phase 4/5/6 notes): A5/A6 keys as printed; p. 97 cites the Action Plan on page 82 (it is on pp. 101–102); 1.6 answer's "bribe" inference; glossary "More on page" numbers as printed.

Remaining limitations
- Arabic is a preliminary translation; real-device, other-browser and screen-reader testing were not possible here.
- Illustrations/cartoons are not reproduced by design (their wording is shown as text).
- Print/PDF exists only for the job description, employment agreement and Action Plan.
