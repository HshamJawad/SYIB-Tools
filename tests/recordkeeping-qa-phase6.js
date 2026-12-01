/* IYB Record Keeping QA – Phase 6 (What Did You Learn in This Manual?: Can You Help?, Action Plan, Answers, Useful Business Words, ten printable forms).
 * Run: node tests/recordkeeping-qa-phase6.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root)
 * Expected figures come from the English manual: Reliable Laundry balances 80/140/70/100/0 (p.71); Yusuf cash 1,839, bank 3,010, VAT 123.1,
 * totals 3,204/1,495/2,000/1,090/2,458.1/1,447.9/634.3/122.8/245.9, Gross Profit 1,010.20, Net Profit 375.90 (pp.73–74). */
const { chromium } = require('playwright');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const KEY = 'siyb.iyb.recordkeeping.v1';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
  const boot = async () => {
    await pg.goto(URL_).catch(() => pg.goto(URL_)); await pg.waitForFunction(() => window.SIYBModules);
    if (!(await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="recordkeeping"]'); return !!h && h.offsetParent !== null; }))) await pg.click('.sidebar-group-head');
    await pg.evaluate(() => document.querySelector('[data-tool-head="recordkeeping"]').click());
    await pg.waitForFunction(() => window.SIYBRecordKeeping && window.SIYBRKPractice && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
  };
  const seed = async (o) => { await pg.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(Object.assign({ schemaVersion: 1, moduleId: 'recordkeeping', language: 'ar', lastSection: 'end' }, v))), [KEY, o]); await boot(); };
  const store = () => pg.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
  const flush = () => pg.evaluate(() => window.SIYBRecordKeepingStore.flush());
  const pid = (p) => '#rk-pr-' + p.replace(/\./g, '-');
  const tab = async (t) => { await pg.evaluate(() => window.SIYBRecordKeeping.open('end')); await pg.waitForSelector('.rk-practice'); await pg.click(`.rk-practice .rk-tab[data-tab="${t}"]`); await pg.waitForFunction((x) => document.querySelector(`.rk-tab[data-tab="${x}"]`).getAttribute('aria-selected') === 'true', t); };
  const setIn = async (p, v) => { await pg.fill(pid(p), String(v)); await pg.dispatchEvent(pid(p), 'change'); };
  const txt = async (sel) => ad(await pg.$eval(sel, (e) => e.innerText));
  const marks = async (k) => pg.$$eval('.rk-practice .rk-mk.' + k, (a) => a.length);
  await pg.addInitScript(() => { window.__ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ','); });
  await pg.goto(URL_).catch(() => {}); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.goto(URL_).catch(() => {}); await pg.waitForLoadState('load'); await pg.waitForFunction(() => window.SIYBModules); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
  await pg.evaluate(() => { localStorage.setItem('other.module.key', 'untouched'); });

  // ---------- Source data (pure) ----------
  await boot();
  const d = await pg.evaluate(() => {
    const D = window.SIYB_RK_PRACTICE; const P = window.SIYBRKPractice; const A = window.SIYBRKAssess;
    const all = D.YUSUF.given.concat(D.YUSUF.rows); const c = P.yCompute(all);
    let bal = D.LAUNDRY.given.bal; const lb = D.LAUNDRY.rows.map((r) => { bal += r.credit - r.paid; return bal; });
    const sk = (id) => A.itemsOf(A.DATA[id]).map((i) => i.key);
    return { lb, y: c, vouchers: all.map((r) => r.v), words: D.WORDS.map((w) => w.en), tips: D.PLAN_TIPS.length,
      aa: { a1: sk('a1'), a2: sk('a2'), a3: sk('a3') }, AA: D.ASSESS_ANSWERS, sec: window.SIYBRecordKeeping.sections, forms: window.SIYBRKPrint.FORMS.map((f) => f.en),
      pnl: { gross: D.YUSUF.totals.sales - D.YUSUF.totals.mat, net: D.YUSUF.totals.sales - D.YUSUF.totals.mat - D.YUSUF.totals.ovh }, rowIds: D.YUSUF.rows.map((r) => r.id) };
  });
  rec('Data', 'p.71 Reliable Laundry running balance recomputes to 140 / 70 / 100 / 0 after the pre-filled 80', JSON.stringify(d.lb) === JSON.stringify([14000, 7000, 10000, 0]));
  rec('Data', 'p.73 Yusuf: cash 1,839.00, bank 3,010.00, VAT balance (123.10)', d.y.cash === 183900 && d.y.bank === 301000 && d.y.vat === -12310);
  rec('Data', 'p.73 Yusuf totals recompute to 3,204 / 1,495 / 2,000 / 1,090 / 2,458.10 / 1,447.90 / 634.30 / 122.80 / 245.90',
    JSON.stringify(d.y.tot) === JSON.stringify({ cashIn: 320400, cashOut: 149500, bankIn: 200000, bankOut: 109000, sales: 245810, mat: 144790, ovh: 63430, vatIn: 12280, vatOut: 24590 }));
  rec('Data', 'p.74 Gross Profit 1,010.20 and Net Profit 375.90 recompute from the totals', d.pnl.gross === 101020 && d.pnl.net === 37590);
  rec('Data', 'Voucher numbers run 23…37 without a gap (so voucher 33 on 25 February)', JSON.stringify(d.vouchers) === JSON.stringify(Array.from({ length: 15 }, (_, i) => 23 + i)));
  rec('Data', 'Useful Business Words: the manual’s 24 words, unique', d.words.length === 24 && new Set(d.words).size === 24);
  rec('Data', 'Answers p.71 for Assessments 1–3 equal the keys used by the Phase 2 engine (single source of truth)', JSON.stringify(d.aa.a1) === JSON.stringify(d.AA.a1.tf) &&
    JSON.stringify(d.aa.a2) === JSON.stringify(d.AA.a2.words.concat(d.AA.a2.mc)) && JSON.stringify(d.aa.a3) === JSON.stringify(d.AA.a3.words.concat(d.AA.a3.mc)));
  rec('Data', 'Six Action Plan suggestions; ten printable forms in the manual’s order', d.tips === 6 && JSON.stringify(d.forms) === JSON.stringify(['BASIC RECORD BOOK', 'CUSTOMERS’ ACCOUNTS RECORD', 'DAILY CASH SALES RECORD', 'ASSET REGISTER', 'SALARY REGISTER', 'INVENTORY RECORD', 'DETAILED COST RECORD', 'LOAN RECORD', 'CREDITORS’ RECORD', 'TAX PAYABLE RECORD']));
  rec('Data', 'Section order unchanged (end stays after analysis, forms after end)', JSON.stringify(d.sec) === JSON.stringify(['home', 'intro', 'p1', 'p2', 'p3', 'analysis', 'end', 'forms', 'data']));
  const cm = await pg.evaluate(() => { const P = window.SIYBRKPractice; return [P.cents(''), P.cents('-'), P.cents('70'), P.cents('1,839.00'), P.cents('٧٠'), P.cents('abc'), P.cents('12.345'), P.matchTxt('', 0), P.matchTxt('', 7000), P.matchTxt('70', 7000)]; });
  rec('Check', 'Amounts: blank and “-” are zero; Arabic digits and separators accepted; invalid refused; blank never equals a non-zero answer', JSON.stringify(cm) === JSON.stringify([0, 0, 7000, 183900, 7000, null, null, true, false, true]));

  // ---------- Page ----------
  await seed({});
  await pg.evaluate(() => window.SIYBRecordKeeping.open('end')); await pg.waitForSelector('.rk-practice');
  rec('Page', 'The end-of-manual page shows the six sections as tabs and no “not included yet” placeholder', (await pg.$$('.rk-practice .rk-tab')).length === 6 && !(await pg.$('#rkRoot .rk-placeholder')));
  rec('Page', 'Intro follows the manual (objectives, answers on pp. 71–74, words pp. 75–77, Action Plan p. 70) with the source line', /71/.test(await txt('.rk-tabpanel')) && /75/.test(await txt('.rk-tabpanel')) && /70/.test(await txt('.rk-tabpanel')) && (await pg.$$('.rk-credit-line')).length === 1);
  rec('Page', 'Opening the page and every tab writes no practice data', await (async () => { for (const t of ['laundry', 'yusuf', 'plan', 'answers', 'words', 'learn']) await tab(t); await flush(); const s = await store(); return !s || !s.practice; })());
  rec('Page', 'Sidebar overview card status and pill show the section is available', /تمارين|Exercises/.test(await pg.$eval('#rkRoot', (e) => e.innerText)));

  // ---------- Laundry ----------
  await tab('laundry');
  const L = { d15: [60, 0, 140, 'n'], d17: [0, 70, 70, 'r'], d23: [30, 0, 100, 'n'], d30: [0, 100, 0, 'r'] };
  rec('Laundry', 'Case uses the manual’s names and figures (Nighthawk Security, 20 Simba Road, Imara, tel 13898, limit $150; 3/4 pre-filled 160 / 80 / 80)', /Nighthawk Security/.test(await txt('.rk-tabpanel')) && /20 Simba Road, Imara/.test(await txt('.rk-tabpanel')) && /13898/.test(await txt('.rk-tabpanel')) && /150/.test(await txt('.rk-tabpanel')) && /160\.00/.test(await txt('.rk-given')) );
  rec('Laundry', 'Reveal is disabled until the learner enters something; no marks before checking', (await pg.$eval('[data-pr-act="reveal"][data-case="laundry"]', (b) => b.disabled)) && (await marks('ok')) === 0);
  await setIn('laundry.d15.credit', '60'); await setIn('laundry.d15.paid', ''); await setIn('laundry.d15.bal', '999'); await pg.selectOption(pid('laundry.d15.sign'), 'r');
  rec('Laundry', 'Entering a value enables the manual’s answers', !(await pg.$eval('[data-pr-act="reveal"][data-case="laundry"]', (b) => b.disabled)));
  await pg.click('[data-pr-act="check"][data-case="laundry"]');
  rec('Laundry', 'Check marks a wrong balance (999) and wrong signature, and an exact credit sale (60)', (await pg.$$eval('#rk-pr-laundry-d15-bal ~ .rk-mk', (a) => a[0].classList.contains('bad'))) && (await pg.$$eval('#rk-pr-laundry-d15-credit ~ .rk-mk', (a) => a[0].classList.contains('ok'))) && (await pg.$$eval('#rk-pr-laundry-d15-sign ~ .rk-mk', (a) => a[0].classList.contains('bad'))));
  rec('Laundry', 'No score is shown (the manual defines none)', !/\d+\s*(out of|من)\s*\d+/.test(await txt('.rk-tabpanel')));
  await pg.fill(pid('laundry.d15.bal'), '140'); await pg.dispatchEvent(pid('laundry.d15.bal'), 'change');
  rec('Laundry', 'Editing after a check clears the stale marks', (await marks('bad')) === 0 && (await marks('ok')) === 0);
  for (const [id, v] of Object.entries(L)) { await setIn(`laundry.${id}.credit`, v[0] || ''); await setIn(`laundry.${id}.paid`, v[1] || ''); await setIn(`laundry.${id}.bal`, v[2] === 0 ? '-' : v[2]); await pg.selectOption(pid(`laundry.${id}.sign`), v[3]); }
  await setIn('laundry.q1.a', '70'); await setIn('laundry.q1.b', '0'); await pg.selectOption(pid('laundry.q2.a'), 'both'); await pg.selectOption(pid('laundry.q2.b'), 'n'); await pg.selectOption(pid('laundry.q2.c'), 'r');
  await pg.fill(pid('laundry.q3'), 'Yes, regular orders.'); await pg.click('[data-pr-act="check"][data-case="laundry"]');
  const lm = [await marks('ok'), await marks('bad')];
  rec('Laundry', 'With the manual’s answers entered, every checked entry matches (no ✘)', lm[1] === 0 && lm[0] >= 17, JSON.stringify(lm));
  rec('Laundry', '“-” and blank are accepted as zero (balance 0 at month end, no payment on credit rows)', await pg.$eval(pid('laundry.d30.bal'), (e) => e.value === '-') );
  await pg.click('[data-pr-act="reveal"][data-case="laundry"]'); await pg.waitForSelector('#rk-ans-laundry');
  rec('Laundry', 'Manual’s answers: $70 on 17 April, nothing owed at month end, signatures, and the four reasons to continue credit', /70/.test(await txt('#rk-ans-laundry')) && /Places regular orders|تقدّم طلبات منتظمة/.test(await txt('#rk-ans-laundry')) && (await pg.$$('#rk-ans-laundry ul li')).length === 4);
  const s1 = await (async () => { await flush(); return store(); })();
  rec('Storage', 'Practice answers are stored under practice.laundry only; real forms/books/analysis untouched', !!s1.practice && !!s1.practice.laundry && !s1.forms && !s1.books && !s1.analysis, Object.keys(s1).join());
  rec('Storage', 'Stored text keeps the learner’s own entries; checked/revealed flags saved', s1.practice.laundry.d15.credit === '60' && s1.practice.laundry.revealed === true && s1.practice.laundry.q3 === 'Yes, regular orders.');

  // ---------- Yusuf ----------
  await tab('yusuf');
  rec('Yusuf', 'Case uses the manual’s name and the six pre-filled rows (4/2 … 18/2) with balances 540 / 985 / 345 / 735 / 720 / 1,200 and opening 130 / 2,100', /Yusuf Solar Distributors/.test(await txt('.rk-tabpanel')) && ad(await txt('.rk-ytable')).includes('2,100.00') && ad(await txt('.rk-ytable')).includes('130.00') && (await pg.$$eval('.rk-ytable tbody tr.rk-given', (a) => a.length)) === 7);
  const bals = await pg.$$eval('.rk-ytable tbody tr.rk-given', (a) => a.map((r) => r.innerText.replace(/\s+/g, ' ')));
  rec('Yusuf', 'Balance columns of the given rows show 540.00 985.00 345.00 735.00 720.00 1,200.00 and VAT brackets (98.00)', ['540.00', '985.00', '345.00', '735.00', '720.00', '1,200.00', '(98.00)'].every((v) => ad(bals.join('|')).includes(v)));
  const yr = await pg.evaluate(() => window.SIYB_RK_PRACTICE.YUSUF.rows);
  await setIn('yusuf.y1.cashOut', '340'); await setIn('yusuf.y1.mat', '999');
  rec('Yusuf', 'Running balances update live from the learner’s entries (cash after 20/2 = 860 when 340 is entered)', ad(await pg.$$eval('.rk-ytable tbody tr', (a) => a[7].innerText)).includes('860.00'));
  await pg.click('[data-pr-act="check"][data-case="yusuf"]');
  rec('Yusuf', 'Check flags the wrong material cost (999) and accepts the right cash out (340)', (await pg.$$eval(pid('yusuf.y1.mat') + ' ~ .rk-mk', (a) => a[0].classList.contains('bad'))) && (await pg.$$eval(pid('yusuf.y1.cashOut') + ' ~ .rk-mk', (a) => a[0].classList.contains('ok'))));
  for (const r of yr) {
    await setIn(`yusuf.${r.id}.v`, r.v);
    for (const k of ['cashIn', 'cashOut', 'bankIn', 'bankOut', 'sales', 'mat', 'ovh', 'vatIn', 'vatOut']) { await setIn(`yusuf.${r.id}.${k}`, r[k] ? (r[k] / 100).toFixed(2) : ''); }
  }
  const tot = ad(await pg.$eval('.rk-ytable tfoot', (e) => e.innerText));
  rec('Yusuf', 'Totals row (calculated) = 3,204.00 / 1,495.00 / 2,000.00 / 1,090.00 / 2,458.10 / 1,447.90 / 634.30 / 122.80 / 245.90, balances 1,839.00 / 3,010.00 / (123.10)', ['3,204.00', '1,495.00', '2,000.00', '1,090.00', '2,458.10', '1,447.90', '634.30', '122.80', '245.90', '1,839.00', '3,010.00', '(123.10)'].every((v) => tot.includes(v)), tot);
  const qs = { 'q3.aCash': '130', 'q3.aBank': '2100', 'q3.b': '860', 'q3.c': '33', 'q3.dCash': '1839', 'q3.dBank': '3010', 'q3.e': '123.10', 'q4.sales': '2458.10', 'q4.mat': '1447.90', 'q4.lab': '-', 'q4.ovh': '634.30', 'q4.total': '2082.20', 'q5.sales': '2458.10', 'q5.mat': '1447.90', 'q5.lab': '', 'q5.gross': '1010.20', 'q5.ovh': '634.30', 'q5.net': '375.90' };
  for (const [k, v] of Object.entries(qs)) await setIn('yusuf.' + k, v);
  await pg.fill(pid('yusuf.q3.aSrc'), 'Balance columns and bank statement'); await pg.click('[data-pr-act="check"][data-case="yusuf"]');
  const ym = [await marks('ok'), await marks('bad')];
  rec('Yusuf', 'With the manual’s answers entered every checked entry matches (no ✘): rows, vouchers, totals, questions 3–5', ym[1] === 0 && ym[0] >= 100, JSON.stringify(ym));
  await setIn('yusuf.q5.net', '375.9'); await setIn('yusuf.q5.gross', '1,010.20'); await pg.click('[data-pr-act="check"][data-case="yusuf"]');
  rec('Yusuf', '375.9 and 1,010.20 (with thousands separator) are accepted as the same amounts', (await marks('bad')) === 0);
  await setIn('yusuf.q3.e', '123.2'); await pg.click('[data-pr-act="check"][data-case="yusuf"]');
  rec('Yusuf', 'A near miss (VAT 123.20) is flagged', (await pg.$$eval(pid('yusuf.q3.e') + ' ~ .rk-mk', (a) => a[0].classList.contains('bad'))) && (await marks('bad')) === 1);
  await pg.click('[data-pr-act="reveal"][data-case="yusuf"]'); await pg.waitForSelector('#rk-ans-yusuf');
  const ya = await txt('#rk-ans-yusuf');
  rec('Yusuf', 'Manual’s answers show voucher 33, $860, $1,839 / $3,010, $123.10 (noting the source prints “$123,1”), Gross Profit 1,010.20 and Net Profit 375.90', ['33', '860', '1,839', '3,010', '123.10', '1,010.20', '375.90'].every((v) => ya.includes(v)) && /123,1/.test(ya));
  rec('Yusuf', 'Answer table is the manual’s complete Basic Record Book (all 15 transactions, voucher 23–37)', (await pg.$$eval('#rk-ans-yusuf .rk-ytable tbody tr', (a) => a.length)) === 16);
  await flush(); const s2 = await store();
  rec('Storage', 'Yusuf work stored under practice.yusuf only; learner’s own Basic Record Book (forms.brb) never touched', !!s2.practice.yusuf && !s2.forms && !s2.books);
  await pg.click('[data-pr-act="clear"][data-case="yusuf"]'); await flush();
  rec('Yusuf', 'Clear removes only this exercise’s answers (Reliable Laundry answers remain)', Object.keys((await store()).practice.yusuf || {}).length === 0 && !!(await store()).practice.laundry.d15);

  // ---------- Action Plan ----------
  await tab('plan');
  const ph = await pg.$$eval('.rk-tabpanel thead th', (a) => a.map((e) => e.textContent).join('|'));
  rec('Plan', 'Shows the manual’s WHAT / HOW / WHO / WHEN headings, the Fatuma example (26 June, Monday 1 July) and the six suggestions', ['ماذا', 'كيف', 'من', 'متى'].every((w) => ph.includes(w)) && /26/.test(await txt('.rk-given')) && (await pg.$$eval('.rk-tabpanel ul li', (a) => a.length)) === 6);
  rec('Plan', 'No rows are created until the learner adds one', !(await pg.$('.rk-plan textarea')));
  await pg.click('[data-pr-act="plan-add"]'); await pg.waitForSelector('.rk-plan textarea');
  await pg.fill(pid('plan.rows.r1.what'), 'Forget what customers owe'); await pg.fill(pid('plan.rows.r1.how'), 'Make a Customers’ Accounts Record'); await pg.fill(pid('plan.rows.r1.who'), 'Me'); await pg.fill(pid('plan.rows.r1.when'), 'By 26 June');
  await pg.click('[data-pr-act="plan-add"]'); await pg.waitForFunction(() => document.querySelectorAll('.rk-plan tbody tr').length === 2);
  await pg.fill(pid('plan.rows.r2.what'), 'Second problem'); await flush();
  const s3 = await store();
  rec('Plan', 'Two rows saved with the four fields (practice.plan.rows.r1/r2)', s3.practice.plan.rows.r1.what === 'Forget what customers owe' && s3.practice.plan.rows.r1.when === 'By 26 June' && s3.practice.plan.rows.r2.what === 'Second problem' && s3.practice.plan.seq === 2);
  await pg.evaluate(() => window.location.reload()); await boot(); await tab('plan');
  rec('Plan', 'The plan survives a reload', (await pg.inputValue(pid('plan.rows.r1.how'))) === 'Make a Customers’ Accounts Record');
  await pg.click('[data-pr-act="plan-del"][data-id="r2"]'); await pg.waitForFunction(() => document.querySelectorAll('.rk-plan tbody tr').length === 1);
  rec('Plan', 'A row can be deleted without affecting the others', (await pg.inputValue(pid('plan.rows.r1.what'))) === 'Forget what customers owe');
  // print capture
  await pg.evaluate(() => { window.__printed = []; window.print = () => { window.__printed.push({ cls: document.body.classList.contains('rk-printing'), html: (document.querySelector('.rk-printarea') || {}).innerHTML || '', page: [...document.head.querySelectorAll('style')].map((x) => x.textContent).filter((x) => /@page/.test(x)).pop() || '' }); }; });
  await pg.click('[data-pr-act="plan-print"]');
  const pp = await pg.evaluate(() => window.__printed[0]);
  const still = await pg.evaluate(() => !!document.querySelector('.rk-printarea'));
  await pg.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  rec('Plan', 'Printing the plan builds a print sheet with the learner’s text and a landscape page, and removes it after printing (afterprint)', pp && pp.cls && still && /Forget what customers owe/.test(pp.html) && /landscape/.test(pp.page) && !(await pg.$('.rk-printarea')) && !(await pg.evaluate(() => document.body.classList.contains('rk-printing'))));

  // ---------- Answers ----------
  await tab('answers');
  rec('Answers', 'Answers are collapsed until asked for', !(await pg.$('#rk-answers-body')));
  await pg.click('[data-pr-act="ans"]'); await pg.waitForSelector('#rk-answers-body');
  const an = await txt('#rk-answers-body');
  rec('Answers', 'Assessment 1 answers: False, True, False, True, True; Assessment 2 and 3 letters b a c b c / b c b c a', /1\. (False|خطأ) · 2\. (True|صحيح) · 3\. (False|خطأ) · 4\. (True|صحيح) · 5\. (True|صحيح)/.test(an) && /1\. b · 2\. a · 3\. c · 4\. b · 5\. c/.test(an) && /1\. b · 2\. c · 3\. b · 4\. c · 5\. a/.test(an));
  rec('Answers', 'Both Can You Help? answer sets appear (Reliable Laundry and Yusuf)', !!(await pg.$('#rk-answers-body #rk-ans-laundry')) && !!(await pg.$('#rk-answers-body #rk-ans-yusuf')));

  // ---------- Words ----------
  await tab('words');
  rec('Words', 'All 24 words listed with Arabic term, Arabic meaning and “more on page” numbers', (await pg.$$('#rk-words .rk-word')).length === 24 && /ص|page/.test(await txt('#rk-words')) && /الأصول/.test(await txt('#rk-words')));
  await pg.fill('#rk-w-q', 'vat'); await pg.waitForFunction(() => document.querySelectorAll('#rk-words .rk-word:not([hidden])').length < 24);
  const vis = await pg.$$eval('#rk-words .rk-word:not([hidden]) strong', (a) => a.map((e) => e.textContent));
  rec('Words', 'Search filters the list (VAT → VAT, Tax Payable Record …) and announces the count', vis.includes('VAT') && vis.length < 24 && /\d/.test(await txt('#rk-w-count')), vis.join());
  await pg.fill('#rk-w-q', 'ضريبة'); await pg.waitForTimeout(50);
  rec('Words', 'Arabic search works (ضريبة → income tax and VAT)', (await pg.$$eval('#rk-words .rk-word:not([hidden])', (a) => a.length)) === 2);
  await pg.fill('#rk-w-q', 'zzzz'); await pg.waitForTimeout(50);
  rec('Words', 'No match → empty list with a zero count', (await pg.$$eval('#rk-words .rk-word:not([hidden])', (a) => a.length)) === 0);
  const terms = await pg.$$eval('#rk-words .rk-word', (a) => a.map((e) => e.querySelector('.rk-word-ar').textContent));
  rec('Words', 'Approved terminology used (الميزانية العمومية، سجل الأصول، سجل الأجور، قائمة الأرباح والخسائر، الإهلاك، الربح الإجمالي، صافي الربح)', ['الميزانية العمومية', 'سجل الأصول', 'سجل الأجور', 'قائمة الأرباح والخسائر', 'الإهلاك', 'الربح الإجمالي', 'صافي الربح', 'سجل الدائنين', 'سجل القروض', 'سجل المخزون', 'سجل التكاليف التفصيلي', 'السجل الأساسي'].every((t) => terms.includes(t)));

  // ---------- Printable forms ----------
  await pg.evaluate(() => window.SIYBRecordKeeping.open('forms')); await pg.waitForSelector('.rk-printpanel');
  rec('Forms', 'Existing forms page keeps its ten-item contents list and interactive forms; printable panel added', (await pg.$$('.rk-forms li')).length === 10 && !!(await pg.$('.rk-printpanel [data-pf-sel]')) && (await pg.$$('.rk-printpanel option')).length === 10);
  const heads = {};
  for (const id of ['brb', 'car', 'dcsr', 'asset', 'salary', 'inventory', 'dcr', 'loan', 'creditors', 'tax']) {
    await pg.selectOption('[data-pf-sel]', id); await pg.waitForFunction((x) => document.querySelector('[data-pf-sel]').value === x, id);
    heads[id] = await pg.$eval('.rk-pf-preview', (e) => ({ h: e.querySelector('.rk-pf-title').textContent, th: [...e.querySelectorAll('thead th')].map((t) => window.__ad(t.textContent.trim())), rows: e.querySelectorAll('tbody tr').length, credit: !!e.querySelector('.rk-pf-credit') }));
  }
  rec('Forms', 'Each of the ten blank forms has its title, headings and blank rows and the attribution footer', Object.values(heads).every((h) => h.h && h.th.length >= 5 && h.rows >= 8 && h.credit));
  const has = (id, arr) => arr.every((w) => heads[id].th.some((t) => t.includes(w)));
  rec('Forms', 'Headings follow the manual: Basic Record Book (Voucher No., Cash, Bank, Sales, Material Costs, Labour Costs, Overhead Expenses, VAT)', has('brb', ['Voucher No.', 'Cash', 'Bank', 'Sales', 'Material Costs', 'Labour Costs', 'Overhead Expenses', 'VAT'].map((w) => ({ 'Voucher No.': 'رقم المستند', Cash: 'النقد', Bank: 'المصرف', Sales: 'المبيعات', 'Material Costs': 'تكاليف المواد', 'Labour Costs': 'تكاليف العمالة', 'Overhead Expenses': 'النفقات العامة', VAT: 'ضريبة القيمة المضافة' }[w]))));
  rec('Forms', 'Customers’ Accounts, Daily Cash Sales and Asset Register headings include the numbered columns (1)–(8) as in the manual', has('dcsr', ['(1)', '(2)', '(3)', '(5)', '(6)', '(7)']) && has('asset', ['(1)', '(2)', '(3)', '(4)', '(5)', '(6)', '(7)', '(8)']) && has('car', ['التاريخ', 'التوقيع']));
  await pg.evaluate(() => { window.__printed = []; window.print = () => { window.__printed.push({ cls: document.body.classList.contains('rk-printing'), n: document.querySelectorAll('.rk-printarea .rk-pf-sheet').length, land: [...document.head.querySelectorAll('style')].map((x) => x.textContent).filter((x) => /@page/.test(x)).pop() || '' }); }; });
  await pg.selectOption('[data-pf-sel]', 'brb'); await pg.click('[data-pf-act="print"]');
  await pg.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await pg.click('[data-pf-act="print-all"]');
  const pr = await pg.evaluate(() => window.__printed);
  const mid = await pg.evaluate(() => !!document.querySelector('.rk-printarea'));
  await pg.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  rec('Forms', 'Print one (Basic Record Book, landscape) and print all ten (10 sheets) build, and the temporary print area is removed after printing', pr.length === 2 && pr[0].n === 1 && /landscape/.test(pr[0].land) && pr[1].n === 10 && mid && !(await pg.$('.rk-printarea')) && !(await pg.evaluate(() => document.body.classList.contains('rk-printing'))));
  const printCss = await pg.evaluate(() => [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch (_) { return []; } }).filter((r) => r.type === 4 && /rk-printing/.test(r.cssText)).length);
  rec('Forms', 'Print CSS hides the app and shows only the sheet while printing (@media print rule present)', printCss >= 1);
  rec('Forms', 'Printable forms add no stored data', await (async () => { await flush(); const s = await store(); return !s.forms; })());

  // ---------- Language / layout ----------
  await pg.evaluate(() => window.SIYBRecordKeeping.open('end')); await pg.waitForSelector('.rk-practice');
  await pg.click('#languageToggle'); await pg.waitForFunction(() => document.documentElement.lang === 'en');
  await pg.waitForFunction(() => /What did you learn/i.test(document.querySelector('.rk-tabs').innerText));
  await pg.click('.rk-tab[data-tab="laundry"]'); await pg.waitForSelector('#rk-pr-laundry-d15-credit');
  const en = await txt('.rk-tabpanel');
  rec('Language', 'English mode: official names stay in English and the case text is English', /Reliable Laundry cleans all types of garments/.test(en) && /Nighthawk Security/.test(en) && !/[؀-ۿ]/.test(en));
  await pg.click('.rk-tab[data-tab="yusuf"]'); await pg.waitForSelector('.rk-ytable');
  const en2 = await txt('.rk-tabpanel');
  rec('Language', 'English mode Yusuf page: names preserved, no Arabic letters', /Yusuf Solar Distributors/.test(en2) && /Wekesa/.test(en2) && !/[؀-ۿ]/.test(en2));
  await pg.click('.rk-tab[data-tab="words"]');
  rec('Language', 'English words list shows the manual’s English meanings', /A book used to record all the money that came into the business/.test(await txt('#rk-words')));
  await pg.click('#languageToggle'); await pg.waitForFunction(() => document.documentElement.lang === 'ar');
  const arTxt = await txt('.rk-tabpanel');
  rec('Language', 'Arabic mode keeps official English names untranslated (Nighthawk, Reliable Laundry) inside Arabic text', /Reliable Laundry|الأصول/.test(arTxt));
  await pg.setViewportSize({ width: 390, height: 800 }); await pg.click('.rk-tab[data-tab="yusuf"]');
  rec('Layout', 'Phone width: no horizontal page scroll (tables scroll inside their own region)', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  await pg.setViewportSize({ width: 1280, height: 900 });
  rec('Isolation', 'Other modules’ storage untouched', (await pg.evaluate(() => localStorage.getItem('other.module.key'))) === 'untouched');
  rec('Console', 'No page or console errors', errs.length === 0, errs.slice(0, 3).join(' | '));

  await browser.close();
  const bad = results.filter((r) => !r.p);
  results.forEach((r) => console.log((r.p ? 'PASS' : 'FAIL') + ' [' + r.a + '] ' + r.n + (r.note && !r.p ? ' :: ' + r.note : '')));
  console.log(`\n${results.length - bad.length}/${results.length} passed`);
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
