# EYB module plan — Expand Your Business (وسّع عملك)

Module id `eyb`, sidebar order 8 (last module, immediately before Help). Own store key `siyb.eyb.v1`, backup format `siyb-tools.eyb.backup`, CSS prefix `.ey-`, actions `eyx-`.

## Source and rights (decision needed)
- Source: *Expand Your Business: A training manual*, ILO 2012 (first published 2007), English only, 218 pp. No Arabic edition was supplied.
- **The manual is © ILO 2012 and is not published under the CC BY-SA IGO licence** that covers the GYB/IYB/SYB manuals. The copyright page allows only short excerpts with the source indicated; reproduction and translation need ILO Publications' permission (pubdroit@ilo.org).
- Policy used here: the module contains a **condensed learning summary worded for this application**, the exercise structure, and brief case excerpts (Mega Juice Industries, "MJI"). It does not reproduce the manual's text or tables wholesale. Arabic is an **unofficial preliminary translation**. Help states all of this (one card, no CC claim).
- Before public release the owner should decide whether to request ILO permission (adaptation + Arabic translation).

## Phases (one PR each, no merge without approval)
| Phase | Content |
|---|---|
| 1 | Foundation (registry, store, SW, Help card, CSS, backup/restore/erase), About EYB, Chapter 1 (vision, objectives, measures, thresholds) + Exercises 1–4 |
| 2 (done) | Chapter 2: key success factors (customer segmentation, competitor analysis, STEEP, stakeholders), core competencies (strengths/weaknesses), competitive advantage + matrix |
| 3 | Chapter 3: growth strategies (planned vs unplanned, growth directions, cost/differentiation/focus, growth strategy matrix) |
| 4 | Chapter 4: marketing, strategic operations and HR initiatives |
| 5 | Chapter 5: risk exposure, investment plan and financial forecasts, growth strategy grid |
| 6 | Chapter 6: strategy map and strategy control system (thresholds, traffic lights, data reporting form) |
| 7 | Growth strategy summary page (print / PDF), final QA |

## Phase 1 notes
- Engine cloned from SYB (`eyb.js`) and reduced to generic widgets (grid, area, line, radio) plus content blocks.
- Store groups: `activities` (`e1…e4`). Display-only values are never stored; learner fields carry `translate="no" data-user-text`.
- Version 0.55.0. Tests: `tests/eyb-qa-phase1.js` (added to `run-all.js`).

## Phase 2 notes (v0.56.0)
- Chapter 2 content (`eyb-content-p2.js`) and Exercises 5–15 (`eyb-activities-p2.js`); new widgets in `eyb.js`: `ratios` (five financial ratios, display-only, never stored), `sw` (35-area strengths/weaknesses checklist, radios up/avg/down), `pos` (attractiveness × ability matrix with computed direction), plus `h4` block.
- Matrix reading (3×3 → invest/grow, selective, harvest/divest) is a documented simplification of the manual's nine-cell figure.
- The manual's Table 17 (consolidated goals) is Exercise 15; Chapter 1 Exercises 1–4 stay as drafts.

## Phase 3 notes (v0.57.0)
- Chapter 3 content (`eyb-content-p3.js`): planned vs unplanned growth, four growth directions (Ansoff) with pros/cons, three thrusts (cost, differentiation, focus) with pros/cons, direction × thrust matrix with examples and the MJI matrix.
- Exercises 16 (3×4 growth strategy matrix, new `mat` widget) and 17 (shortlist of candidate strategies, feeds Chapter 5).

## Phase 4 notes
- Chapter 4 (functional initiatives: marketing 4.1, operations 4.2, HRM 4.3) as condensed summary; Exercises 18–22 (initiative templates for marketing/operations/HRM, skills gap, delegation). Budget totals are display-only. Version 0.58.0.

## Phase 5 notes
- Chapter 5 (selecting the growth strategy: consolidate, technical appraisal, financial appraisal, compare) as condensed summary; Exercises 23–31. New widget `appr` (payback period + NPV, inputs stored, results display-only). Fit/risk scores are radios with digit-free values (one…five). Version 0.59.0.

## Phase 6 notes
- Chapter 6 (6.1 strategy map; 6.2 strategy control system: traffic-light and IT-based systems, performance measurement card, monitoring, evaluation) as condensed summary; Exercises 32–38 (text-based cause-effect map, measures/targets review, initiative sequence, control system + thresholds, measurement cards, evaluation plan, lessons). No new widgets. Version 0.60.0. Only the summary page (Phase 7) remains a placeholder.

## Phase 7 notes (final)
- Summary page («ملخص استراتيجية النمو»): read-only document compiled from the learner's entries (vision E1; objectives/measures/targets E31 → E33 → E3; shortlist E17 + chosen strategy E30; initiatives E23 → E18–E20; strategy map E32, sequence E34, control system E35, measurement cards E36, evaluation E37). Empty sections are omitted; nothing is written to storage by viewing it; all learner text is escaped and marked translate=no / data-user-text.
- Print / Save as PDF uses the browser print dialog and the A4 landscape print layout (`.ey-bpf`). Version 0.61.0.
- Final QA: all eight sections ready; no placeholders remain; tests updated accordingly (eyb-qa-phase1/3/4/5/6) and `eyb-qa-phase7` added.
- Still open (outside EYB): verify SYB open items against the original English SYB PDF when supplied.
