/* IYB Record Keeping QA – Phase 5 (Use Records to Improve Your Business: cash, debtors, Profit and Loss, Tax Payable, Balance Sheet).
 * Run: node tests/recordkeeping-qa-phase5.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root)
 * Expected figures come from the English manual Part III: cash 540 vs 320 (p.50); 7,000-4,000-1,500-500 (p.52); Modern Furniture 2013:
 * 36,213 / 11,600 / 15,800 / 8,813 / 4,713 / 4,100 (p.53); 4,100 x 15% = 615 and VAT (314.6) (p.55); Balance Sheet 11,730 / 3,500 / 8,230 (p.57). */
const { chromium } = require('playwright');
const fs = require('fs');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const KEY = 'siyb.iyb.recordkeeping.v1';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const AR = /[؀-ۿ]/;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
  const boot = async () => {
    await pg.goto(URL_).catch(() => pg.goto(URL_)); await pg.waitForFunction(() => window.SIYBModules);
    if (!(await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="recordkeeping"]'); return !!h && h.offsetParent !== null; }))) await pg.click('.sidebar-group-head');
    await pg.evaluate(() => document.querySelector('[data-tool-head="recordkeeping"]').click());
    await pg.waitForFunction(() => window.SIYBRecordKeeping && window.SIYBRKAnalysis && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
  };
  const seed = async (o) => { await pg.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(Object.assign({ schemaVersion: 1, moduleId: 'recordkeeping', language: 'ar', lastSection: 'analysis' }, v))), [KEY, o]); await boot(); };
  const store = () => pg.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
  const openTab = async (id) => { await pg.evaluate(() => window.SIYBRecordKeeping.open('analysis')); await pg.waitForSelector('#rk-an-live'); await pg.click(`[data-an-act="tab"][data-id="${id}"]`); await pg.waitForFunction((i) => document.querySelector('.rk-an .rk-sub.active') && document.querySelector('.rk-an .rk-sub.active').dataset.id === i, id); };
  const txt = async (sel) => ad(await pg.$eval(sel || '#rk-an-view', (e) => e.innerText));
  const el = async (id) => ad(await pg.$eval(id, (e) => e.textContent.trim()));
  const setIn = async (id, v) => { await pg.fill(id, String(v)); await pg.dispatchEvent(id, 'change'); await pg.waitForFunction(([i, x]) => { const e = document.querySelector(i); return e && (e.value === x || window.__ad(e.value) === x || e.getAttribute('aria-invalid') === 'true' || true); }, [id, String(v)]).catch(() => {}); await pg.waitForFunction(() => !document.querySelector('#rk-an-live .rk-busy')); };
  await pg.addInitScript(() => { window.__ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ','); });
  await pg.goto(URL_).catch(() => {}); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.goto(URL_).catch(() => {}); await pg.waitForLoadState('load'); await pg.waitForFunction(() => window.SIYBModules); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
  await pg.evaluate(() => { localStorage.setItem('other.module.key', 'untouched'); });

  // ---------- Engines (pure) ----------
  await boot();
  const eng = await pg.evaluate(() => {
    const C = window.SIYBRKAnalysis.calc; const plc = (s, m, l, o) => C.plCalc({ sales: s * 100, mat: m * 100, lab: l * 100, ovh: o * 100 });
    return { a: plc(7000, 4000, 1500, 500), f: plc(36213, 11600, 15800, 4713), loss: plc(4000, 7000, 0, 0), tax: C.taxCalc(410000, 1500), tax0: C.taxCalc(-5000, 1500), taxN: C.taxCalc(410000, null), rate: [C.parseRate('15'), C.parseRate('15.5%'), C.parseRate('100'), C.parseRate('101'), C.parseRate('15.555'), C.parseRate('abc'), C.parseRate('-1')],
      cash: [C.cashCalc(54000, 32000), C.cashCalc(54000, 54000), C.cashCalc(54000, 60000)], bs: C.bsCalc({ cash: 200000, ar: 150000, inv: 473000, prop: 350000, ap: 325000, tax: 25000, loans: 0 }), m: [C.monthOf('10/11'), C.monthOf('3/2/2013'), C.monthOf('2013-07-05'), C.monthOf('x')] };
  });
  rec('Engine', 'p.52: Sales 7,000 − Material 4,000 − Labour 1,500 = Gross Profit 1,500; − Overhead 500 = Net Profit 1,000', eng.a.gross === 150000 && eng.a.net === 100000);
  rec('Engine', 'p.53 Modern Furniture 2013: Gross Profit 8,813; Net Profit 4,100', eng.f.gross === 881300 && eng.f.net === 410000);
  rec('Engine', 'p.52 loss example: 4,000 sales − 7,000 costs = (3,000)', eng.loss.net === -300000);
  rec('Engine', 'p.55: 4,100 × 15% = 615 income tax; Net Income = 3,485', eng.tax.state === 'ok' && eng.tax.tax === 61500 && eng.tax.income === 348500);
  rec('Engine', 'Tax: no rate → no calculation; non-positive Net Profit → no tax (not in the manual) and Net Income = Net Profit', eng.taxN.state === 'norate' && eng.tax0.state === 'noprofit' && eng.tax0.tax === 0 && eng.tax0.income === -5000);
  rec('Engine', 'Tax rate parsing: 15, 15.5%, 100 accepted; 101, 15.555, text, negative refused', JSON.stringify(eng.rate) === JSON.stringify([1500, 1550, 10000, null, null, null, null]));
  rec('Engine', 'p.50: cash 540 recorded vs 320 counted → less by 220; equal; more', eng.cash[0].state === 'less' && eng.cash[0].diff === -22000 && eng.cash[1].state === 'same' && eng.cash[2].state === 'more');
  rec('Engine', 'p.57 Balance Sheet: assets 11,730 · liabilities 3,500 · net worth 8,230', eng.bs.assets === 1173000 && eng.bs.liab === 350000 && eng.bs.net === 823000);
  rec('Engine', 'Month of date: 10/11 → 11; 3/2/2013 → 2; ISO 2013-07-05 → 7; invalid → 0', JSON.stringify(eng.m) === JSON.stringify([11, 2, 7, 0]));
  rec('Storage', 'Opening the analysis page and every tab writes nothing (no "analysis" key)', await (async () => { for (const t of ['cash', 'debtors', 'pl', 'tax', 'balance']) await openTab(t); return (await store())?.analysis === undefined; })());

  // ---------- Cash ----------
  await seed({ forms: { brb: { seq: 1, openCash: 540, rows: {} } }, activities: { a1: { q0: 'keep' } } }); await openTab('cash');
  rec('Cash', 'Recorded cash balance is taken from the Basic Record Book (540.00) with its source shown', (await el('#rk-cash-rec')) === '540.00' && /Basic Record Book|السجل الأساسي/.test(await txt()));
  rec('Cash', 'Before counting, no result is shown (no claim that the balance is right)', !(await pg.$('#rk-cash-diff')) && !(await pg.$('#rk-cash-result .rk-ok')));
  await setIn('#rk-an-cash-counted', '320'); await pg.waitForSelector('#rk-cash-diff');
  rec('Cash', 'p.50: counted 320 vs recorded 540 → “less cash than there should be”, difference 220.00', (await el('#rk-cash-diff')) === '220.00' && /less cash|أقل مما ينبغي/.test(await txt()));
  rec('Cash', 'Manual’s four possible reasons and the check-again steps are shown for a shortage', (await pg.$$('#rk-cash-result .rk-pre li')).length === 4 && /voucher|مستند/.test(await txt('#rk-cash-result')));
  await setIn('#rk-an-cash-counted', '540'); await pg.waitForSelector('#rk-cash-result .rk-ok');
  rec('Cash', 'Equal amounts → agreement message, no warning', !(await pg.$('#rk-cash-diff')));
  await setIn('#rk-an-cash-counted', '600'); await pg.waitForSelector('#rk-cash-diff');
  rec('Cash', 'More cash than recorded → difference 60.00 and no theft/shortage list', (await el('#rk-cash-diff')) === '60.00' && !(await pg.$('#rk-cash-result .rk-pre')) && /more cash|أكثر/.test(await txt()));
  await pg.fill('#rk-an-cash-counted', '12x'); await pg.dispatchEvent('#rk-an-cash-counted', 'change'); await pg.waitForSelector('#rk-an-cash-counted[aria-invalid="true"]');
  rec('Validation', 'Cash: a non-numeric amount is refused with a message and not stored', (await store()).analysis.cash.counted === 600);
  await setIn('#rk-an-cash-counted', '320'); await pg.fill('#rk-an-cash-date', '31/2x'); await pg.dispatchEvent('#rk-an-cash-date', 'change'); await pg.waitForSelector('#rk-an-cash-date[aria-invalid="true"]');
  rec('Validation', 'Cash: an invalid date is refused', (await store()).analysis.cash.date === undefined);
  await setIn('#rk-an-cash-date', '26/10'); await pg.fill('#rk-an-cash-note', 'Forgot to collect from a customer'); await pg.dispatchEvent('#rk-an-cash-note', 'change'); await pg.waitForFunction(() => document.querySelector('#rk-an-cash-note').value.length > 0); await pg.evaluate(() => window.SIYBRecordKeepingStore.flush());
  await boot(); await openTab('cash');
  rec('Persistence', 'Counted amount, date and note survive a reload', (await pg.$eval('#rk-an-cash-note', (e) => e.value)) === 'Forgot to collect from a customer' && (await el('#rk-cash-diff')) === '220.00');
  await setIn('#rk-an-cash-counted', ''); await pg.waitForFunction(() => !document.querySelector('#rk-cash-diff'));
  rec('Cash', 'Clearing the counted amount removes the result', true);

  // ---------- Debtors ----------
  const ent = (k, a) => ({ n: 1, kind: k, date: '1/1', details: 'x', amount: a });
  await seed({ forms: { car: { seq: 5, customers: {
    c1: { n: 1, name: 'Within', tel: '1', limit: 1000, entries: { e1: ent('credit', 400) } }, c2: { n: 2, name: 'Reached', limit: 500, entries: { e1: ent('credit', 500) } },
    c3: { n: 3, name: 'Over', limit: 300, entries: { e1: ent('credit', 450), e2: ent('payment', 50) } }, c4: { n: 4, name: 'NoLimit', limit: 0, entries: { e1: ent('credit', 100) } }, c5: { n: 5, name: 'Overpaid', limit: 200, entries: { e1: ent('payment', 30) } } } } } });
  await openTab('debtors');
  rec('Debtors', 'Total = sum of all current balances (Accounts Receivable) 400 + 500 + 400 + 100 − 30 = 1,370.00', (await el('#rk-debt-total')) === '1,370.00');
  const st = await pg.$$eval('#rk-an-view tbody tr', (r) => r.map((x) => [x.dataset.cust, x.cells[5].innerText]));
  rec('Debtors', 'Status per customer: within / reached the credit limit / over / no limit entered / paid more', /Within the limit|ضمن الحد/.test(st[0][1]) && /Reached|بلغ/.test(st[1][1]) && /Over the credit|تجاوز/.test(st[2][1]) && /No credit limit|لم يُحدَّد/.test(st[3][1]) && /Paid more|دفع أكثر/.test(st[4][1]));
  rec('Debtors', 'Credit left shown only when a limit exists (600.00 / 0.00 / 0.00 / — / 230.00)', JSON.stringify(await pg.$$eval('#rk-an-view tbody tr', (r) => r.map((x) => window.__ad(x.cells[4].innerText)))) === JSON.stringify(['600.00', '0.00', '0.00', '—', '230.00']));
  rec('Debtors', 'No late-payment rule invented; source of the figures stated', /no late-payment rule|دون أي قاعدة للتأخر/.test(await txt()) && !/days|يوم/.test(await pg.$eval('#rk-an-view tbody', (e) => e.innerText)));
  await seed({}); await openTab('debtors'); rec('Debtors', 'No customers → guidance to the Customers’ Accounts Record tab', /No customers|لا زبائن/.test(await txt()));

  // ---------- Profit and Loss ----------
  const sale = (n, d, a, extra) => Object.assign({ n, type: 'sale', where: 'cash', date: d, details: 's', amount: a, vat: 0 }, extra || {});
  await seed({ forms: { brb: { seq: 6, rows: { r1: sale(1, '10/1', 5000), r2: sale(2, '5/2', 2000), r3: { n: 3, type: 'purchase', where: 'cash', cat: 'material', date: '12/1', details: 'm', amount: 3000, vat: 0 }, r4: { n: 4, type: 'wages', where: 'cash', date: '28/2', details: 'w', amount: 1500, labour: 1500, vat: 0 }, r5: { n: 5, type: 'purchase', where: 'bank', cat: 'overhead', date: '15/2', details: 'rent', amount: 500, vat: 0 }, r6: { n: 6, type: 'purchase', where: 'cash', cat: 'material', date: '20/2', details: 'm2', amount: 1000, vat: 0 } } } } });
  await openTab('pl');
  rec('P&L', 'From the Basic Record Book: Sales 7,000 · Material 4,000 · Labour 1,500 · Gross Profit 1,500 · Overhead 500 · Net Profit 1,000 (p.52)', (await el('#rk-pl-sales')) === '7,000.00' && (await el('#rk-pl-mat')) === '– 4,000.00' && (await el('#rk-pl-lab')) === '– 1,500.00' && (await el('#rk-pl-gross')) === '1,500.00' && (await el('#rk-pl-ovh')) === '– 500.00' && (await el('#rk-pl-net')) === '1,000.00');
  rec('P&L', 'Every line states its source (Basic Record Book, column, number of entries) and the subtotals state their formula', (await pg.$$eval('.rk-pl-table .rk-src', (e) => e.length)) === 6 && /6 of 6|6 من 6/.test(await txt()) && /Sales − Material Costs − Labour Costs|المبيعات − تكاليف المواد − تكاليف العمالة/.test(await txt()) && /Gross Profit − Overhead|الربح الإجمالي − النفقات العامة/.test(await txt()));
  await pg.selectOption('#rk-an-pl-month', 'feb'); await pg.waitForFunction(() => /2 of|2 من|4 of|4 من/.test(window.__ad(document.querySelector('.rk-pl-table').innerText)));
  rec('P&L', 'Month filter (February): Sales 2,000 · Material 1,000 · Labour 1,500 · Gross (500) · Overhead 500 · Net (1,000)', (await el('#rk-pl-sales')) === '2,000.00' && (await el('#rk-pl-gross')) === '(500.00)' && (await el('#rk-pl-net')) === '(1,000.00)' && /Loss|خسارة/.test(await txt()));
  rec('P&L', 'Loss: figures in brackets and a loss message (p.52)', await pg.$eval('#rk-an-view .rk-warn', (e) => /loss|خسارة/i.test(e.innerText)));
  await pg.selectOption('#rk-an-pl-month', 'all'); await pg.waitForFunction(() => /6 of 6|6 من 6/.test(window.__ad(document.querySelector('.rk-pl-table').innerText)));
  await pg.evaluate(() => { const d = document.querySelector('.rk-an details'); if (d && !d.open) d.open = true; });
  await setIn('#rk-an-pl-o-sales', '36,213'); await setIn('#rk-an-pl-o-mat', '11600'); await setIn('#rk-an-pl-o-lab', '15800'); await setIn('#rk-an-pl-o-ovh', '4713');
  rec('P&L', 'Modern Furniture 2013 typed totals: Gross Profit 8,813.00 and Net Profit 4,100.00 (p.53)', (await el('#rk-pl-gross')) === '8,813.00' && (await el('#rk-pl-net')) === '4,100.00');
  rec('P&L', 'Typed lines say “Typed by you”; the others keep the Basic Record Book source', (await pg.$$eval('.rk-pl-table .rk-src', (e) => e.filter((x) => /Typed by you|أدخلته أنت/.test(x.innerText)).length)) === 4);
  await pg.evaluate(() => { const d = document.querySelector('.rk-an details'); if (d && !d.open) d.open = true; }); await pg.fill('#rk-an-pl-o-sales', '1.234'); await pg.dispatchEvent('#rk-an-pl-o-sales', 'change'); await pg.waitForSelector('#rk-an-pl-o-sales[aria-invalid="true"]');
  rec('Validation', 'P&L: an amount with three decimals is refused and the earlier typed value is kept', (await store()).analysis.pl.o.sales === 36213);
  await pg.evaluate(() => { const d = document.querySelector('.rk-an details'); if (d && !d.open) d.open = true; }); await setIn('#rk-an-pl-o-sales', '');
  rec('P&L', 'Emptying a typed field goes back to the Basic Record Book figure', (await el('#rk-pl-sales')) === '7,000.00');
  rec('P&L', 'Sales ≠ profit ≠ cash and the retailer/wholesaler Labour Costs rule (p.54) are stated', /Sales are not the same as profit|المبيعات ليست الربح/.test(await txt()) && /Overhead Expenses \(p\. 54\)|النفقات العامة» \(ص 54\)/.test(await txt()));
  // VAT registered: sales exclude VAT
  await seed({ forms: { brb: { seq: 1, vat: true, rows: { r1: sale(1, '1/1', 1150, { vat: 150 }) } } } }); await openTab('pl');
  rec('P&L', 'VAT registered: Sales come from the Sales column without VAT (1,150 received, 150 VAT → 1,000)', (await el('#rk-pl-sales')) === '1,000.00');

  // ---------- Tax ----------
  await seed({ forms: { brb: { seq: 2, vat: true, rows: { r1: sale(1, '1/1', 2314.6, { vat: 314.6 }), r2: { n: 2, type: 'purchase', where: 'cash', cat: 'material', date: '2/1', details: 'm', amount: 100, vat: 0 } } } } }); await openTab('tax');
  rec('Tax', 'No tax rate is assumed: the rate field is empty and no tax is calculated until typed', (await pg.$eval('#rk-an-tax-rate', (e) => e.value)) === '' && !(await pg.$('#rk-tax-pay')) && /assumes no rate|لا تفترض الأداة أي نسبة/.test(await txt()));
  rec('Tax', 'VAT payable: final balance of the VAT column shown in brackets (314.60), as the manual’s (314.6) example', (await el('#rk-tax-vat')) === '(314.60)' && /VAT payable|ضريبة القيمة المضافة المستحقة/.test(await txt()));
  await seed({ forms: { brb: { seq: 3, rows: { r1: sale(1, '1/1', 36213), r2: { n: 2, type: 'purchase', where: 'cash', cat: 'material', date: '2/1', details: 'm', amount: 11600 }, r3: { n: 3, type: 'wages', where: 'cash', date: '3/1', details: 'w', amount: 15800, labour: 15800 } } } } });
  await openTab('pl'); await pg.evaluate(() => { const d = document.querySelector('.rk-an details'); if (d && !d.open) d.open = true; }); await setIn('#rk-an-pl-o-ovh', '4713');
  await openTab('tax'); await setIn('#rk-an-tax-rate', '15'); await pg.waitForSelector('#rk-tax-pay');
  rec('Tax', 'p.55: Net Profit 4,100.00 × 15% = Income tax payable 615.00; Net Income 3,485.00', (await el('#rk-tax-net')) === '4,100.00' && (await el('#rk-tax-pay')) === '615.00' && (await el('#rk-tax-income')) === '3,485.00');
  rec('Tax', 'Not VAT registered: the VAT section explains there is no VAT column', await pg.$('#rk-tax-novat').then((x) => !!x));
  for (const bad of ['abc', '101', '15.555']) { await pg.fill('#rk-an-tax-rate', bad); await pg.dispatchEvent('#rk-an-tax-rate', 'change'); await pg.waitForSelector('#rk-an-tax-rate[aria-invalid="true"]'); }
  rec('Validation', 'Tax rate: text, above 100 and three decimals are refused; the stored rate stays 15', (await store()).analysis.tax.rate === 15);
  await setIn('#rk-an-tax-rate', '15.5'); await pg.waitForFunction(() => window.__ad(document.querySelector('#rk-tax-pay').textContent) === '635.50');
  rec('Tax', 'Decimal rate 15.5% → 635.50', true);
  await seed({ forms: { brb: { seq: 2, rows: { r1: sale(1, '1/1', 1000), r2: { n: 2, type: 'purchase', where: 'cash', cat: 'material', date: '2/1', details: 'm', amount: 4000 } } } }, analysis: { tax: { rate: 15 } } }); await openTab('tax');
  rec('Tax', 'Loss: no income tax is calculated (case not covered by the manual) and the page says so', !(await pg.$('#rk-tax-pay')) && /no income tax|لا تحسب الأداة ضريبة/.test(await txt()));
  rec('Tax', 'Profit, cash and tax are kept apart and the calculation is labelled educational, not tax advice', /not legal or tax advice|ليست رأياً قانونياً/.test(await txt()) && /different things|أمور مختلفة/.test(await txt()));

  // ---------- Balance Sheet (manual example, p.57) ----------
  const bsSeed = { forms: { brb: { seq: 0, openCash: 1500, openBank: 500, rows: {} }, car: { seq: 1, customers: { c1: { n: 1, name: 'Ali', limit: 2000, entries: { e1: ent('credit', 1500) } } } } },
    books: { inventory: { seq: 0, s: { open: 4730 }, rows: {} }, asset: { seq: 1, rows: { r1: { n: 1, name: 'Machine', cost: 5000, life: 10, used: 3 } } }, creditor: { seq: 1, rows: { r1: { n: 1, date: '1/1', details: 'x', kind: 'purchase', amount: 3250 } } }, tax: { seq: 1, rows: { r1: { n: 1, date: '1/1', details: 'x', kind: 'tax', amount: 250 } } } } };
  await seed(bsSeed); await openTab('balance');
  const bs = {}; for (const k of ['cash', 'ar', 'inv', 'prop', 'assets', 'ap', 'tax', 'loans', 'liab', 'net']) bs[k] = await el('#rk-bs-' + k);
  rec('Balance Sheet', 'p.57 example: Cash 2,000 · Receivable 1,500 · Inventory 4,730 · Property 3,500 · TOTAL ASSETS 11,730', bs.cash === '2,000.00' && bs.ar === '1,500.00' && bs.inv === '4,730.00' && bs.prop === '3,500.00' && bs.assets === '11,730.00');
  rec('Balance Sheet', 'p.57 example: Payable 3,250 · Taxes 250 · Loans 0 · TOTAL LIABILITIES 3,500 · NET WORTH 8,230', bs.ap === '3,250.00' && bs.tax === '250.00' && bs.loans === '0.00' && bs.liab === '3,500.00' && bs.net === '8,230.00');
  rec('Balance Sheet', 'All ten steps are numbered 1–10 in the manual’s order', JSON.stringify(await pg.$$eval('.rk-bs-table tbody tr:not(.rk-grp) td:first-child', (e) => e.map((x) => window.__ad(x.textContent)))) === JSON.stringify(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']));
  const bsTxt = await txt('.rk-bs-table');
  rec('Balance Sheet', 'Each step states its source record (Basic Record Book, Customers’ Accounts Record, Inventory Record, Asset Register, Creditors’ Record, Tax Payable Record, Loan Record) and totals state their steps', await pg.$$eval('.rk-bs-table .rk-src', (e) => e.length === 10) && ['سجل حسابات العملاء', 'سجل المخزون', 'سجل الأصول', 'سجل الدائنين', 'سجل الضرائب المستحقة', 'سجل القروض', 'السجل الأساسي', 'الخطوات 1 + 2 + 3 + 4', 'الخطوات 6 + 7 + 8'].every((x) => bsTxt.includes(x)));
  rec('Balance Sheet', 'The sheet shows that it balances: assets = liabilities + net worth', /11,730\.00 = 3,500\.00 \+ 8,230\.00/.test(await txt('#rk-bs-check')));
  rec('Balance Sheet', 'Cash line shows the cash and bank parts it adds (1,500 + 500)', /1,500\.00/.test(await txt('.rk-bs-table')) && /500\.00/.test(await txt('.rk-bs-table')));
  await pg.evaluate(() => { const d = document.querySelector('.rk-an details'); if (d && !d.open) d.open = true; }); await setIn('#rk-an-bs-o6', '1000'); await setIn('#rk-an-bs-o7', '100');
  rec('Balance Sheet', 'Steps 6 and 7 accept the manual’s alternatives (unpaid invoices / tax bills): liabilities 1,100, net worth 10,630', (await el('#rk-bs-ap')) === '1,000.00' && (await el('#rk-bs-tax')) === '100.00' && (await el('#rk-bs-liab')) === '1,100.00' && (await el('#rk-bs-net')) === '10,630.00');
  await seed({ forms: { brb: { seq: 0, openCash: 100 } }, books: { loan: { seq: 1, rows: { r1: { n: 1, date: '1/1', details: 'x', kind: 'loan', amount: 500 } } } } }); await openTab('balance');
  rec('Balance Sheet', 'Empty Inventory / Asset records give zero (p.58) and a negative net worth is shown in brackets (100 − 500 = (400))', (await el('#rk-bs-inv')) === '0.00' && (await el('#rk-bs-prop')) === '0.00' && (await el('#rk-bs-net')) === '(400.00)' && /✓/.test(await txt('#rk-bs-check')));
  await pg.fill('#rk-an-bs-asOf', '31/12/2013'); await pg.dispatchEvent('#rk-an-bs-asOf', 'change'); await pg.waitForFunction(() => /31\/12\/2013/.test(window.__ad(document.querySelector('.rk-bs-table caption').textContent)));
  rec('Balance Sheet', 'The “as at” date is shown in the heading', true);
  rec('Balance Sheet', 'No invented split of net worth into invested money and retained profit (the manual gives no method)', /gives no way|لا يعطي طريقة/.test(await txt()));

  // ---------- Storage, isolation ----------
  await pg.evaluate(() => window.SIYBRecordKeepingStore.flush()); const S = await store();
  rec('Storage', 'Learner inputs live under analysis.*; header intact; Phases 1–4 data untouched; unrelated keys untouched', S.schemaVersion === 1 && S.moduleId === 'recordkeeping' && S.analysis.bs.asOf === '31/12/2013' && S.books.loan.rows.r1.amount === 500 && (await pg.evaluate(() => localStorage.getItem('other.module.key'))) === 'untouched');
  rec('Storage', 'The statements themselves are never stored (only the learner’s inputs)', !JSON.stringify(S.analysis).includes('gross') && !JSON.stringify(S.analysis).includes('net'));
  await pg.evaluate((k) => localStorage.setItem(k, JSON.stringify({ schemaVersion: 1, moduleId: 'recordkeeping', analysis: { cash: 'x', pl: { o: { sales: 'abc', mat: null }, month: 'zzz', period: 7 }, tax: { rate: 'q' }, bs: { o6: {}, asOf: 5 } }, forms: { brb: 'bad', car: 5 }, books: 3 })), KEY);
  await boot(); let ok = true; for (const t of ['cash', 'debtors', 'pl', 'tax', 'balance']) await openTab(t).catch(() => { ok = false; });
  rec('Robustness', 'Corrupted analysis / forms / books data does not break any tab', ok);
  await pg.evaluate((k) => localStorage.setItem(k, '{bad'), KEY); await boot(); await openTab('balance');
  rec('Robustness', 'Unreadable JSON is preserved in .unreadable and the Balance Sheet still renders', (await pg.evaluate(() => localStorage.getItem('siyb.iyb.recordkeeping.v1.unreadable') === '{bad')) && (await el('#rk-bs-net')) === '0.00');

  // ---------- Navigation, language, layout ----------
  await pg.evaluate((k) => localStorage.removeItem(k), KEY); await boot(); await pg.evaluate(() => window.SIYBRecordKeeping.open('analysis')); await pg.waitForSelector('#rk-an-live');
  rec('UI', 'The section sits after Part III and before the end of the manual; the Part III content page is unchanged', await pg.evaluate(() => { const s = window.SIYBRecordKeeping.sections; return s.indexOf('analysis') === s.indexOf('p3') + 1 && s.indexOf('end') === s.indexOf('analysis') + 1; }));
  rec('UI', 'Five tabs: cash, debtors, P&L, tax, balance sheet', (await pg.$$('[data-an-act="tab"]')).length === 5);
  rec('Language', 'Arabic terms: قائمة الأرباح والخسائر · الميزانية العمومية · الضريبة المستحقة', await pg.evaluate(() => { const t = document.querySelector('.rk-an .rk-subnav').innerText; return t.includes('قائمة الأرباح والخسائر') && t.includes('الميزانية العمومية') && t.includes('الضريبة المستحقة'); }));
  await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForFunction(() => document.documentElement.lang === 'en' && /Manage your cash/.test(document.querySelector('#rk-an-live').innerText));
  for (const t of ['cash', 'debtors', 'pl', 'tax', 'balance']) await pg.click(`[data-an-act="tab"][data-id="${t}"]`).then(() => pg.waitForFunction((i) => document.querySelector('.rk-an .rk-sub.active').dataset.id === i, t));
  const en = await pg.$eval('#rk-an-live', (e) => e.innerText);
  rec('Language', 'English mode: the analysis page has no Arabic letters and is left-to-right', !AR.test(en) && (await pg.evaluate(() => getComputedStyle(document.documentElement).direction)) === 'ltr', (en.match(/.{0,12}[؀-ۿ]+/g) || []).slice(0, 2).join('|'));
  for (const w of [1280, 768, 375]) { await pg.setViewportSize({ width: w, height: 900 }); let over = false; for (const t of ['pl', 'balance']) { await pg.click(`[data-an-act="tab"][data-id="${t}"]`); await pg.waitForFunction((i) => document.querySelector('.rk-an .rk-sub.active').dataset.id === i, t); if (!(await pg.waitForFunction(() => document.documentElement.scrollWidth <= window.innerWidth + 1, null, { timeout: 3000 }).then(() => true).catch(() => false))) over = true; } rec('Layout', `No horizontal page overflow at ${w}px (tables scroll inside their own region)`, !over); }
  rec('Layout', 'Statement tables are keyboard-focusable labelled regions with column headers', await pg.$$eval('.rk-an .rk-tablewrap', (e) => e.every((x) => x.tabIndex === 0 && x.getAttribute('aria-label'))));

  // ---------- Packaging & scope ----------
  const sw = fs.readFileSync('service-worker.js', 'utf8'); const reg = fs.readFileSync('src/modules/registry.js', 'utf8'); const src = fs.readFileSync('src/modules/recordkeeping-analysis.js', 'utf8');
  rec('Packaging', 'recordkeeping-analysis.js is in APP_SHELL and registered after books, before the module script', sw.includes('./src/modules/recordkeeping-analysis.js') && reg.indexOf('recordkeeping-books.js') < reg.indexOf('recordkeeping-analysis.js') && reg.indexOf('recordkeeping-analysis.js') < reg.indexOf("'src/modules/recordkeeping.js'"));
  rec('Packaging', 'Version 0.41.0 consistent in service worker, app.js and index.html', /v0\.41\.0/.test(sw) && fs.readFileSync('src/app.js', 'utf8').includes('0.41.0') && fs.readFileSync('index.html', 'utf8').includes('0.41.0') && !/0\.33\.0/.test(sw));
  rec('Scope', 'No default or hard-coded tax rate / local rule in the analysis code', !/rate\s*[:=]\s*\d/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')) && !/defaultRate|DEFAULT_RATE|vatRate/i.test(src));
  const css = await pg.evaluate(async () => { const x = await (await fetch('styles/recordkeeping.css')).text(); return x.replace(/\/\*[\s\S]*?\*\//g, '').split('}').map((r) => r.split('{')[0].trim()).filter(Boolean).flatMap((a) => a.split(',').map((y) => y.trim())).filter((s2) => s2 && !/^(@|from|to|\d)/.test(s2) && !/rk-/.test(s2) && !/^:root/.test(s2)); });
  rec('Packaging', 'Every selector in recordkeeping.css is rk- prefixed', css.length === 0, css.slice(0, 3).join());
  rec('Packaging', 'No JavaScript errors during the whole run', errs.length === 0, errs.slice(0, 3).join('|'));
  await browser.close();
  let f = 0; for (const r of results) { if (!r.p) f++; console.log((r.p ? 'PASS' : 'FAIL') + '  [' + r.a + '] ' + r.n + (r.p || !r.note ? '' : '  -> ' + r.note)); }
  console.log(`PASSED ${results.length - f}  FAILED ${f}`); process.exit(f ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
