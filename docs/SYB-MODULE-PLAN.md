# SYB (Start Your Business) module – plan and source map

Sidebar tab "ابدأ مشروعك (SYB)" / "Start Your Business (SYB)", standalone module `syb` (order 1.5, between GYB and Costing). Offline, bilingual, no build step. Store key `siyb.syb.v1`, CSS prefix `.sy-`, actions `syx-*`.

## Sources
- English manual: *Start Your Business (SYB)*, ILO 2015 – **authoritative for structure and numbering** (Introduction + Parts I–XIII).
- Arabic manual: official Arabic edition, ILO Regional Office for Arab States, Beirut, 2020. It is organised differently (11 sections; sales plan separate; no "Buying" part, no capital/sources parts; Activity numbering differs).
- Arabic Business Plan booklet (2020): sections follow the *Arabic edition* (1 idea, 2 greening, …). The English booklet was **not supplied**.

## Decisions (please confirm)
1. Module numbering and order follow the English manual (13 parts) in both languages.
2. Arabic text = the official Arabic edition where the content corresponds (extraction artefacts repaired); where it has no match, a preliminary translation, flagged in the module and in Help.
3. Each language uses its own edition's wording for descriptive text (e.g. Activity 1 factor descriptions), so wording can differ slightly between EN and AR.
4. The Business Plan booklet becomes sections inside this module (shared data, e.g. Activity 4 = booklet section 1 under `plan.idea`). English booklet labels are derived from the English manual until the English booklet is supplied.
5. Auto-totals only where the manual/booklet defines a total row. Activity 1 counts are computed live from the learner's choices.
6. Part II purposes table row order follows the extracted English text (PDF text extraction only; verify against the printed page).
7. Alcohol/other regional wording: no changes (as decided for People and Productivity).

## Phases (one PR each, not merged without approval)
| Phase | Scope |
|---|---|
| 1 | Foundation, Help attribution, Introduction, Parts I–III, Activities 1–4 |
| 2 | Part IV Marketing Plan (market research, 7 Ps, sales estimation) |
| 3 | Parts V–VIII (Staff, Organization and Management, Buying, Greening) — DONE (v0.48.0) |
| 4 | Part IX Costing — DONE (v0.49.0) |
| 5 | Parts X–XII (Financial planning, Start-up capital, Sources) — DONE (v0.50.0) |
| 6 | Part XIII (readiness, Action Plan) + first Business Plan booklet sections — DONE (v0.52.0) |
| 7 | Remaining booklet sections + print/PDF — DONE (v0.53.0) |
| 8 | Backup / restore / erase and final QA — DONE (v0.54.0) |

## Phase 2 notes (Part IV)
- Activities 5–17 follow the English manual numbering; the Arabic edition numbers them one higher in places. Arabic edition sections 5 (marketing plan) and 6 (sales plan) both map to Part IV.
- Arabic-edition-only content not carried (English manual has no equivalent): the sales-value formula (quantity × price) and the list of sales-estimation methods, the rent line in the Place example, and the "brand" row. The brand line is kept as a flagged Arabic-only bullet.
- Worked examples differ between editions (products, figures, currency), so each example table holds its own Arabic and English data, shown as printed.
- Needs verification against the printed English pages (extraction was garbled): Tosama product table (Packaging column), second place example (ticked box), City Garbage Recyclers month-by-month sales (only totals shown).
- Learner data: `plan.market.*` = Marketing Plan sections 2.1–2.8 and 3 of the Business Plan booklet (reused by the booklet module later). Totals (promotion, sales, market share) are calculated for display only and never stored.

## Phase 3 notes (Parts V–VIII, Activities 18–23)
- Files: `syb-content-p3.js`, `syb-activities-p3.js`; new generic `check` widget (tick + info per row) and `only:'ar'|'en'` on blocks.
- Arabic text: Arabic edition sections 7 (Staff), 8 (Form and legal responsibilities) and 4 (Greening). Part VII (Buying) has no Arabic-edition counterpart: Arabic is a PRELIMINARY translation, flagged in the section.
- Arabic edition has five legal forms (adds the simple company and the one-person company under Iraqi law); the English manual has four. Each language shows its own comparison table and radio options.
- Not carried (Arabic-edition-only): greening of production factors, greenhouse-gas passage, Arabic greening examples.
- Data paths: `plan.org.structure|staff|count` (booklet 4.1–4.2), `plan.legal.form|reason|owners|resp.*` (booklet 5.1–5.2), `activities.a20|a22|a23`.
- To verify against the English PDF: CGR staff table name/pay mapping (rebuilt from parallel column order; totals consistent), English form comparison table rows, plus the three Part IV items from Phase 2.
- Booklet: the English booklet (ILO 2015) labels were used for 4.1, 4.2, 5.1, 5.2 forms. Activity 4's derived English labels can now be replaced from the booklet in the booklet phase.

## Phase 4 notes (Part IX Costing, Activities 24–25)
- Files: `syb-content-p4.js`, `syb-activities-p4.js`; costing widgets in `syb.js` (`costdep`, `costfixed`, `costmfg`, `costretail`, plus `h`, `ans` parts and `noinfo/heads/tick` options on `check`).
- Calculators = booklet sections 6.1–6.6: depreciation, Fixed Cost Form, manufacturer product costing (up to 4 products, 6.5 total variable cost), retailer/wholesaler Monthly Purchase Form and Fixed Cost Charge. Only inputs are stored (`plan.cost.*`); every result is display-only. Exact ratio is used (no intermediate rounding), so results may differ by one cent from the manual's rounded examples.
- Arabic: the official Arabic edition uses a different costing method and examples; its content is not carried. Arabic text of Part IX is a PRELIMINARY translation from the English (flagged in the section).
- To verify against the English PDF: itemisation of the CGR (other items $4,400) and Tosama (other items $2,362) Fixed Cost Forms. The manual's step diagram prints $6.55 for Super Organic variable cost; $6.05 is used.

