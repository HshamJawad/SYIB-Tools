# IYB Record Keeping – implementation notes

Source of truth: ILO, *Improve Your Business (IYB): Record Keeping*, 2015 (official English edition). The Arabic edition is a comparison reference only. Arabic in the tool is a preliminary formal-Arabic translation made directly from the English.

## Phase 1 – Foundation (v0.29.0)
- Registered as `recordkeeping` (order 6, group `iyb`, after Planning); global `SIYBRecordKeeping`, root `#rkRoot`, body class `mode-recordkeeping`, badge `RK`.
- Files: `recordkeeping-store.js`, `recordkeeping-data.js`, `recordkeeping.js`, `styles/recordkeeping.css` (every selector `rk-` prefixed). Shared edits: `registry.js` (registration), `service-worker.js` (APP_SHELL + version), `index.html` (stylesheet link + version), `src/app.js` (version).
- Storage key `siyb.iyb.recordkeeping.v1`: header only (`schemaVersion` 1, `moduleId` "recordkeeping", `language`, `lastSection`, `updatedAt`). Unreadable or foreign-moduleId data is copied to `.unreadable`. No records, transactions or learner answers are stored in Phase 1.
- No learning content, activities, assessments, interactive forms or calculations (Phase 2+). The Forms page lists the manual's ten form names only.
- Attribution: CC BY-SA 3.0 IGO, ILO credit, adaptation and translation disclaimers, no ILO emblem, no SIYB logo.
- **Pre-publication check required:** the right to use the SIYB/IYB name and brand must be verified (the manual states adaptations not endorsed by the ILO SME Unit cannot use the SIYB brand name and logo). Content licence does not grant brand rights.
- Tests: `tests/recordkeeping-qa.js`.

## Source ambiguities recorded in Phase 0 (decisions required before they become logic)
1. VAT columns: p.25 (VAT out = collected on sales, VAT in = paid on purchases) agrees with the p.28 table; the p.27 sentence about the cupboard sale says "VAT in". VAT rates in the examples differ (5% and 10%); no default rate is ever assumed.
2. Years-used convention for depreciation: the p.32 register counts the purchase year as a full year; the Activity 6 answer (p.48) counts one year from Dec 2013 to Dec 2014.
3. Daily Cash Sales Record: the blank form (p.79) has VAT rate/VAT/Total columns that the p.18 instructions do not describe; numbering skips (4).
4. Customers' Accounts Record: blank form has a "Time limit" field absent from the p.21 example. Salary Register: example uses "Social and Health Insurance"; the blank form has Benefits and Insurance.
5. Typos in the source: "$123,1" (p.72), "principle" (p.39), "PLANING" (p.59); glossary cited as pp.75–77 but occupies pp.75–76.

## Phase 2 — Educational content (v0.30.0)

**Implemented**: Introduction (4 sections); Part I (what is record keeping, how records improve your business, Activities 1–2, embedded questions, summary, Assessment 1); Part II (sections 1–6 incl. 3.1–3.3, 4.1–4.7, 5.1–5.2, Activities 3–7, summary, Assessment 2, Activity 5/6 answers from p. 48); Part III (sections 1–7, Assessment 3). Bilingual AR/EN; the Arabic is a preliminary translation (labelled in the module).

**Files**: `recordkeeping-content-intro|part1|part2|part3.js` (content), `recordkeeping-assessments.js` (data, scoring, review, retry), `recordkeeping-activities.js` (renderer, learner responses, reveal), edits to `recordkeeping.js`, `recordkeeping.css`, `registry.js`, `service-worker.js`.

**Storage (schema version stays 1, header unchanged)** — new keys are created only when the learner acts:
- `activities.<id>.q<n>` free-text responses (`a1`…`a7` and embedded questions such as `q-other`); `activities.<id>.revealed` boolean.
- `assessments.<a1|a2|a3>` = `{ answers: { <section>_<item>: value }, submitted, score, total, attempts }`.
Answer values are letters/ids (`t`/`f`, `a`–`c`, word ids), not digits, because the shell’s Arabic digit localiser rewrites digit characters in input values.

**Behaviour**: reflective questions are never scored. Model answers (embedded questions, Activities 5 and 6) are hidden until the learner has written an attempt and chooses to reveal them. Assessments: answers/feedback hidden initially; submit requires all items answered; score = 1 point per item with no pass mark (the manual defines none); review shows correct answers; retry clears the attempt; completion is recorded only on submission.

