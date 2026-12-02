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

## Phase 5 — Use Records to Improve Your Business (v0.34.0)

**Implemented**: new section «حسابات وقوائم من سجلاتك / Calculations and statements from your records» after Part III (`src/modules/recordkeeping-analysis.js`, global `SIYBRKAnalysis`; tabs: Manage your cash, Manage your debtors, Profit and Loss Statement, Tax Payable, Balance Sheet). Every figure shows its source and how it is calculated. Nothing is stored except the learner's own inputs under `analysis.*` (cash counted/date/note; P&L period, month filter, typed totals; tax rate; Balance Sheet date and the step 6/7 alternatives). The Part III educational content page is unchanged.

**Formulas used (all stated in the manual)**: Gross Profit = Sales − Material Costs − Labour Costs; Net Profit = Gross Profit − Overhead Expenses (pp.52–54); Income tax payable = Net Profit × tax rate (p.55) and Net Income = Net Profit − tax (p.55, summary p.59); VAT payable = final balance of the VAT column (p.55); Balance Sheet steps 1–10 with Net worth = Total assets − Total liabilities (pp.57–58); cash check = counted cash vs the last Cash balance (pp.49–50); debtors = Customers' Accounts Record balances vs credit limits (p.51).

**Verified against the manual**: 540 vs 320 (less by 220); 7,000 − 4,000 − 1,500 = 1,500 − 500 = 1,000; Modern Furniture 2013: 36,213 / 11,600 / 15,800 → 8,813 → 4,713 → 4,100; 4,100 × 15% = 615 (Net Income 3,485); VAT (314.6); Balance Sheet 2,000 / 1,500 / 4,730 / 3,500 = 11,730; 3,250 / 250 / 0 = 3,500; net worth 8,230.

