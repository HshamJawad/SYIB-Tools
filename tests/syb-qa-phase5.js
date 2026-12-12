/* SYB QA – Phase 5 (Parts X–XII, Activities 26–32).
 * Run: node tests/syb-qa-phase5.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const KEY = 'siyb.syb.v1';
async function openSyb(pg) {
  const vis = await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="syb"]'); return !!h && h.offsetParent !== null; });
  if (!vis) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="syb"]').click());
  await pg.waitForFunction(() => window.SIYBSyb && document.querySelector('#sybRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBSyb.open(x), id); await pg.waitForTimeout(200); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600); } };
(async () => {
  const W = {}; new Function('window', read('src/modules/syb-data.js') + '; return 0')(W);
  ['syb-content-p5', 'syb-activities-p5'].forEach((f) => new Function('window', read('src/modules/' + f + '.js'))(W));
  const C = W.SIYB_SYB_CONTENT, A = W.SIYB_SYB_ACTIVITIES.A, D = W.SIYB_SYB_DATA;
  const acts = (id) => C[id].blocks.filter((b) => b.t === 'act').map((b) => b.n).join();
  rec('Content', 'Parts X–XII carry activities 26,27 / 28,29,30 / 31,32 and summaries', acts('p10') === '26,27' && acts('p11') === '28,29,30' && acts('p12') === '31,32' && ['p10', 'p11', 'p12'].every((id) => C[id].blocks.some((b) => b.t === 'sum')));
  rec('Data', 'Parts X–XII ready with acts; Part XIII still a placeholder', ['p10', 'p11', 'p12'].every((id) => D.SECTIONS.find((s) => s.id === id).ready) && D.SECTIONS.find((s) => s.id === 'p10').acts.join() === '26,27' && D.SECTIONS.find((s) => s.id === 'p12').acts.join() === '31,32' && !D.SECTIONS.find((s) => s.id === 'p13').ready);
  rec('Content', 'Activities 26–32 defined', [26, 27, 28, 29, 30, 31, 32].every((k) => A[k] && A[k].parts.length));
  const n = (v) => Number(String(v).replace(/[$,()]/g, '')) * (/\(/.test(v) ? -1 : 1);
  const et = C.p10.blocks.filter((b) => b.t === 'etbl').map((b) => b.d.en.rows);
  const sp = et[0], cp = et[1], pp = et[2], tp = et[3];
  rec('Content', 'CGR sales plan: price × volume = value; totals 348,992', [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11]].every((g) => sp[g[0]].slice(1, 8).every((p, i) => Math.abs(n(p) * n(sp[g[1]][i + 1]) - n(sp[g[2]][i + 1])) < 0.01)) && sp[12].slice(1, 8).reduce((t, v) => t + n(v), 0) === 348992 && n(sp[12][8]) === 348992);
  rec('Content', 'CGR cost plan: variable 252,700, fixed 62,748, total 315,448', cp[6].slice(1, 8).reduce((t, v) => t + n(v), 0) === 252700 && cp[7].slice(1, 8).reduce((t, v) => t + n(v), 0) === 62748 && cp[8].slice(1, 8).every((v, i) => n(v) === n(cp[6][i + 1]) + 8964) && n(cp[8][8]) === 315448);
  rec('Content', 'CGR profit plan: gross − fixed = net each month; net total 33,544', pp[2].slice(1, 8).every((v, i) => n(v) === n(pp[0][i + 1]) - n(pp[1][i + 1])) && pp[4].slice(1, 8).every((v, i) => n(v) === n(pp[2][i + 1]) - n(pp[3][i + 1])) && n(pp[4][8]) === 33544 && pp[4][3] === '(244)');
  rec('Content', 'Tosama profit plan consistent: sales − variable = gross; gross − fixed = net; net total 17,288', tp[2].slice(1, 7).every((v, i) => n(v) === n(tp[0][i + 1]) - n(tp[1][i + 1])) && tp[4].slice(1, 7).every((v, i) => n(v) === n(tp[2][i + 1]) - 3452) && n(tp[4][7]) === 17288);
  const cash = (rows, beg, cols) => rows.every(() => true);
  const tc = et[4], cc = et[5], rc = et[6];
  rec('Content', 'Tosama cash flow: month end = begin + in − out; next begin = previous end', [1, 2, 3, 4, 5, 6].every((i) => n(tc[0][i]) + n(tc[4][i]) - n(tc[10][i]) === n(tc[11][i]) && (i === 1 || n(tc[0][i]) === n(tc[11][i - 1]))) && n(tc[9][1]) === 2220 + 4000 + 2000 + 600 + 400);
  rec('Content', 'CGR cash flow: month end chain; negative at end of May', [1, 2, 3, 4, 5, 6, 7, 8, 9].every((i) => n(cc[0][i]) + n(cc[3][i]) - n(cc[8][i]) === n(cc[9][i]) && (i === 1 || n(cc[0][i]) === n(cc[9][i - 1]))) && cc[9][2] === '(700)');
  rec('Content', 'Revised plan with 3,000 loan: chain holds, no negative month', [1, 2, 3, 4, 5, 6, 7, 8, 9].every((i) => n(rc[0][i]) + n(rc[3][i]) - n(rc[9][i]) === n(rc[10][i]) && (i === 1 || n(rc[0][i]) === n(rc[10][i - 1]))) && rc[10].slice(1).every((v) => n(v) >= 0));
  const cap = C.p11.blocks.filter((b) => b.t === 'etbl').map((b) => b.d.en.rows);
  rec('Content', 'Start-up capital: Tosama 10,300 + 28,630 = 38,930; CGR 30,000 + 22,300 = 52,300', (() => { const t = cap[0], c = cap[1]; return n(t[0][1]) + n(t[1][1]) + n(t[2][1]) === 10300 && t.slice(4, 12).reduce((s, r) => s + n(r[1]), 0) === 28630 && 10300 + 28630 === 38930 && c.slice(0, 4).reduce((s, r) => s + n(r[1]), 0) === 30000 && c.slice(5, 13).reduce((s, r) => s + n(r[1]), 0) === 22300 && 52300 === 30000 + 22300; })());
  const src = C.p12.blocks.filter((b) => b.t === 'etbl').map((b) => b.d.en.rows);
  rec('Content', 'Sources: 42,300 + 10,000 = 52,300; 28,930 + 10,000 = 38,930', n(src[0][1][1]) + n(src[0][2][1]) === n(src[0][0][1]) && n(src[1][1][1]) + n(src[1][2][1]) === n(src[1][0][1]));
  rec('Content', 'Parts X–XII flagged as preliminary Arabic translation', ['p10', 'p11', 'p12'].every((id) => /ترجمة أولية/.test(C[id].blocks[0].x.ar) && /preliminary translation/.test(C[id].blocks[0].x.en)));
  const sw = read('service-worker.js'); const reg = read('src/modules/registry.js');
  rec('PWA', 'Phase 5 files in registry and service worker', ['syb-content-p5', 'syb-activities-p5'].every((f) => sw.includes(f + '.js') && reg.includes(f + '.js')));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await pg.evaluate((k) => localStorage.removeItem(k), KEY); await openSyb(pg); await lang(pg, 'en');
  await go(pg, 'p10');
  const base = await pg.evaluate((k) => ({ cards: document.querySelectorAll('#sybRoot details.sy-act').length, ph: !!document.querySelector('#sybRoot .sy-placeholder'), st: localStorage.getItem(k) }), KEY);
  rec('Part X', 'Renders with 2 activity cards, no placeholder, nothing stored by reading', base.cards === 2 && !base.ph && base.st === null, JSON.stringify(base));
  // Activity 26: reproduce CGR June figures
  await pg.click('#syAct26 summary'); await pg.waitForTimeout(150);
  const f26 = (p, v) => pg.fill(`#syAct26 [data-sy-path="${p}"]`, v);
  const o = (a, k) => pg.evaluate(([aa, kk]) => { const e = document.querySelector(`#syAct${aa} [data-fin="${kk}"]`); return e ? e.textContent : null; }, [a, k]);
  const price = ['9', '8', '14.38', '13'], sv = [480, 1600, 600, 2000], pv = [2080, 2600, 0, 0], vc = ['6.05', '10', '0', '0'];
  for (let j = 0; j < 4; j++) { await f26(`plan.fin.p${j}.price`, price[j]); await f26(`plan.fin.p${j}.sv.m0`, String(sv[j])); }
  await f26('plan.fin.p0.pv.m0', '2080'); await f26('plan.fin.p0.vc', '6.05'); await f26('plan.fin.p1.pv.m0', '2600'); await f26('plan.fin.p1.vc', '10'); await f26('plan.fin.fixed', '8964');
  await f26('plan.fin.p0.sv.m2', '800'); await f26('plan.fin.p0.pv.m2', '0');
  rec('Sales plan', 'June total sales 51,748 and product values 4,320 / 12,800 / 8,628 / 26,000', await o(26, 'ts_0') === '51,748' && await o(26, 'sv0_0') === '4,320' && await o(26, 'sv1_0') === '12,800' && await o(26, 'sv2_0') === '8,628' && await o(26, 'sv3_0') === '26,000', await o(26, 'ts_0'));
  rec('Cost plan', 'June variable 38,584; total cost 47,548; fixed total 12 × 8,964', await o(26, 'tv_0') === '38,584' && await o(26, 'tc_0') === '47,548' && await o(26, 'fx_t') === '107,568');
  rec('Profit plan', 'June gross 13,164 and net 4,200', await o(26, 'gp_0') === '13,164' && await o(26, 'np_0') === '4,200');
  rec('Profit plan', 'Loss month shown in brackets (month 3: sales 7,200 − fixed 8,964) with warning', await o(26, 'np_2') === '(1,764)' && /3/.test(await o(26, 'profitmsg')) && await pg.evaluate(() => document.querySelector('#syAct26 [data-fin="np_2"]').classList.contains('sy-neg')), await o(26, 'np_2'));
  // Activity 27
  await pg.click('#syAct27 summary'); await pg.waitForTimeout(150);
  const f27 = (p, v) => pg.fill(`#syAct27 [data-sy-path="${p}"]`, v);
  await f27('plan.fin.cash.open', '15000'); await f27('plan.fin.cash.cs.m0', '6500'); await f27('plan.fin.cash.pw.m0', '990'); await f27('plan.fin.cash.pe.m0', '8300'); await f27('plan.fin.cash.op.m0', '9220');
  await f27('plan.fin.cash.cs.m1', '13000'); await f27('plan.fin.cash.pg.m1', '4600'); await f27('plan.fin.cash.pw.m1', '990'); await f27('plan.fin.cash.op.m1', '2220');
  rec('Cash flow', 'January: in 6,500, out 18,510, end 2,990; February begins at 2,990 and ends 8,180', await o(27, 'ci_0') === '6,500' && await o(27, 'co_0') === '18,510' && await o(27, 'ce_0') === '2,990' && await o(27, 'cb_1') === '2,990' && await o(27, 'ce_1') === '8,180', [await o(27, 'ce_0'), await o(27, 'ce_1')].join());
  await f27('plan.fin.cash.pg.m2', '20000');
  rec('Cash flow', 'Negative month end shown in brackets with a warning', (await o(27, 'ce_2')).startsWith('(') && /3/.test(await o(27, 'cashmsg')) && await pg.evaluate(() => document.querySelector('#syAct27 [data-fin="ce_2"]').classList.contains('sy-neg')), await o(27, 'ce_2'));
  await pg.fill('#syAct27 [data-sy-path="plan.fin.cash.pg.m2"]', '0');
  // Part XI
  await go(pg, 'p11');
  const rate = await pg.$$('#syAct28 [data-sy-radio]'); await pg.click('#syAct28 summary');
  rec('Activity 28', 'Three factors plus three own rows, two radio columns', (await pg.$$('#syAct28 [data-sy-radio]')).length === 12 && (await pg.$$('#syAct28 tbody tr')).length === 6);
  await pg.click('#syAct28 [data-sy-radio="activities.a28.f.i0.v"][value="imp"]'); await pg.click('#syAct28 [data-sy-radio="activities.a28.f.i1.v"][value="not"]');
  await pg.click('#syAct29 summary'); await pg.click('#syAct29 [data-sy-radio][value="rent"]'); await pg.fill('#syAct29 textarea', 'Cheaper to start');
  await pg.click('#syAct30 summary'); await pg.waitForTimeout(150);
  const f30 = (p, v) => pg.fill(`#syAct30 [data-sy-path="${p}"]`, v);
  const cv = { bld: '0', conv: '0', mach: '28000', furn: '2000', stock: '0', lic: '600', mkt: '200', sal: '7700', rent: '8000', elec: '200', cont: '5000' };
  for (const k of Object.keys(cv)) await f30('plan.cap.' + k, cv[k]);
  await f30('plan.cap.x0.name', 'Environmental fee'); await f30('plan.cap.x0.v', '600');
  rec('Start-up capital', 'CGR: investments 30,000; working capital 22,300; total 52,300', await o(30, 'cap_inv') === '30,000' && await o(30, 'cap_wc') === '22,300' && await o(30, 'cap_total') === '52,300', [await o(30, 'cap_inv'), await o(30, 'cap_wc'), await o(30, 'cap_total')].join());
  // Part XII
  await go(pg, 'p12');
  await pg.click('#syAct31 summary'); const ck = await pg.$$('#syAct31 input[type=checkbox]'); await ck[1].check();
  await pg.click('#syAct32 summary'); await pg.waitForTimeout(200);
  const f32 = (p, v) => pg.fill(`#syAct32 [data-sy-path="${p}"]`, v);
  rec('Sources', 'Required capital pulled from Activity 30 (52,300); message says missing before entries', await o(32, 'src_req') === '52,300' && /52,300/.test(await o(32, 'src_msg')), await o(32, 'src_msg'));
  await f32('plan.src.equity', '42300'); await f32('plan.src.o0.name', 'Soft loan from family'); await f32('plan.src.o0.amt', '10000');
  rec('Sources', 'Equity 42,300 + loan 10,000 = 52,300 matches the required amount', await o(32, 'src_total') === '52,300' && /exactly/.test(await o(32, 'src_msg')), await o(32, 'src_msg'));
  await f32('plan.loan.t.r0.c3', '1000'); await f32('plan.loan.t.r1.c3', '1000'); await f32('plan.loan.t.r0.c5', '50');
  rec('Loan schedule', 'Column totals computed (instalment 2,000; insurance 50)', await o(32, 'ln3') === '2,000' && await o(32, 'ln5') === '50');
  await pg.waitForTimeout(700);
  const st = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY); const txt = JSON.stringify(st);
  rec('Storage', 'Inputs stored under plan.fin / plan.cap / plan.src / plan.loan / activities; no computed values', st.plan.fin.p0.price === '9' && st.plan.fin.cash.open === '15000' && st.plan.cap.mach === '28000' && st.plan.src.equity === '42300' && st.plan.loan.t.r0.c3 === '1000' && st.activities.a29.choice === 'rent' && st.activities.a28.f.i0.v === 'imp' && !/51,748|52,300|13,164|2,990/.test(txt));
  await pg.reload(); await pg.waitForTimeout(1200); await openSyb(pg); await lang(pg, 'en'); await go(pg, 'p10'); await pg.click('#syAct26 summary'); await pg.waitForTimeout(300);
  rec('Reload', 'Plans recalculated from saved inputs', await o(26, 'ts_0') === '51,748' && await o(26, 'np_0') === '4,200');
  await go(pg, 'p12'); await pg.click('#syAct32 summary'); await pg.waitForTimeout(200);
  rec('Reload', 'Sources recalculated from saved capital and sources', await o(32, 'src_req') === '52,300' && await o(32, 'src_total') === '52,300');
  rec('Protection', 'Every learner field in Parts X–XII has translate=no and data-user-text', await pg.evaluate(() => [...document.querySelectorAll('#sybRoot textarea, #sybRoot input[type=text], #sybRoot input[data-sy-num]')].every((f) => f.getAttribute('translate') === 'no' && f.hasAttribute('data-user-text'))));
  await lang(pg, 'ar'); await go(pg, 'p10'); await pg.click('#syAct26 summary'); await pg.waitForTimeout(300);
  rec('Arabic', 'RTL; Arabic headings; plans still calculated', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /خطة المبيعات/.test(document.querySelector('#syAct26').textContent) && /ترجمة أولية/.test(document.querySelector('#sybRoot').textContent)) && (await o(26, 'ts_0')).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٬,]/g, '') === '51748');
  await pg.setViewportSize({ width: 390, height: 800 });
  for (const id of ['p10', 'p11', 'p12']) { await go(pg, id); rec('Mobile', id + ': no horizontal page overflow at 390px', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)); }
  rec('Console', 'No page errors', errs.length === 0, errs.join(' | ').slice(0, 200));
  await pg.setViewportSize({ width: 1280, height: 900 });
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f); process.exit(f ? 1 : 0);
})();