**Source ambiguities / decisions**
- p. 27 narrative says the cupboard cash sale is recorded under “VAT in” while the p. 28 table shows it as VAT out; the text is reproduced as printed and the table follows p. 28.
- p. 17 receipt is handwritten; the reading (Mr. Pie, 5 cupboards, 454.50 + 45.50 = 500.00, 18/10) is approximate.
- p. 18 text describes four Daily Cash Sales columns; the blank form is shown as a Basic Record Book only (no separate form until Phase 3+).
- Activity 6: the p. 48 answer (125 / 125 / 375 at 31 Dec 2014) is shown as printed.
- p. 38 Detailed Cost Record and p. 44 Reliable Tailors excerpts: column placement was transcribed from the page and is flagged in the UI for checking against the print.
- Source typos kept/normalised: “principle” (principal), “PLANING”.
- Balance Sheet Arabic: قائمة المركز المالي (Phase 2 terminology table governs over FRS v3).

**Not implemented (later phases)**: interactive record forms and calculators, backup/import/erase/report (Phase 7), end matter and forms pages.

## Phase 3 — Core interactive forms (v0.31.0)

**Implemented** (Forms page, three tabs): Basic Record Book, Daily Cash Sales Record, Customers’ Accounts Record. File: `src/modules/recordkeeping-forms.js` (engine + UI); wired in `recordkeeping.js`, registry, service worker; `.rk-*` CSS only.

**Basic Record Book**: columns and order per p.15 (Date, Details, Voucher No., Cash IN/OUT/BALANCE, Bank IN/OUT/BALANCE, Sales, Material, Labour, Overhead, VAT IN/OUT/BALANCE – VAT columns only when the learner marks the business VAT registered, p.25). Opening balances (B/f) for cash and bank. Entry by transaction type; each type writes the columns the manual prescribes and a live preview shows them: sale; purchase (material/overhead); wages (labour/overhead split); cash→bank deposit; bank→cash; loan received; loan payment (interest only to overhead); asset purchase; stock purchase; stock used; tax payment; depreciation. Deposits, withdrawals and loans are never Sales. Balances are plain running sums; VAT balance = VAT IN − VAT OUT, negative shown in brackets (p.25/28). Warnings (not blocks): duplicate voucher number, negative cash/bank balance. Edit, delete (two-step), clear form.
**Verified against the manual**: Modern Furniture November (p.28) – every running balance and the totals row; Activity 5 answer (p.48); Reliable Tailors wages, loan, stock and depreciation entries (pp.36–44).
**Daily Cash Sales Record**: day sheets with item, quantity sold, unit price, amount = quantity × price, total; the total can be transferred once to the Basic Record Book as a cash sale (Cash IN + Sales, optional VAT amount).
**Customers’ Accounts Record**: customers with address, tel, credit limit; credit sale / payment entries with signature text; running balance (Welcome Hotel p.21 reproduces 200/400/800/300); non-blocking warnings above the credit limit and on overpayment. Credit sales are not cash received and create nothing in the Basic Record Book.

**Assumptions**: no currency, no tax rate – VAT is a typed amount (net = amount − VAT). Dates are free text d/m[/y] or ISO as the manual writes them. Numbers accept Arabic-Indic digits.

**Source ambiguities left un-automated (documented, not guessed)**: (1) whether a customer’s payment is also written in Sales, and when a credit sale enters Sales – the manual says a cash payment is cash from sales but does not state the Basic Record Book columns for it, so customer payments are not auto-posted; (2) the p.27 cupboard narrative (“VAT in”) vs the p.28 table (VAT out) – the table is followed; (3) Daily Cash Sales form VAT fields are not specified – only an optional VAT amount at transfer time.

**Storage (schema 1, header unchanged)**: `forms.brb` {unit, vat, openCash, openBank, seq, rows{r<n>}}, `forms.dcsr` {seq, days{d<n>{date, items{i<n>}, posted}}}, `forms.car` {seq, customers{c<n>{name,address,tel,limit,entries{e<n>}}}}. Keys appear only when the learner acts; Phase 1/2 data is untouched.

**Not implemented (Phase 5+)**: receipts as attachments (not required for the first release), cash control comparison (FR-11), reports/PDF, backup/import.

## Phase 4 — Additional record books (v0.32.0)

