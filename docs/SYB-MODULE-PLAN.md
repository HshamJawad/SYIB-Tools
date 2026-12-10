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
| 3 | Parts V–VIII (Staff, Organization and Management, Buying, Greening) |
| 4 | Part IX Costing |
| 5 | Parts X–XII (Financial planning, Start-up capital, Sources) |
| 6 | Part XIII (readiness, Action Plan) + first Business Plan booklet sections |
| 7 | Remaining booklet sections + print/PDF |
| 8 | Backup / restore / erase and final QA |

## Phase 2 notes (Part IV)
- Activities 5–17 follow the English manual numbering; the Arabic edition numbers them one higher in places. Arabic edition sections 5 (marketing plan) and 6 (sales plan) both map to Part IV.
- Arabic-edition-only content not carried (English manual has no equivalent): the sales-value formula (quantity × price) and the list of sales-estimation methods, the rent line in the Place example, and the "brand" row. The brand line is kept as a flagged Arabic-only bullet.
- Worked examples differ between editions (products, figures, currency), so each example table holds its own Arabic and English data, shown as printed.
- Needs verification against the printed English pages (extraction was garbled): Tosama product table (Packaging column), second place example (ticked box), City Garbage Recyclers month-by-month sales (only totals shown).
- Learner data: `plan.market.*` = Marketing Plan sections 2.1–2.8 and 3 of the Business Plan booklet (reused by the booklet module later). Totals (promotion, sales, market share) are calculated for display only and never stored.
