/* IYB Record Keeping QA – Phase 4 (seven additional record books).
 * Run: node tests/recordkeeping-qa-phase4.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root)
 * Expected figures come from the English manual: Asset Register / Salary Register / Inventory / Detailed Cost / Loan / Creditors' / Tax Payable
 * examples of Reliable Tailors (pp.32-41) and the Activity 6 answer (p.48). Condition-based waits only. */
const { chromium } = require('playwright');
const fs = require('fs');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const KEY = 'siyb.iyb.recordkeeping.v1';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const AR = /[؀-ۿ]/;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => { window.__ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ','); });
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
  const boot = async () => {
    await pg.goto(URL_).catch(() => pg.goto(URL_)); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 15000 });
    const o = await pg.evaluate(() => !!document.querySelector('[data-tool-head="recordkeeping"]') && document.querySelector('[data-tool-head="recordkeeping"]').offsetParent !== null);
    if (!o) await pg.click('.sidebar-group-head');
    await pg.evaluate(() => document.querySelector('[data-tool-head="recordkeeping"]').click());
    await pg.waitForFunction(() => window.SIYBRecordKeeping && window.SIYBRKBooks && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
  };
  const flush = () => pg.evaluate(() => window.SIYBRecordKeepingStore.flush());
  const store = () => pg.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
  const openBook = async (id) => {
    await pg.waitForFunction(() => window.SIYBRecordKeeping && window.SIYBRKForms && document.querySelector('#rkRoot'));
    await pg.evaluate(() => window.SIYBRecordKeeping.open('forms')); await pg.waitForSelector('#rk-forms-live');
    await pg.click(`[data-fm-act="tab"][data-id="${id}"]`); await pg.waitForSelector(`.rk-bk[data-bk-book="${id}"]`);
  };
  const txt = async () => ad(await pg.evaluate(() => document.querySelector('#rk-fm-view').innerText));
  const rows = () => pg.$$eval('#rk-fm-view tr[data-row]', (e) => e.length);
  const setF = async (k, v) => { const sel = `#rk-bk-${k}`; const tag = await pg.$eval(sel, (e) => e.tagName); if (tag === 'SELECT') await pg.selectOption(sel, String(v)); else await pg.fill(sel, String(v)); };
  const fillBk = async (o) => { for (const k of Object.keys(o)) await setF(k, o[k]); };
  const addBk = async (o) => { const n = await rows(); await fillBk(o); await pg.click('[data-bk-act="save"]'); await pg.waitForFunction((c) => document.querySelectorAll('#rk-fm-view tr[data-row]').length === c, n + 1); };
  const trySave = async (o) => { await fillBk(o); await pg.click('[data-bk-act="save"]'); await pg.waitForSelector('.rk-bk [aria-invalid="true"]'); };
  const clearDraft = async () => { await pg.evaluate(() => { window.SIYBRKBooks.ui && Object.keys(window.SIYBRKBooks.ui).forEach((k) => { window.SIYBRKBooks.ui[k].draft = {}; window.SIYBRKBooks.ui[k].errors = {}; }); window.SIYBRecordKeeping.refresh && window.SIYBRecordKeeping.refresh(); }); };
  const stored = async (path) => { const s = await store(); return path.split('.').reduce((a, k) => (a == null ? a : a[k]), s); };
  const brbRows = async () => Object.values((await stored('forms.brb.rows')) || {});
  const reset = async () => { await pg.evaluate((k) => localStorage.removeItem(k), KEY); await boot(); };

  await pg.goto(URL_).catch(() => {}); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.goto(URL_).catch(() => {}); await pg.waitForLoadState('load'); await pg.waitForFunction(() => window.SIYBModules); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
  await boot();
  // seed: Phase 2/3 data that must survive, plus an unrelated key
  await pg.evaluate((k) => { localStorage.setItem('other.module.key', 'untouched'); localStorage.setItem(k, JSON.stringify({ schemaVersion: 1, moduleId: 'recordkeeping', language: 'ar', lastSection: 'forms', activities: { a1: { q0: 'keep me' } }, forms: { brb: { vat: true, seq: 1, rows: { r1: { n: 1, type: 'sale', where: 'cash', date: '1/1', details: 'Zorbex', amount: 10, vat: 0 } } } } })); }, KEY);
  await boot();

  // ---------- Packaging of tabs ----------
  await openBook('asset');
  rec('UI', 'Forms page now has 10 tabs (3 core + 7 additional) and still lists the manual’s 10 forms', (await pg.$$('[data-fm-act="tab"]')).length === 10 && (await pg.evaluate(() => window.SIYBRKBooks.TABS.map((t) => t[0]).join())) === 'asset,salary,inventory,cost,loan,creditor,tax');
  rec('UI', 'Arabic names: سجل الأصول / سجل الأجور / سجل المخزون / سجل التكاليف التفصيلي / سجل القروض / سجل الدائنين / سجل الضرائب المستحقة', await pg.evaluate(() => { const t = document.querySelector('#rk-forms-live .rk-subnav').innerText; return ['سجل الأصول', 'سجل الأجور', 'سجل المخزون', 'سجل التكاليف التفصيلي', 'سجل القروض', 'سجل الدائنين', 'سجل الضرائب المستحقة'].every((x) => t.includes(x)); }));

  // ---------- Engines (pure) ----------
  const eng = await pg.evaluate(() => {
    const C = window.SIYBRKBooks.calc; const A = (cost, life, used) => ({ cost, life, used });
    const a = C.asset([A(3000, 5, 3), A(2000, 4, 3), A(3000, 5, 2), A(1200, 3, 1)]); const a6 = C.asset([A(500, 4, 1)]);
    const R = (g, wages, benefits, insurance, total) => ({ group: g, wages, benefits, insurance, total });
    const s = C.salary([R('direct', 240, 0, 60, 0), R('direct', 144, 0, 36, 0), R('direct', 144, 0, 36, 0), R('indirect', 240, 0, 60, 0), R('indirect', 192, 0, 48, 0), R('indirect', 120, 0, 30, 0), R('indirect', 96, 0, 24, 0), R('nonprod', 480, 0, 120, 0), R('nonprod', 0, 0, 0, 50), R('nonprod', 0, 0, 0, 80)]);
    const inv = C.inventory([{ in: 7500, out: 0 }, { in: 0, out: 2500 }], 1400);
    const cost = C.cost([{ dl1: 480, dl2: 180, ind: 810, ovh: 730 }, { dm1: 2500 }]);
    const loan = C.ledger([{ kind: 'loan', amount: 12000 }, { kind: 'paid', amount: 1000 }], 'loan');
    const cred = C.ledger([{ kind: 'purchase', amount: 1200 }, { kind: 'paid', amount: 800 }], 'purchase');
    const tax = C.ledger([{ kind: 'tax', amount: 540 }, { kind: 'tax', amount: 1420 }, { kind: 'paid', amount: 540 }], 'tax');
    return { a: a.lines.map((l) => [l.yearly, l.acc, l.rem]), at: a.tot, a6: a6.lines.map((l) => [l.yearly, l.acc, l.rem]), g: s.g, labour: s.labour, total: s.total, inv: inv.lines.map((l) => l.bal), invEnd: inv.bal, cost: cost.tot, costTotal: cost.total, loan: loan.lines.map((l) => l.bal), cred: cred.lines.map((l) => l.bal), tax: tax.lines.map((l) => l.bal) };
  });
  rec('Engine', 'Asset Register (p.32): rows 600/1,800/1,200; 500/1,500/500; 600/1,200/1,800; 400/400/800', JSON.stringify(eng.a) === JSON.stringify([[60000, 180000, 120000], [50000, 150000, 50000], [60000, 120000, 180000], [40000, 40000, 80000]]));
  rec('Engine', 'Asset Register totals: cost 9,200 · depreciation 2,100 · accumulated 4,900 · remaining 4,300', eng.at.cost === 920000 && eng.at.yearly === 210000 && eng.at.acc === 490000 && eng.at.rem === 430000);
  rec('Engine', 'Activity 6 (p.48): freezer 500, 4 years, 1 year used → 125 / 125 / 375', JSON.stringify(eng.a6) === JSON.stringify([[12500, 12500, 37500]]));
  rec('Engine', 'Salary Register (p.35): direct 660 · indirect 810 · non-production 730 · total 2,200 · production labour 1,470', eng.g.direct === 66000 && eng.g.indirect === 81000 && eng.g.nonprod === 73000 && eng.total === 220000 && eng.labour === 147000);
  rec('Engine', 'Inventory Record (p.37): 1,400 + 7,500 = 8,900; − 2,500 = 6,400', JSON.stringify(eng.inv) === JSON.stringify([890000, 640000]) && eng.invEnd === 640000);
  rec('Engine', 'Detailed Cost Record (p.38): wages row 480 / 180 / 810 / 730 (= 2,200); column totals add up', eng.cost.dl1 === 48000 && eng.cost.dl2 === 18000 && eng.cost.ind === 81000 && eng.cost.ovh === 73000 && eng.costTotal === 220000 + 250000);
  rec('Engine', 'Loan Record (p.39): 12,000 → first instalment 1,000 → 11,000', JSON.stringify(eng.loan) === JSON.stringify([1200000, 1100000]));
  rec('Engine', 'Creditors’ Record (p.40): 1,200 → paid 800 → 400', JSON.stringify(eng.cred) === JSON.stringify([120000, 40000]));
  rec('Engine', 'Tax Payable Record (p.41): 540 → +1,420 = 1,960 → paid 540 = 1,420', JSON.stringify(eng.tax) === JSON.stringify([54000, 196000, 142000]));

  // ---------- Asset Register UI ----------
  rec('Storage', 'Opening a book writes nothing: no "books" key until the learner acts', (await stored('books')) === undefined || (await stored('books')) === null);
  await pg.fill('#rk-bks-asOf', '31 Dec 2013'); await pg.dispatchEvent('#rk-bks-asOf', 'change');
  await pg.waitForFunction(() => document.querySelector('#rk-bk-seterr') && document.querySelector('#rk-bk-seterr').textContent.length > 0);
  rec('Validation', 'Asset: an invalid "as at" date is refused with a message', true);
  await pg.fill('#rk-bks-asOf', '31/12/2013'); await pg.dispatchEvent('#rk-bks-asOf', 'change'); await pg.waitForFunction(() => /31\/12\/2013/.test(window.__ad(document.querySelector('#rk-bks-asOf').value)));
  await trySave({ name: '', cost: '0', life: '0', used: '' });
  rec('Validation', 'Asset: empty name, zero cost, zero life, blank years used are all refused', (await pg.$$('.rk-bk [aria-invalid="true"]')).length === 4 && (await rows()) === 0);
  await pg.fill('#rk-bk-name', 'Sewing machine'); await pg.fill('#rk-bk-cost', '3000'); await pg.fill('#rk-bk-life', '5'); await pg.fill('#rk-bk-used', '6'); await pg.click('[data-bk-act="save"]'); await pg.waitForSelector('#rk-bk-used[aria-invalid="true"]');
  rec('Validation', 'Asset: years used greater than years to be used is refused', (await rows()) === 0);
  await pg.fill('#rk-bk-cost', '12x'); await pg.click('[data-bk-act="save"]'); await pg.waitForSelector('#rk-bk-cost[aria-invalid="true"]');
  rec('Validation', 'Asset: a non-numeric cost is refused', (await rows()) === 0);
  await pg.fill('#rk-bk-cost', '3000'); await pg.fill('#rk-bk-used', '3'); await pg.fill('#rk-bk-serial', '01'); await pg.fill('#rk-bk-year', '2011');
  rec('UI', 'Asset: live preview shows 600.00 / 1,800.00 / 1,200.00 before saving', await pg.waitForFunction(() => { const t = window.__ad(document.querySelector('#rk-bk-prev').innerText); return t.includes('600.00') && t.includes('1,800.00') && t.includes('1,200.00'); }).then(() => true).catch(() => false));
  await pg.click('[data-bk-act="save"]'); await pg.waitForFunction(() => document.querySelectorAll('#rk-fm-view tr[data-row]').length === 1);
  for (const r of [{ name: 'Sewing machine', serial: '02', year: '2011', cost: '2000', life: '4', used: '3' }, { name: 'Sewing machine', serial: '03', year: '2012', cost: '3000', life: '5', used: '2' }, { name: 'Sewing machine', serial: '04', year: '2013', cost: '1200', life: '3', used: '1' }]) await addBk(r);
  let t = await txt();
  rec('UI', 'Asset: totals row shows 9,200.00 · 2,100.00 · 4,900.00 · 4,300.00', ['9,200.00', '2,100.00', '4,900.00', '4,300.00'].every((x) => t.includes(x)));
  rec('UI', 'Asset: total yearly depreciation shown for the learner to write in the Basic Record Book', ad(await pg.$eval('#rk-asset-yearly', (e) => e.textContent)) === '2,100.00');
  // post to BRB (VAT registered in seed): 1,200 + 120 VAT = 1,320 bank out, VAT in 120
  await pg.click('tr[data-row="r4"] [data-bk-act="post"]'); await pg.waitForSelector('#rk-bk-post');
  await pg.click('[data-bk-act="post-go"]'); await pg.waitForSelector('#rk-bk-p-date[aria-invalid="true"]');
  rec('Validation', 'Asset → Basic Record Book: a missing date blocks the post', (await brbRows()).length === 1);
  await pg.fill('#rk-bk-p-date', '2/1/2013'); await pg.fill('#rk-bk-p-voucher', '021'); await pg.selectOption('#rk-bk-p-where', 'bank'); await pg.fill('#rk-bk-p-vat', '120');
  await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post'));
  await flush(); let br = await brbRows(); const ar = br.find((r) => r.type === 'asset');
  rec('Post', 'Asset purchase → Basic Record Book asset row: amount 1,320 (1,200 + 120 VAT), bank, VAT 120, source tagged', !!ar && ar.amount === 1320 && ar.where === 'bank' && ar.vat === 120 && /^bk:asset:/.test(ar.src));
  const calc = await pg.evaluate(() => { const F = window.SIYBRKForms; const b = F.brb(); const c = F.compute(b.rows, 0, 0, true); return { bankOut: c.tot.bankOut, vatIn: c.tot.vatIn, mat: c.tot.mat, ovh: c.tot.ovh }; });
  rec('Post', 'The asset row hits Bank OUT 1,320 and VAT IN 120 only (no cost column), as on p.32', calc.bankOut === 132000 && calc.vatIn === 12000 && calc.mat === 0 && calc.ovh === 0);
  rec('Post', 'A posted entry cannot be posted twice (button replaced by a “recorded” mark)', !(await pg.$('tr[data-row="r4"] [data-bk-act="post"]')) && /✓/.test(await pg.$eval('tr[data-row="r4"]', (e) => e.innerText)));
  await flush(); const stA = await stored('books.asset');
  rec('Storage', 'Asset data is stored under books.asset {seq, s, rows.r<n>} with numbers, not strings', stA.seq === 4 && stA.s.asOf === '31/12/2013' && stA.rows.r1.cost === 3000 && stA.rows.r1.life === 5 && stA.rows.r1.used === 3 && typeof stA.rows.r4.posted === 'string');
  // edit + delete + persistence
  await pg.click('tr[data-row="r2"] [data-bk-act="edit"]'); await pg.waitForFunction(() => document.querySelector('#rk-bk-cost').value.length > 0); await pg.fill('#rk-bk-used', '2'); await pg.click('[data-bk-act="save"]');
  await pg.waitForFunction(() => !/Edit an entry|تعديل قيد/.test(document.querySelector('.rk-bk form h4').textContent));
  t = await txt(); rec('UI', 'Asset: editing years used (3 → 2) recalculates: totals accumulated 4,400.00 and remaining 4,800.00', t.includes('4,400.00') && t.includes('4,800.00'));
  await pg.click('tr[data-row="r3"] [data-bk-act="del"]'); await pg.click('tr[data-row="r3"] [data-bk-act="del-yes"]'); await pg.waitForFunction(() => document.querySelectorAll('#rk-fm-view tr[data-row]').length === 3);
  rec('UI', 'Asset: two-step delete removes one entry', (await rows()) === 3);
  await flush(); await boot(); await openBook('asset');
  rec('Persistence', 'Asset entries and settings survive a reload', (await rows()) === 3 && ad(await pg.$eval('#rk-bks-asOf', (e) => e.value)) === '31/12/2013');

  // ---------- Salary Register ----------
  await openBook('salary');
  const sal = [['M.Mario (owner), sewing dust coats', 'direct', 240, 60], ['N.Chika, sewing dust coats', 'direct', 144, 36], ['F.Habi, sewing overalls', 'direct', 144, 36], ['M.Mario (owner), supervision', 'indirect', 240, 60], ['K. Kofi, cutting and design', 'indirect', 192, 48], ['D.Gugu, over locking', 'indirect', 120, 30], ['G.Seboni, pressing, folding', 'indirect', 96, 24], ['R.Gitau (owner), sales, administration', 'nonprod', 480, 120]];
  await trySave({ name: 'X', wages: '', insurance: '', total: '' });
  rec('Validation', 'Salary: a row with no amount at all is refused', (await rows()) === 0);
  await pg.fill('#rk-bk-wages', '100'); await pg.fill('#rk-bk-total', '120'); await pg.click('[data-bk-act="save"]'); await pg.waitForSelector('#rk-bk-total[aria-invalid="true"]');
  rec('Validation', 'Salary: wages together with a total-only amount is refused (one or the other)', (await rows()) === 0);
  await clearDraft(); await openBook('salary');
  await pg.fill('#rk-bk-name', 'x'); await pg.fill('#rk-bk-wages', '1.234'); await pg.click('[data-bk-act="save"]'); await pg.waitForSelector('#rk-bk-wages[aria-invalid="true"]');
  rec('Validation', 'Salary: an amount with three decimals is refused', (await rows()) === 0);
  await clearDraft(); await openBook('salary');
  for (const [name, g, w, i] of sal) await addBk({ name, group: g, wages: String(w), insurance: String(i) });
  await addBk({ name: 'T.Neo (part-time)', group: 'nonprod', total: '50' }); await addBk({ name: 'P. Lisa (part-time)', group: 'nonprod', total: '80' });
  const g = async (id) => ad(await pg.$eval(id, (e) => e.textContent));
  rec('UI', 'Salary: total 2,200.00, production labour 1,470.00, non-production 730.00 (p.35–36)', (await g('#rk-sal-total')) === '2,200.00' && (await g('#rk-sal-labour')) === '1,470.00' && (await g('#rk-sal-nonprod')) === '730.00');
  t = await txt(); rec('UI', 'Salary: group subtotals Direct 660.00 and Indirect 810.00 are shown', t.includes('660.00') && t.includes('810.00'));
  await pg.selectOption('#rk-bks-mode', 'trade'); await pg.waitForFunction(() => document.querySelector('#rk-bks-mode').value === 'trade');
  rec('UI', 'Salary: for a trading business only the Non-production group is offered, and out-of-mode rows are flagged (not silently moved)', (await pg.$$eval('#rk-bk-group option', (o) => o.length)) === 1 && /⚠/.test(await txt()));
  await pg.selectOption('#rk-bks-mode', 'multi'); await pg.waitForFunction(() => document.querySelector('#rk-bks-mode').value === 'multi');
  await pg.click('[data-bk-act="pay-go"]'); await pg.waitForSelector('#rk-bk-y-label[aria-invalid="true"]');
  rec('Validation', 'Payday: a missing month and date block the post', (await brbRows()).filter((r) => r.type === 'wages').length === 0);
  await pg.fill('#rk-bk-y-label', 'Wages September'); await pg.fill('#rk-bk-y-date', '28/2'); await pg.fill('#rk-bk-y-voucher', '100');
  await pg.click('[data-bk-act="pay-go"]'); await pg.waitForFunction(() => document.querySelector('#rk-bk-payday li .rk-ok')); await flush();
  const w = (await brbRows()).find((r) => r.type === 'wages');
  rec('Post', 'Payday → Basic Record Book wages row: Cash out 2,200 · Labour Costs 1,470 · Overhead 730 (p.36)', !!w && w.amount === 2200 && w.labour === 1470 && w.where === 'cash');
  const wc = await pg.evaluate(() => { const F = window.SIYBRKForms; const c = F.cols(F.brb().rows.find((r) => r.type === 'wages'), true); return [c.cashOut, c.lab, c.ovh]; });
  rec('Post', 'The engine places the payday row as 2,200 / 1,470 / 730 in the columns', JSON.stringify(wc) === JSON.stringify([220000, 147000, 73000]));
  await pg.fill('#rk-bk-y-label', 'wages september'); await pg.fill('#rk-bk-y-date', '28/2'); await pg.click('[data-bk-act="pay-go"]'); await pg.waitForSelector('#rk-bk-y-label[aria-invalid="true"]');
  rec('Post', 'Posting the same month twice is blocked while its Basic Record Book entry exists', (await brbRows()).filter((r) => r.type === 'wages').length === 1);

  // ---------- Inventory Record ----------
  await openBook('inventory');
  await pg.fill('#rk-bks-open', '1400'); await pg.dispatchEvent('#rk-bks-open', 'change'); await pg.waitForFunction(() => /1,400/.test(window.__ad(document.querySelector('#rk-fm-view').innerText)));
  await trySave({ date: '22/4', details: 'Bought white cotton drill', in: '7500', out: '2500' });
  rec('Validation', 'Inventory: an entry with both In and Out is refused', (await rows()) === 0);
  await pg.fill('#rk-bk-out', ''); await pg.fill('#rk-bk-in', ''); await pg.click('[data-bk-act="save"]'); await pg.waitForSelector('#rk-bk-in[aria-invalid="true"]');
  rec('Validation', 'Inventory: an entry with neither In nor Out is refused', (await rows()) === 0);
  await pg.fill('#rk-bk-in', '7500'); await pg.fill('#rk-bk-voucher', '096'); await pg.click('[data-bk-act="save"]'); await pg.waitForFunction(() => document.querySelectorAll('#rk-fm-view tr[data-row]').length === 1);
  await addBk({ date: '30/4', details: 'White cotton drill used in April', voucher: '101', in: '', out: '2500' });
  rec('UI', 'Inventory: balances 8,900.00 then 6,400.00 (p.37)', ['8,900.00', '6,400.00'].every((x) => (t = x) && true) && await txt().then((s) => s.includes('8,900.00') && s.includes('6,400.00')) && (await g('#rk-bk-bal')) === '6,400.00');
  await pg.click('tr[data-row="r1"] [data-bk-act="post"]'); await pg.fill('#rk-bk-p-date', '22/4'); await pg.selectOption('#rk-bk-p-where', 'bank'); await pg.fill('#rk-bk-p-vat', '750'); await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post'));
  await pg.click('tr[data-row="r2"] [data-bk-act="post"]'); await pg.fill('#rk-bk-p-date', '30/4'); await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post')); await flush();
  br = await brbRows(); const sb = br.find((r) => r.type === 'stockbuy'); const su = br.find((r) => r.type === 'stockused');
  rec('Post', 'Inventory In → stock purchase: Bank out 8,250 · VAT in 750 (p.37); Out → Material Costs 2,500 only', !!sb && sb.amount === 8250 && sb.vat === 750 && sb.where === 'bank' && !!su && su.amount === 2500);
  await pg.click('[data-bk-act="clear"]'); await pg.click('[data-bk-act="clear-no"]'); rec('UI', 'Clear is two-step and cancel keeps the data', (await rows()) === 2);
  await addBk({ date: '1/5', details: 'Used too much', out: '9000' });
  rec('UI', 'Inventory: a negative stock balance shows a non-blocking warning', /⚠/.test(await txt()));

  // ---------- Detailed Cost Record ----------
  await openBook('cost');
  await pg.fill('#rk-bks-p1', 'Dust coats'); await pg.dispatchEvent('#rk-bks-p1', 'change'); await pg.waitForFunction(() => /Dust coats/.test(document.querySelector('#rk-fm-view').innerText));
  await pg.fill('#rk-bks-p2', 'Overalls'); await pg.dispatchEvent('#rk-bks-p2', 'change'); await pg.waitForFunction(() => /Overalls/.test(document.querySelector('#rk-fm-view').innerText));
  await trySave({ date: '30/4', details: 'Wages', voucher: '100' });
  rec('Validation', 'Cost: an entry with no amount in any column is refused', (await rows()) === 0);
  await pg.fill('#rk-bk-dl1', '480'); await pg.fill('#rk-bk-dl2', '180'); await pg.fill('#rk-bk-ind', '810'); await pg.fill('#rk-bk-ovh', '730'); await pg.click('[data-bk-act="save"]'); await pg.waitForFunction(() => document.querySelectorAll('#rk-fm-view tr[data-row]').length === 1);
  await addBk({ date: '30/4', details: 'White cotton drill', voucher: '101', dm1: '2500' }); await addBk({ date: '3/4', details: 'Small buttons', voucher: '075', dm1: '20' });
  t = await txt(); rec('UI', 'Cost: column totals 2,520.00 (dm1) · 480.00 · 180.00 · 810.00 · 730.00 and grand total 4,720.00', ['2,520.00', '480.00', '180.00', '810.00', '730.00', '4,720.00'].every((x) => t.includes(x)));
  rec('UI', 'Cost: per-product totals (direct material + direct labour) 3,000.00 and 180.00; no allocation between products', (await g('#rk-cost-p1')) === '3,000.00' && (await g('#rk-cost-p2')) === '180.00' && (await g('#rk-cost-p3')) === '0.00');
  rec('UI', 'Cost: custom product names appear in the column headings', /Dust coats/.test(await pg.$eval('.rk-bk-table thead', (e) => e.innerText)));
  rec('UI', 'Cost: the p.38 column-placement uncertainty is flagged in the book', /p\. 38|ص 38/.test(await txt()));

  // ---------- Loan / Creditors / Tax ----------
  await openBook('loan');
  await trySave({ date: '31/2x', details: '', amount: '0' });
  rec('Validation', 'Loan: bad date, empty details and zero amount are refused', (await pg.$$('.rk-bk [aria-invalid="true"]')).length === 3 && (await rows()) === 0);
  await pg.fill('#rk-bk-date', '1/5'); await pg.fill('#rk-bk-details', 'Get a bank loan'); await pg.fill('#rk-bk-amount', '12000'); await pg.click('[data-bk-act="save"]'); await pg.waitForFunction(() => document.querySelectorAll('#rk-fm-view tr[data-row]').length === 1);
  await addBk({ date: '30/7', details: 'First instalment', voucher: '203', kind: 'paid', amount: '1000', interest: '100' });
  t = await txt(); rec('UI', 'Loan: balance 12,000.00 then 11,000.00; current balance 11,000.00; interest shown, not calculated', t.includes('12,000.00') && (await g('#rk-bk-bal')) === '11,000.00' && t.includes('100.00'));
  await pg.click('tr[data-row="r1"] [data-bk-act="post"]'); await pg.fill('#rk-bk-p-date', '1/5'); await pg.selectOption('#rk-bk-p-where', 'bank'); await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post'));
  await pg.click('tr[data-row="r2"] [data-bk-act="post"]'); await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post')); await flush();
  br = await brbRows(); const li = br.find((r) => r.type === 'loanin'); const lp = br.find((r) => r.type === 'loanpay');
  rec('Post', 'Loan received → Bank in 12,000; payment → Cash out 1,100 with 100 interest in Overhead (p.39)', !!li && li.amount === 12000 && li.where === 'bank' && !!lp && lp.amount === 1100 && lp.interest === 100 && lp.where === 'cash');
  await addBk({ date: '31/7', details: 'Overpaid', kind: 'paid', amount: '20000' }); rec('UI', 'Loan: paying more than the loan shows a non-blocking warning', /⚠/.test(await txt()));

  await openBook('creditor');
  await addBk({ date: '5/8', details: 'Bought black cotton drill', amount: '1200' }); await addBk({ date: '10/9', details: 'Paid supplier A', voucher: '275', kind: 'paid', amount: '800' });
  rec('UI', 'Creditors: balance 1,200.00 then 400.00 (p.40)', (await g('#rk-bk-bal')) === '400.00' && (await txt()).includes('1,200.00'));
  rec('UI', 'Creditors: a credit purchase has no “send to Basic Record Book” (not cash)', !(await pg.$('tr[data-row="r1"] [data-bk-act="post"]')) && !!(await pg.$('tr[data-row="r2"] [data-bk-act="post"]')));
  await pg.click('tr[data-row="r2"] [data-bk-act="post"]'); await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post')); await flush();
  const cp = (await brbRows()).find((r) => r.type === 'purchase' && /^bk:creditor/.test(r.src));
  rec('Post', 'Creditor payment → Cash out 800 and Material Costs 800 (p.40); no VAT assumed', !!cp && cp.amount === 800 && cp.cat === 'material' && cp.vat === 0 && cp.where === 'cash');

  await openBook('tax');
  await addBk({ date: '1/1', details: 'VAT payable in December', kind: 'tax', amount: '540' }); await addBk({ date: '2/1', details: 'Income tax last year', kind: 'tax', amount: '1420' }); await addBk({ date: '10/1', details: 'Submit VAT', voucher: '018', kind: 'paid', amount: '540' });
  t = await txt(); rec('UI', 'Tax Payable: balances 540.00 → 1,960.00 → 1,420.00 (p.41)', ['540.00', '1,960.00'].every((x) => t.includes(x)) && (await g('#rk-bk-bal')) === '1,420.00');
  rec('UI', 'Tax Payable: no tax rate or calculation is offered (only typed amounts; note says so)', !(await pg.$('[data-bk-f="rate"]')) && /no tax rate|لا تفترض الأداة أي معدل/.test(await txt()));
  await pg.click('tr[data-row="r3"] [data-bk-act="post"]'); await pg.fill('#rk-bk-p-date', '10/1'); await pg.fill('#rk-bk-p-voucher', '018'); await pg.click('[data-bk-act="post-go"]'); await pg.waitForFunction(() => !document.querySelector('#rk-bk-post')); await flush();
  const tp = (await brbRows()).find((r) => r.type === 'tax'); rec('Post', 'Tax paid → Cash out 540 in the Basic Record Book (p.41)', !!tp && tp.amount === 540 && tp.where === 'cash');
  // deleting the BRB entry re-allows posting
  const tid = tp && (await pg.evaluate(() => window.SIYBRKForms.brb().rows.find((r) => r.type === 'tax').id));
  await pg.evaluate((id) => { const rs = Object.assign({}, window.SIYBRecordKeepingStore.get('forms.brb.rows', {})); delete rs[id]; window.SIYBRecordKeepingStore.set('forms.brb.rows', rs); window.SIYBRecordKeeping.refresh && window.SIYBRecordKeeping.refresh(); }, tid);
  await openBook('tax'); rec('Post', 'If the Basic Record Book entry is deleted, the record can be sent again', !!(await pg.$('tr[data-row="r3"] [data-bk-act="post"]')));

  // ---------- Storage, isolation, Phase 2/3 data ----------
  await flush(); const S = await store();
  rec('Storage', 'Header unchanged; Phase 2 answers and the Phase 3 row are intact', S.schemaVersion === 1 && S.moduleId === 'recordkeeping' && S.activities.a1.q0 === 'keep me' && S.forms.brb.rows.r1.details === 'Zorbex');
  rec('Storage', 'All seven books are stored under books.*', ['asset', 'salary', 'inventory', 'cost', 'loan', 'creditor', 'tax'].every((k) => S.books && S.books[k] && S.books[k].rows));
  rec('Storage', 'Nothing outside the module’s own key changed', (await pg.evaluate(() => localStorage.getItem('other.module.key'))) === 'untouched');
  await boot(); await openBook('salary'); rec('Persistence', 'Salary rows and the recorded-payday mark survive a reload', (await rows()) === 10 && /✓/.test(await pg.$eval('#rk-bk-payday', (e) => e.innerText)));

  // ---------- Robustness ----------
  await pg.evaluate((k) => localStorage.setItem(k, JSON.stringify({ schemaVersion: 1, moduleId: 'recordkeeping', books: { asset: { seq: 'x', s: 5, rows: { r1: 'bad', r2: { cost: 'x', life: 0, used: 'q', name: 4 }, r3: null } }, salary: 'zzz', inventory: { s: { open: 'a' }, rows: [1, 2] }, cost: { rows: { r1: { dm1: 'x' } } }, loan: { rows: { r1: { kind: 'zz', amount: {} } } }, creditor: 7, tax: { rows: { r1: { kind: 'paid', amount: -5 } } } } })), KEY);
  await boot(); let ok = true; for (const id of ['asset', 'salary', 'inventory', 'cost', 'loan', 'creditor', 'tax']) { await openBook(id).catch(() => { ok = false; }); }
  rec('Robustness', 'Corrupted books data does not break any of the seven views', ok);
  await openBook('asset'); await addBk({ name: 'Freezer', cost: '500', life: '4', used: '1' }); t = await txt();
  rec('Robustness', 'The learner can keep working after corrupted data (Activity 6: 125.00 / 125.00 / 375.00)', ['125.00', '375.00'].every((x) => t.includes(x)));
  await pg.evaluate((k) => localStorage.setItem(k, '{bad'), KEY); await boot(); await openBook('loan');
  rec('Robustness', 'Unreadable JSON is preserved in .unreadable and the books still work', await pg.evaluate(() => localStorage.getItem('siyb.iyb.recordkeeping.v1.unreadable') === '{bad') && !!(await pg.$('#rk-bk-amount')));

  // ---------- Language, direction, layout ----------
  await reset(); await openBook('asset');
  rec('Language', 'Arabic mode: Arabic headings and RTL document', AR.test(await pg.$eval('.rk-bk h3', (e) => e.textContent)) && (await pg.evaluate(() => getComputedStyle(document.documentElement).direction)) === 'rtl');
  await pg.evaluate(() => document.querySelector('#languageToggle').click());
  await pg.waitForFunction(() => document.documentElement.lang === 'en' && /Asset Register/.test(document.querySelector('#rk-fm-view').innerText));
  const enTxt = await pg.$eval('#rk-fm-view', (e) => e.innerText);
  rec('Language', 'English mode shows English headings, labels and notes (no Arabic letters in the book)', /Asset Register/.test(enTxt) && !AR.test(enTxt), (enTxt.match(/.{0,15}[\u0600-\u06FF]+/g) || []).slice(0, 2).join('|'));
  rec('Language', 'English mode is left-to-right', (await pg.evaluate(() => getComputedStyle(document.documentElement).direction)) === 'ltr');
  for (const w of [1280, 768, 375]) {
    await pg.setViewportSize({ width: w, height: 900 });
    let over = false; for (const id of ['asset', 'salary', 'cost', 'loan']) { await pg.click(`[data-fm-act="tab"][data-id="${id}"]`); await pg.waitForSelector(`.rk-bk[data-bk-book="${id}"]`); if (await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) over = true; }
    rec('Layout', `No horizontal page overflow at ${w}px (wide tables scroll inside their own region)`, !over);
  }
  rec('Layout', 'Table regions are keyboard-focusable and labelled', await pg.$$eval('.rk-bk .rk-tablewrap', (e) => e.length > 0 && e.every((x) => x.tabIndex === 0 && x.getAttribute('aria-label'))));

  // ---------- Packaging ----------
  const sw = fs.readFileSync('service-worker.js', 'utf8'); const reg = fs.readFileSync('src/modules/registry.js', 'utf8');
  rec('Packaging', 'recordkeeping-books.js is in APP_SHELL and in the registry scripts (after forms, before the module script)', sw.includes('./src/modules/recordkeeping-books.js') && reg.indexOf('recordkeeping-forms.js') < reg.indexOf('recordkeeping-books.js') && reg.indexOf('recordkeeping-books.js') < reg.indexOf("'src/modules/recordkeeping.js'"));
  rec('Packaging', 'Version 0.33.0 consistent in service worker, app.js and index.html', /v0\.33\.0/.test(sw) && fs.readFileSync('src/app.js', 'utf8').includes('0.33.0') && fs.readFileSync('index.html', 'utf8').includes('0.33.0') && !/0\.31\.0/.test(sw));
  const css = await pg.evaluate(async () => { const x = await (await fetch('styles/recordkeeping.css')).text(); return x.replace(/\/\*[\s\S]*?\*\//g, '').split('}').map((r) => r.split('{')[0].trim()).filter(Boolean).flatMap((a) => a.split(',').map((y) => y.trim())).filter((s2) => s2 && !/^(@|from|to|\d)/.test(s2) && !/rk-/.test(s2) && !/^:root/.test(s2)); });
  rec('Packaging', 'Every selector in recordkeeping.css is rk- prefixed', css.length === 0, css.slice(0, 3).join());
  const src = fs.readFileSync('src/modules/recordkeeping-books.js', 'utf8');
  rec('Scope', 'No assumed rates: no tax-rate, interest-rate or valuation-method code in the books module', !/taxRate|interestRate|averageCost|\.rate\b/.test(src));
  rec('Packaging', 'No JavaScript errors during the whole run', errs.length === 0, errs.slice(0, 3).join('|'));

  await browser.close();
  let f = 0; for (const r of results) { if (!r.p) f++; console.log((r.p ? 'PASS' : 'FAIL') + '  [' + r.a + '] ' + r.n + (r.p || !r.note ? '' : '  -> ' + r.note)); }
  console.log(`PASSED ${results.length - f}  FAILED ${f}`); process.exit(f ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