**Decisions on source ambiguities (please review)**
1. **No tax rate is assumed**: the rate field is empty and nothing is calculated until the learner types a rate; the 15 % is only the manual's example in the text.
2. **Loss / zero Net Profit and tax**: the manual does not say what to do; no income tax is calculated and Net Income = Net Profit (the page says so).
3. **VAT balance sign**: shown as in the VAT column; a negative balance in brackets is read as VAT payable (as the manual's (314.6) example); the manual does not explain a positive balance, so the page says to ask the tax authority.
4. **P&L period**: the Basic Record Book here is one continuous record, so the statement can use all entries or one calendar month (matched on the month of the entry date; the year is ignored), and any of the four lines can be replaced by the learner's own total (the manual adds monthly totals by hand). Sales come from the Sales column (VAT excluded).
5. **Balance Sheet**: Cash = cash balance + bank balance from the Basic Record Book; Receivable = sum of all customer balances (as the manual says, including negative ones); Inventory = Inventory Record balance (zero without records, p.58); Property = total Remaining value of the Asset Register; Payable / Taxes / Loans = balances of the Creditors', Tax Payable and Loan records, with the manual's alternatives (unpaid invoices / tax bills) typed for steps 6–7. Net worth is not split into invested money and retained profit (no method in the manual).
6. **Debtors**: status compares each balance with the credit limit the learner entered (within / reached / over / none / overpaid); no late-payment or days-overdue rule is invented.
7. Customer payments are still not auto-posted to the Basic Record Book (Phase 3 decision), so Cash and Balance Sheet cash follow what the learner recorded there.

**Not implemented (Phase 6+)**: What Did You Learn, Can You Help? cases, Action Plan, Answers, Useful Business Words, printable forms; Phase 7 backup/report.

## Phase 6 — End-of-Manual Learning and Practice (v0.35.0)

Scope: manual pp. 62–86 — "What Did You Learn in This Manual?" (Can You Help? ×2, Action Plan, Answers), Useful Business Words, and the ten Record Keeping Forms as printable sheets. Phase 7 (backup, import, erase, report) is not started.

Files: `recordkeeping-practice-data.js` (all figures/answers/glossary, transcribed from the English manual), `recordkeeping-practice.js` (the `end` page, global `SIYBRKPractice`), `recordkeeping-printforms.js` (global `SIYBRKPrint`, printable forms panel on the Forms page and the Action Plan print), CSS appended to `styles/recordkeeping.css` (`.rk-*` only), `tests/recordkeeping-qa-phase6.js` (65 checks).

Design decisions
- Practice is separate from the learner's own records. Everything is stored under `practice.*` (`practice.laundry.*`, `practice.yusuf.*`, `practice.plan.*`). Nothing is written to `forms.*`, `books.*` or `analysis.*`. Opening any tab writes nothing; keys appear only when the learner types or presses a button.
- Reliable Laundry (pp. 64–65, answers p. 71): the 3 April row is pre-filled as in the manual; the learner enters credit sales, amount paid, balance and signature for 15/4, 17/4, 23/4, 30/4, then answers Q1–Q3. Reliable Tailors is NOT an exercise (it is an example inside Part I/II).
- Yusuf Solar Distributors (pp. 66–68, answers pp. 72–74): the six printed rows (4/2–18/2) and opening balances are fixed; the learner enters nine transactions (voucher, cash/bank in/out, sales, material, overhead, VAT in/out). Balances and totals are calculated live from the entries; Q3–Q5 are typed.
- Checking: entries are compared with the manual's own figures (✔/✘ per entry, cleared when the learner edits). The manual defines no scoring for these exercises, so none is shown (same approach as the Phase 2 reflective activities). The manual's answers can be revealed only after the learner has entered something; open questions (Laundry Q3, "where does Yusuf get the figures") are not machine-checked.
- Amounts: blank and "-" count as zero; Arabic digits/separators and thousands separators are accepted; at most two decimals.
- Action Plan (pp. 68–70): the manual's Fatuma example plus a learner table with the original WHAT / HOW / WHO / WHEN columns (add/delete rows, saved locally, printable). The six suggestions are listed.
- Answers: the three assessments' answers are rendered from the same keys the Phase 2 engine uses (a test asserts equality with p. 71), and both Can You Help? answer sets are shown on demand.
- Useful Business Words: the 24 words (pp. 75–77) with the English meaning, a preliminary Fusha Arabic term and meaning, the manual's page references and an in-page search. Arabic terms follow the approved terminology (الميزانية العمومية، سجل الأصول، سجل الأجور، قائمة الأرباح والخسائر…).
- Printable forms: the ten blank forms in the manual's order with its headings, numbered columns and blank rows; one or all can be printed (A4, landscape for the Basic Record Book and the Detailed Cost Record). Printing builds a temporary sheet outside the app shell (`body.rk-printing`) and removes it after `afterprint` (30 s fallback). Forms carry the source/licence footer. Nothing is stored.

Source ambiguities (documented, decided conservatively)
- Answer 3e prints "$123,1". Read as $123.10: it equals the VAT balance (123.1) in the manual's own table and 245.9 − 122.8.
- Yusuf's VAT columns: IN = VAT paid on purchases (total 122.8), OUT = VAT collected on sales (total 245.9); a balance in brackets is VAT owed to the government (consistent with the (314.6) convention used in Phase 5). The extracted column labels are ambiguous, so this was derived from the totals row and verified by recomputing every balance.
- Wages (Wekesa $100) and Yusuf's own salary ($400) are in Overhead Expenses, as the manual's note on question 5 says; hence no Labour Costs column in the practice table.
- The glossary lists "Customers' Account Record" and "Loans Record" while the forms use "Customers' Accounts Record" and "Loan Record". The glossary keeps the manual's wording; Arabic uses the approved names.
- The Daily Cash Sales form shows columns (1), (2), (3), (5), (6), (7): the VAT rate column carries no number in the manual and none is added.
- The Customers' Accounts form has a "Time limit" field that the Laundry exercise does not use.
- The Phase 2 assessments use "قائمة المركز المالي" for Balance Sheet; the glossary uses the approved "الميزانية العمومية". Phase 2 wording was not changed (unrelated, already merged); flag for a terminology pass.

## Phase 7 — Data & Report (v0.36.0)

Scope: the `data` section — JSON backup, import with validation, erase, learner report and PDF. Modelled on Marketing Stage 4 (same flows and confirmations); no other module's code or storage was touched.

Files: `recordkeeping-store.js` (adds `FORMAT`, `GROUPS`, `hasData`, `exportJson`, `parseBackup`, `applyBackup`; `reset` now also removes the safety copies), `recordkeeping-datareport.js` (global `SIYBRKData`), small edits in `recordkeeping.js` (data branch, `fmCtx.reset`, overview link and status text), registry, service worker, CSS (`.rk-*`), `tests/recordkeeping-qa-phase7.js` (37 checks).

- Backup: `siyb-iyb-recordkeeping-backup-YYYY-MM-DD.json`, format `siyb-tools.iyb-recordkeeping.backup`, schema 1. It contains only the learner-entered groups (`activities`, `assessments`, `forms`, `books`, `analysis`, `practice`) plus the module header. It never includes other modules' data.
- Import validation (before anything changes): size ≤ 2 MB; valid JSON; right format and module id; schema ≤ current; each group must be a plain object; leaves limited to string (≤ 50,000 chars), finite number, boolean, null, arrays (≤ 2,000) and objects (depth ≤ 9, keys ≤ 120 chars); `__proto__` / `constructor` / `prototype` keys refused. Unknown top-level keys are dropped. Any failure shows a message and changes nothing.
- Import replaces the module's data (restore, not merge). If data exists the learner confirms first, and a safety copy is kept at `<key>.beforeImport`.
- Erase: confirmation plus a typed word (مسح / ERASE). Removes the module key and its `.beforeImport` / `.unreadable` copies. Other modules are untouched. After erase, the next page render writes the small header (`lastSection`) again; no learner group is stored.
- Learner report (HTML on the page, saved with the shared PDF helper `SIYBReportPdf` like Marketing): notice (not a certificate, not ILO-endorsed, not accounting or tax advice), progress per Part (activities answered; assessment self-check against the manual's key), number of entries per record, whether analysis and the two Can You Help? cases were started, the learner's Action Plan, and the source line. **It reports only what the learner entered**: no computed profit, tax or balances, no scoring beyond the manual's own assessment key.
- Decision: restore is atomic and whole-module (no merge) so a backup is always a coherent snapshot. Arabic is preliminary.

## Phase 8 — QA, offline, regression and release readiness (v0.37.0)
See `docs/RECORD-KEEPING-QA-REPORT.md` (results, defects fixed, known limitations, release decisions). Code changes were limited to three QA fixes: a high-contrast focus ring (`.rk-root …:focus-visible`), WAI-ARIA keyboard behaviour for the end-of-manual tabs, and the source line on the Data & Report page. New: `tests/recordkeeping-qa-phase8.js` (41 checks) and `tests/run-all.js`.