## Phase 5 notes (Parts X–XII, Activities 26–32)
- Files: `syb-content-p5.js` (p10–p12), `syb-activities-p5.js` (A26–A32); widgets in `syb.js`: `finplan` (booklet 7.1–7.3: 4 products × 12 months, computed sales values, cost plan, profit plan), `cashplan` (7.4), `rate` (A28), `capital` (8), `sources` (9.1), `repay` (9.2); `check` gained a third column heading (`heads[2]`).
- Paths: `plan.fin.*`, `plan.cap.*`, `plan.src.*`, `plan.loan.*`, `activities.a28|a29`. Only inputs are stored; totals, profit plan, cash chain and the capital/sources comparison are display-only. Sources reads the required capital from the stored `plan.cap`.
- Negative profit / negative month-end cash are shown in brackets, highlighted, with a warning message.
- Arabic: the official Arabic edition structures the financial sections differently; Arabic text of Parts X–XII is a flagged PRELIMINARY translation of the English. Example figures are the English edition's (USD).
- Corrections to the English print (flagged): CGR cost plan September total cost printed 36,674 but 27,680 + 8,964 = 36,644 (the printed grand total 315,448 agrees with 36,644). The Tosama profit plan prints the variable-cost and gross-profit rows swapped relative to their labels in the extraction; rebuilt so that sales − variable = gross and gross − fixed = net (net total 17,288).
- To verify against the printed PDF: Tosama and CGR cash flow tables (column order rebuilt from extraction; month-end chains verified), CGR opening cash row (47,200 placed under Other cash in).

## Phase 6 notes (Part XIII, Activities 33–35, booklet section)
- Files: `syb-content-p6.js` (p13 and the new booklet section `bp`), `syb-activities-p6.js` (A33 readiness checklist, A34 Action Plan, A35 booklet Executive summary); widgets `ready`, `readyband`, `action` in `syb.js`. Radio changes now also trigger display-only recalculation.
- New nav section `bp` "Business Plan booklet" (no part number, phase 6): Executive summary form (`plan.exec.*`, English booklet p.01), a table mapping booklet sections to the activities that fill them, and a note that print/PDF follows in a later phase. Section 1 "Business idea" remains Activity 4 (`plan.idea`); its English labels now follow the English booklet (the "derived label" markers were removed).
- Activity 33: 24 YES/NO questions, counts computed (not stored). The manual's score table prints 24, 11-22 and 0-10 and omits 23; 23 is treated as the middle band and flagged for verification against the printed manual.
- The Action Plan is not numbered in the manual; it is keyed 34 internally and shown by its title only. Paths `plan.action.<heading>.a|c|w|r` (16 headings × Action required / Contact / When / Responsible person).
- Arabic text of Part XIII and the booklet section is a flagged PRELIMINARY translation of the English (the Arabic edition extract has no matching section-11 text).

## Phase 7 notes (compiled Business Plan, print / PDF)
- New nav section `bpf` "Compiled Business Plan (print / PDF)": renders, in booklet order (Executive summary, 1, 2.1–2.8, 3, 4, 5.1, 5.2, 6, 7, 7.4, 8, 9, Action Plan), the same widgets as the activities that fill each booklet section (A35, A4, A6, A9, A11–A17, A18, A19, A21, A25, A26, A27, A30, A32, A34), with the manual's instruction text removed. It reads and writes the same store paths, so edits are shared with the activity pages; totals are display-only.
- Print / Save as PDF uses the browser print dialog (offline-safe, no new library): print CSS hides the app shell, buttons and pager, turns inputs into underlined text, expands textareas and prints on A4 landscape via a named page (`@page bpf`).
- Booklet sections that the manual does not fill from this module (e.g. exercises such as A5/A7/A8/A10/A20/A22–A24, A28–A29, A31, A33) are intentionally not part of the compiled plan.
- Arabic headings of the booklet sections are a flagged preliminary translation of the English booklet titles.

## Phase 8 notes (backup / restore / erase, final QA)
- "My data" panel on the module overview: export a JSON backup (`siyb-syb-backup-DATE.json`, only learner inputs), restore (validated: format, module id, schema version, whitelisted groups, plain values only, 2 MB limit; confirm before replacing; a safety copy `siyb.syb.v1.beforeImport` is kept), erase (confirm + typed word). Only the `siyb.syb.v1` keys are touched; other modules and the language setting are never affected. The file picker is created only when "Restore" is pressed. Nothing is sent anywhere.
- Final QA sweep (`tests/syb-qa-phase8.js`): all 17 pages × AR/EN (no placeholders, no undefined/NaN, every learner field `translate=no` + `data-user-text`), no horizontal overflow at 390 px, every activity 1–35 renders, offline use, no console errors.
- Open items (need the original English PDF): verification of the garbled Part IV items, the CGR/Tosama "other" fixed-cost itemisations, the CGR staff table mapping, the English form-comparison table, the Part X cash-flow tables (column order rebuilt), the score 23 band in Part XIII; Arabic text of Parts X–XIII and the booklet titles is a flagged preliminary translation.