**Implemented** (seven more tabs on the Forms page, 10 of the manual's 10 forms now interactive): Asset Register (pp.31–34), Salary Register (pp.34–36), Inventory Record (pp.36–37), Detailed Cost Record (pp.37–38), Loan Record (p.39), Creditors' Record (pp.39–40), Tax Payable Record (pp.40–41). File `src/modules/recordkeeping-books.js` (schema-driven specs + engines + UI, global `SIYBRKBooks`); `recordkeeping-forms.js` exports helpers (`SIYBRKForms.h`) and renders the extra tabs; wired in `recordkeeping.js`, registry, service worker (APP_SHELL, v0.32.0), `.rk-*` CSS.

**Fields (from the English forms)**: Asset – name, serial, year bought, cost (VAT excluded), years to be used, years used (learner input) → depreciation per year, accumulated, remaining, totals; "date (as at)" setting. Salary – name, group, wages, benefits, insurance (or total only) → total; groups by business type (multi: Direct/Indirect/Non-production; single: Production/Non-production; trade: Non-production). Inventory – date, details, voucher, In, Out, balance + balance brought forward. Detailed Cost – date, details, voucher, Direct Material ×3, Direct Labour ×3, Indirect Manufacturing, Overhead (product names editable). Loan / Creditors / Tax Payable – date, details, voucher, increase, amount paid, balance (loan: optional interest typed on payments).

**Only manual-stated calculations**: depreciation per year = cost ÷ years; accumulated = per year × years used; remaining = cost − accumulated (p.32); salary total = wages + benefits + insurance, production labour = direct + indirect (pp.34–36); running balances; column totals. No depreciation-by-date, interest, tax-rate, stock-valuation or cost-allocation formula; no currency.

**Verified against the manual**: Reliable Tailors Asset Register rows and totals (9,200 / 2,100 / 4,900 / 4,300), Activity 6 (125 / 125 / 375), Salary Register (660 / 810 / 730 = 2,200; labour 1,470), Inventory (1,400 → 8,900 → 6,400), Detailed Cost wages row (480 / 180 / 810 / 730), Loan (12,000 → 11,000), Creditors (1,200 → 400), Tax Payable (540 → 1,960 → 1,420).

**Optional posts to the Basic Record Book** (each creates a separate BRB row tagged `src: "bk:<book>:<id>"`; guarded so one record can be sent once, re-allowed if the BRB row is deleted): asset → asset row (cost + typed VAT); payday → wages row (total, labour = production total; one per month label); inventory In → stock purchase (In + typed VAT), Out → stock used; loan → loan received / payment (principal + typed interest, interest in Overhead); creditor payment → purchase, Material Costs; tax paid → tax row. Credit purchases and tax payable are not cash and are not posted. Customer payments are still not auto-posted (Phase 3 decision).

**Storage (schema 1, header unchanged)**: `books.<id>` = `{ seq, s: {settings}, rows: { r<n>: {…} } }`; salary also `posts.p<n> {label, brb}`. Keys appear only on learner action; corrupted values are ignored defensively.

**Source ambiguities left un-automated**: (1) years used – the p.32 register counts the purchase year, Activity 6 (p.48) counts one year Dec 2013→Dec 2014, so years used is typed; (2) p.38 column of "Black cotton drill 2,000" cannot be read with certainty from the print (flagged in the UI); (3) the manual does not state VAT treatment on creditor payments – none assumed; (4) "principle" typo (p.39) read as principal; (5) Salary example "Social and Health Insurance" vs blank form "Benefits and Insurance" – all three columns offered; (6) the "Year bought" column asks for the purchase date but the example shows a year – free text.

**Not implemented (Phase 5+)**: Use Records to Improve Your Business (calculations, P&L, balance sheet, tax-payable calculation), reports/PDF, backup/import, cash control.

## Help module — Source and licence (v0.33.0)

A new sidebar entry **المساعدة / Help** (module `help`, `src/modules/help.js`, `styles/help.css`, `.hp-*` selectors, last in the sidebar, outside the IYB group) holds shared information cards. Card 1 is **Source and licence**: ILO as source, CC BY-SA 3.0 IGO with link, the four ILO-based modules (GYB, Marketing, Planning, Record Keeping – 2015) as a table, the adaptation and translation disclaimers (English original + Arabic), the preliminary-translation note, and the no-emblem / SIYB-brand statement. More cards: append an entry to `CARDS` in `help.js` (sub-menu and page are built from it). Help stores nothing.

**De-duplication**: Planning and Record Keeping no longer repeat the full attribution card on every section page; the overview page keeps the full card, section pages show a one-line credit (ILO source, CC BY-SA 3.0 IGO, not endorsed / not an official translation) with a link to Help → Source and licence. GYB (About page) and Marketing (one card) were not repeating and are unchanged.

**Shell changes**: sidebar and top-bar tool titles now follow the interface language (registry titles carry both languages; Marketing/Planning/Record Keeping previously stayed Arabic in English mode); the UI translator skips elements marked `translate="no"` (keeps official English names such as "International Labour Office" intact inside Arabic text).
