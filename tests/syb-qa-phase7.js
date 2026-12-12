/* SYB QA – Phase 7 (Compiled Business Plan, print / PDF). Run: node tests/syb-qa-phase7.js (Playwright + Chrome + http.server 8123) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const KEY = 'siyb.syb.v1';
async function openSyb(pg) {
  const vis = await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="syb"]'); return !!h && h.offsetParent !== null; });
  if (!vis) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="syb"]').click());
  await pg.waitForFunction(() => window.SIYBSyb && document.querySelector('#sybRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBSyb.open(x), id); await pg.waitForTimeout(250); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600); } };
(async () => {
  const W = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', 'src/modules/syb-data.js'), 'utf8') + '; return 0')(W);
  const sec = W.SIYB_SYB_DATA.SECTIONS.find((s) => s.id === 'bpf');
  rec('Data', 'Compiled Business Plan section exists and is ready; no unready section', !!sec && sec.ready && W.SIYB_SYB_DATA.SECTIONS.every((s) => s.ready));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await pg.evaluate((k) => localStorage.removeItem(k), KEY); await openSyb(pg); await lang(pg, 'en');
  await go(pg, 'bpf');
  const base = await pg.evaluate((k) => ({ secs: document.querySelectorAll('#sybRoot .sy-bpsec').length, st: localStorage.getItem(k), btn: !!document.querySelector('[data-act="syx-print"]') }), KEY);
  rec('Compiled', '20 booklet sections in order, print button, nothing stored by reading', base.secs === 20 && base.btn && base.st === null, JSON.stringify(base));
  const heads = await pg.evaluate(() => [...document.querySelectorAll('#sybRoot .sy-bph')].map((h) => h.textContent.trim().replace(/\s+/g, ' ')));
  rec('Compiled', 'Headings follow booklet numbering (Executive summary, 1, 2.1…2.8, 3, 4, 5.1, 5.2, 6, 7, 8, 9, Action Plan)', /^0\./.test(heads[0]) && /^1\./.test(heads[1]) && /^2\.1/.test(heads[2]) && /^2\.8/.test(heads[9]) && /^3\./.test(heads[10]) && /^5\.2/.test(heads[13]) && /^9\./.test(heads[18]) && /Action Plan/.test(heads[19]), heads.join(' | '));
  // edit from the compiled page: exec name, a financial plan figure and capital
  await pg.fill('[data-sy-path="plan.exec.name"]', 'City Garbage Recyclers');
  await pg.fill('[data-sy-path="plan.fin.p0.price"]', '9'); await pg.fill('[data-sy-path="plan.fin.p0.sv.m0"]', '480');
  await pg.fill('[data-sy-path="plan.cap.mach"]', '28000'); await pg.fill('[data-sy-path="plan.cap.furn"]', '2000');
  await pg.waitForTimeout(700);
  const out = (k) => pg.evaluate((kk) => { const e = document.querySelector(`[data-fin="${kk}"]`); return e ? e.textContent : null; }, k);
  rec('Compiled', 'Totals calculate on the compiled page (sales 4,320; investments 30,000)', await out('ts_0') === '4,320' && await out('cap_inv') === '30,000');
  const st = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
  rec('Storage', 'Edits made on the compiled page are stored as inputs only', st.plan.exec.name === 'City Garbage Recyclers' && st.plan.fin.p0.price === '9' && st.plan.cap.mach === '28000' && !/4,320|30,000/.test(JSON.stringify(st)));
  await go(pg, 'p12'); await pg.click('#syAct32 summary'); await pg.waitForTimeout(200);
  rec('Shared data', 'Activity pages see the same entries (required capital 30,000 in sources)', await out('src_req') === '30,000');
  await go(pg, 'bpf');
  rec('Compiled', 'Cover shows the business name', await pg.evaluate(() => /City Garbage Recyclers/.test(document.querySelector('.sy-bpname').textContent)));
  rec('Protection', 'Learner fields keep translate=no and data-user-text', await pg.evaluate(() => [...document.querySelectorAll('#sybRoot textarea, #sybRoot input[type=text]')].every((f) => f.getAttribute('translate') === 'no' && f.hasAttribute('data-user-text'))));
  await pg.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed++; }; });
  await pg.click('[data-act="syx-print"]'); rec('Print', 'Print button calls window.print', await pg.evaluate(() => window.__printed === 1));
  await pg.emulateMedia({ media: 'print' });
  const pr = await pg.evaluate(() => { const vis = (s) => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0; }; const inp = document.querySelector('.sy-bpf input[type=text]'); return { btn: vis('[data-act="syx-print"]'), top: vis('.app-topbar'), side: vis('.global-sidebar'), pager: vis('.sy-pager'), border: inp ? getComputedStyle(inp).borderTopWidth : null, name: vis('.sy-bpname') }; });
  rec('Print', 'Print view hides toolbar, top bar, sidebar, pager; inputs have no box; content stays', !pr.btn && !pr.top && !pr.side && !pr.pager && pr.border === '0px' && pr.name, JSON.stringify(pr));
  const pdf = await pg.pdf({ format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true });
  rec('PDF', 'Browser PDF output is produced (non-empty, valid header)', pdf.length > 5000 && pdf.slice(0, 4).toString() === '%PDF', String(pdf.length));
  await pg.emulateMedia({ media: 'screen' });
  await lang(pg, 'ar'); await go(pg, 'bpf');
  rec('Arabic', 'RTL; Arabic headings and print button', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /خطة المشروع/.test(document.querySelector('.sy-bpcover').textContent) && /طباعة/.test(document.querySelector('[data-act="syx-print"]').textContent)));
  await pg.setViewportSize({ width: 390, height: 800 }); await go(pg, 'bpf');
  rec('Mobile', 'No horizontal page overflow at 390px', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  rec('Console', 'No page errors', errs.length === 0, errs.join(' | ').slice(0, 200));
  await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f); process.exit(f ? 1 : 0);
})();
