/* SYB QA – Phase 4 (Part IX, Costing, Activities 24–25).
 * Run: node tests/syb-qa-phase4.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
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
  ['syb-content-p4', 'syb-activities-p4'].forEach((f) => new Function('window', read('src/modules/' + f + '.js'))(W));
  const C = W.SIYB_SYB_CONTENT, A = W.SIYB_SYB_ACTIVITIES.A, D = W.SIYB_SYB_DATA;
  rec('Content', 'Part IX has activities 24 and 25 and a 5-point summary', C.p9.blocks.filter((b) => b.t === 'act').map((b) => b.n).join() === '24,25' && C.p9.blocks.find((b) => b.t === 'sum').items.length === 5);
  rec('Data', 'Part IX ready with acts 24–25; Part X still a placeholder', D.SECTIONS.find((s) => s.id === 'p9').ready && D.SECTIONS.find((s) => s.id === 'p9').acts.join() === '24,25' && !D.SECTIONS.find((s) => s.id === 'p10').ready);
  const n = (v) => Number(String(v).replace(/[$,]/g, ''));
  const et = C.p9.blocks.filter((b) => b.t === 'etbl'); const en = (i) => et[i].d.en.rows;
  const org = en(0), organic = en(4), dep = en(2), tv = en(3), mp = en(6);
  rec('Content', 'Super Organic variable cost adds up (6.05); each row = price × quantity', Math.abs(org.slice(0, 4).reduce((t, r) => t + n(r[3]), 0) - n(org[4][3])) < 0.001 && n(org[4][3]) === 6.05);
  rec('Content', 'Organic compost adds up (10; fixed 2.5; total 12.5)', Math.abs(organic.slice(0, 4).reduce((t, r) => t + n(r[3]), 0) - 10) < 0.001 && n(organic[6][3]) === 12.5);
  rec('Content', 'Depreciation example: (4,000 + 2,000) / 12 = 500', n(dep[0][3]) + n(dep[1][3]) === n(dep[2][3]) && n(dep[2][3]) / 12 === n(dep[3][3]));
  rec('Content', 'Total Variable Cost: 2,000 × 6.05 + 2,400 × 10 = 36,100', 2000 * 6.05 + 2400 * 10 === 36100 && n(tv[2][3]) === 36100);
  rec('Content', 'CGR fixed costs: listed items + other = 8,964', (() => { const r = et[1].d.en.rows; return r.slice(0, 6).reduce((t, x) => t + n(x[1]), 0) === n(r[6][1]); })());
  rec('Content', 'Tosama: purchases total 15,334 and fixed costs 3,452; product costs per the manual', (() => { const f = et[5].d.en.rows; const p = mp; return f.slice(0, 4).reduce((t, x) => t + n(x[1]), 0) === n(f[4][1]) && Math.abs(p.slice(0, 4).reduce((t, x) => t + n(x[3]), 0) - 15334) < 1 && et[7].d.en.rows.every((r) => Math.abs(n(r[1]) + n(r[2]) - n(r[3])) < 0.011); })());
  rec('Content', 'Part IX flagged as preliminary Arabic translation', /ترجمة أولية/.test(C.p9.blocks[0].x.ar) && /preliminary translation/.test(C.p9.blocks[0].x.en));
  const sw = read('service-worker.js'); const reg = read('src/modules/registry.js');
  rec('PWA', 'Phase 4 files in registry and service worker', ['syb-content-p4', 'syb-activities-p4'].every((f) => sw.includes(f + '.js') && reg.includes(f + '.js')));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await pg.evaluate((k) => localStorage.removeItem(k), KEY); await openSyb(pg); await lang(pg, 'en');
  await go(pg, 'p9');
  const base = await pg.evaluate((k) => ({ cards: document.querySelectorAll('#sybRoot details.sy-act').length, ph: !!document.querySelector('#sybRoot .sy-placeholder'), st: localStorage.getItem(k) }), KEY);
  rec('Part IX', 'Renders with 2 activity cards, no placeholder, nothing stored by reading', base.cards === 2 && !base.ph && base.st === null, JSON.stringify(base));
  await pg.click('#syAct24 summary'); const boxes = await pg.$$('#syAct24 input[type=checkbox]'); await boxes[0].check(); await boxes[2].check(); await pg.click('#syAct24 .sy-ans summary'); await pg.waitForTimeout(600);
  rec('Activity 24', '14 cost rows; ticks saved; suggested answer opens', boxes.length === 14 && await pg.evaluate((k) => { const g = JSON.parse(localStorage.getItem(k)).activities.a24.cls.g0; return g.i0.on === '1' && g.i2.on === '1' && !g.i1; }, KEY) && await pg.evaluate(() => document.querySelector('#syAct24 .sy-ans').open));
  await pg.click('#syAct25 summary'); await pg.waitForTimeout(150);
  const fill = async (path, v) => pg.fill(`#syAct25 [data-sy-path="${path}"]`, v);
  await fill('plan.cost.dep.r0.c0', 'Heating machine'); await fill('plan.cost.dep.r0.c1', '20000'); await fill('plan.cost.dep.r0.c2', '5'); await fill('plan.cost.dep.r1.c1', '10000'); await fill('plan.cost.dep.r1.c2', '5');
  const o = async (k) => pg.evaluate((kk) => document.querySelector(`#syAct25 [data-cost="${kk}"]`).textContent, k);
  rec('Depreciation', 'Per year 4,000 and 2,000; total 6,000; per month 500 (also shown in the Fixed Cost Form)', await o('dy0') === '4,000' && await o('dy1') === '2,000' && await o('depYear') === '6,000' && await o('depMonth') === '500' && await o('depm') === '500');
  await fill('plan.cost.fixed.k4', '3850'); await fill('plan.cost.fixed.k9', '114'); await fill('plan.cost.fixed.k2', '50'); await fill('plan.cost.fixed.k0', '4450');
  rec('Fixed Cost Form', 'Total = inputs + depreciation = 8,964', await o('fixedTotal') === '8,964', await o('fixedTotal'));
  const rows0 = [['0.05', '20'], ['1', '3'], ['0.25', '1'], ['3', '0.6']], rows1 = [['0.05', '40'], ['1', '4'], ['0.4', '1'], ['3', '1.2']];
  for (let r = 0; r < 4; r++) { await fill(`plan.cost.mfg.p0.r${r}.c1`, rows0[r][0]); await fill(`plan.cost.mfg.p0.r${r}.c2`, rows0[r][1]); await fill(`plan.cost.mfg.p1.r${r}.c1`, rows1[r][0]); await fill(`plan.cost.mfg.p1.r${r}.c2`, rows1[r][1]); }
  await fill('plan.cost.mfg.p0.name', 'Super Organic'); await fill('plan.cost.mfg.p0.q', '2000'); await fill('plan.cost.mfg.p1.q', '2400');
  const mf = [await o('m0v'), await o('m1v'), await o('mvTotal'), await o('m0r'), await o('m0x'), await o('m0t'), await o('m1x'), await o('m1t'), await o('m0n')];
  rec('Manufacturer', 'Variable 6.05 / 10; total variable 36,100; ratio 0.25; fixed per item 1.5 / 2.48; total 7.55 / 12.48; name shown in 6.5', mf.join('|') === '6.05|10|36,100|0.25|1.5|7.55|2.48|12.48|Super Organic', mf.join('|'));
  const rr = [['Garden', '1000', '7'], ['Shopping', '333', '5'], ['Veg', '1667', '1.2'], ['Laundry', '667', '7']];
  for (let r = 0; r < 4; r++) { await fill(`plan.cost.retail.r${r}.c0`, rr[r][0]); await fill(`plan.cost.retail.r${r}.c1`, rr[r][1]); await fill(`plan.cost.retail.r${r}.c2`, rr[r][2]); }
  const rt = [await o('rvTotal'), await o('rcharge'), await o('rt1'), await o('rf1'), await o('rtot1'), await o('rn1')];
  rec('Retailer', 'Total variable 15,334.4; charge 58.5%; row totals and per-item costs; names carried to 6.2', rt.join('|') === '15,334.4|58.5%|1,665|2.92|7.92|Shopping', rt.join('|'));
  await pg.waitForTimeout(600);
  const st = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY); const txt = JSON.stringify(st);
  rec('Storage', 'Only inputs stored under plan.cost (no computed values)', st.plan.cost.dep.r0.c1 === '20000' && st.plan.cost.mfg.p0.q === '2000' && st.plan.cost.retail.r1.c2 === '5' && !/8,964|36,100|6\.05/.test(txt));
  await pg.reload(); await pg.waitForTimeout(1200); await openSyb(pg); await lang(pg, 'en'); await go(pg, 'p9'); await pg.click('#syAct25 summary'); await pg.waitForTimeout(300);
  rec('Reload', 'Results are recalculated from the saved inputs', await o('fixedTotal') === '8,964' && await o('mvTotal') === '36,100' && await o('m0n') === 'Super Organic');
  await pg.click('#syAct25 [data-act="syx-addrow"][data-base="plan.cost.dep"]'); await pg.waitForTimeout(300);
  rec('Add row', 'Adding equipment keeps results', await pg.evaluate(() => document.querySelectorAll('#syAct25 table[data-base="plan.cost.dep"] tbody tr[data-i]').length) === 4 && await o('depMonth') === '500');
  rec('Protection', 'Every learner field in Part IX has translate=no and data-user-text', await pg.evaluate(() => [...document.querySelectorAll('#sybRoot textarea, #sybRoot input[type=text]')].every((f) => f.getAttribute('translate') === 'no' && f.hasAttribute('data-user-text'))));
  await lang(pg, 'ar'); await go(pg, 'p9'); await pg.click('#syAct25 summary'); await pg.waitForTimeout(300);
  rec('Arabic', 'RTL; Arabic headings; results still calculated', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /نموذج الاندثار/.test(document.querySelector('#syAct25').textContent)) && (await o('depMonth')).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) === '500');
  await pg.setViewportSize({ width: 390, height: 800 }); await go(pg, 'p9');
  rec('Mobile', 'No horizontal page overflow at 390px', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  rec('Console', 'No page errors', errs.length === 0, errs.join(' | ').slice(0, 200));
  await pg.setViewportSize({ width: 1280, height: 900 });
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f); process.exit(f ? 1 : 0);
})();
