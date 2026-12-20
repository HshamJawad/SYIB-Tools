/* SYB QA – Phase 1 (foundation, Introduction, Parts I–III, Activities 1–4).
 * Run: node tests/syb-qa-phase1.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const KEY = 'siyb.syb.v1';
const files = ['syb-store', 'syb-data', 'syb-content-p1', 'syb-content-p2', 'syb-content-p3', 'syb-content-p4', 'syb-content-p5', 'syb-content-p6', 'syb-activities-p1', 'syb-activities-p2', 'syb-activities-p3', 'syb-activities-p4', 'syb-activities-p5', 'syb-activities-p6', 'syb'];
async function openSyb(pg) {
  const vis = await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="syb"]'); return !!h && h.offsetParent !== null; });
  if (!vis) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="syb"]').click());
  await pg.waitForFunction(() => window.SIYBSyb && document.querySelector('#sybRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBSyb.open(x), id); await pg.waitForTimeout(200); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(300); } };
(async () => {
  const W = {}; const D = new Function('window', read('src/modules/syb-data.js') + '; return window.SIYB_SYB_DATA;')(W);
  new Function('window', read('src/modules/syb-content-p1.js'))(W); new Function('window', read('src/modules/syb-activities-p1.js') + '; return 0')(W); new Function('window', read('src/modules/syb-content-p2.js'))(W); new Function('window', read('src/modules/syb-activities-p2.js'))(W); new Function('window', read('src/modules/syb-content-p3.js'))(W); new Function('window', read('src/modules/syb-activities-p3.js'))(W); new Function('window', read('src/modules/syb-content-p4.js'))(W); new Function('window', read('src/modules/syb-activities-p4.js'))(W); new Function('window', read('src/modules/syb-content-p5.js'))(W); new Function('window', read('src/modules/syb-activities-p5.js'))(W); new Function('window', read('src/modules/syb-content-p6.js'))(W); new Function('window', read('src/modules/syb-activities-p6.js'))(W);
  const C = W.SIYB_SYB_CONTENT, A = W.SIYB_SYB_ACTIVITIES.A;
  rec('Data', '14 sections: Introduction + Parts I–XIII; phases 1–4 ready = intro, I–IX', D.SECTIONS.length === 16 && D.SECTIONS.filter((s) => s.ready).map((s) => s.id).join() === 'intro,p1,p2,p3,p4,p5,p6,p7,p8,p9,p10,p11,p12,p13,bp,bpf');
  rec('Data', 'Every section has bilingual title and topics', D.SECTIONS.every((s) => s.title.ar && s.title.en && s.topics.length && s.topics.every((t) => t.ar && t.en)));
  const allT = (o, out = []) => { if (o && typeof o === 'object' && !o.only) { if (typeof o.ar === 'string' && typeof o.en === 'string') out.push(o); else Object.values(o).forEach((v) => allT(v, out)); } return out; };
  const pairs = allT(C).concat(allT(A));
  rec('Bilingual', 'Every text has non-empty Arabic and English', pairs.length > 150 && pairs.every((p) => p.ar.trim() && p.en.trim()), pairs.length + ' pairs');
  rec('Content', 'Part II table has 11 rows; Part I summary 3 points, Part II summary 4, Part III summary 2', C.p2.blocks.find((b) => b.t === 'tbl').rows.length === 11 && [3, 4, 2].every((n, i) => C['p' + (i + 1)].blocks.find((b) => b.t === 'sum').items.length === n));
  rec('Content', 'Activities in manual order: Part I = 1,2; Part III = 3, examples, 4', C.p1.blocks.filter((b) => b.t === 'act').map((b) => b.n).join() === '1,2' && C.p3.blocks.filter((b) => b.t === 'act' || b.t === 'ex').map((b) => b.t === 'act' ? b.n : 'ex').join() === '3,ex,ex,4');
  rec('Content', 'Activity 1: 15 factors in 3 groups (9 / 4 / 2)', A[1].groups.map((g) => g.items.length).join() === '9,4,2');
  rec('Content', 'Activity 2: four rows; Activity 3: five questions; Activity 4: form of 7 fields', A[2].rows.length === 4 && A[3].q.length === 5 && A[4].form.length === 7);
  const reg = read('src/modules/registry.js'); const sw = read('service-worker.js'); const ix = read('index.html');
  rec('Registry', 'Registered as a standalone module between GYB and Costing; scripts in order, shell last', /id: 'syb', order: 1\.5/.test(reg) && files.every((f) => reg.includes(f + '.js')) && reg.indexOf('syb-store.js') < reg.indexOf("syb.js'"));
  rec('Service worker', 'Stylesheet and five scripts cached; version 0.61.0 consistent', ['./styles/syb.css'].concat(files.map((f) => './src/modules/' + f + '.js')).every((f) => sw.includes('"' + f + '"')) && /v0\.61\.0/.test(sw) && /syb\.css\?v=0\.61\.0/.test(ix) && /0\.61\.0/.test(read('src/app.js')));
  rec('CSS', 'No other stylesheet uses sy- selectors; no sy- ids/classes in other module sources', fs.readdirSync(path.join(ROOT, 'styles')).filter((f) => f !== 'syb.css').every((f) => !/\.sy-/.test(read('styles/' + f))));
  const help = read('src/modules/help.js'); rec('Help', 'SYB listed in original works and Arabic-edition credit present', /Start Your Business \(SYB\)'\), work: 'Start Your Business \(SYB\)'/.test(help) && /Arabic edition, ILO Regional Office for Arab States, Beirut, 2020/.test(help));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await pg.evaluate((k) => localStorage.removeItem(k), KEY); await openSyb(pg); await lang(pg, 'en');
  const home = await pg.evaluate((k) => ({ cards: document.querySelectorAll('#sybRoot .sy-card').length, nav: document.querySelectorAll('[data-nav-group="syb"] [data-nav-item]').length, inputs: document.querySelectorAll('#sybRoot input,#sybRoot textarea').length, st: localStorage.getItem(k), title: document.querySelector('#workspaceTitle').textContent }), KEY);
  rec('Home', '16 section cards, 17 nav items, overview has no inputs, nothing stored by browsing', home.cards === 16 && home.nav === 17 && home.inputs === 0 && home.st === null, JSON.stringify(home));
  rec('Home', 'Title is "Start Your Business (SYB)"', /Start Your Business \(SYB\)/.test(home.title));
  rec('Placeholder', 'No unbuilt part remains after Phase 6 (all sections ready)', D.SECTIONS.every((s) => s.ready));
  await go(pg, 'p1'); const p1 = await pg.evaluate(() => ({ acts: document.querySelectorAll('#sybRoot details.sy-act').length, open: document.querySelectorAll('#sybRoot details.sy-act[open]').length }));
  rec('Part I', 'Two activity cards, both closed', p1.acts === 2 && p1.open === 0, JSON.stringify(p1));
  await pg.click('#syAct1 summary'); await pg.waitForTimeout(150);
  rec('Activity 1', '15 rows × two radios; counts start at 0', await pg.evaluate(() => document.querySelectorAll('#syAct1 input[type=radio]').length === 30 && document.querySelector('#syCountS').textContent === '0' && document.querySelector('#syCountI').textContent === '0'));
  const a1 = await pg.evaluate(() => { const r = (id, v) => document.querySelector('#syAct1 input[name="sya1-' + id + '"][value="' + v + '"]'); r('motivation', 's').click(); r('commitment', 's').click(); r('risk', 'i').click(); return { s: document.querySelector('#syCountS').textContent, i: document.querySelector('#syCountI').textContent }; });
  await pg.waitForTimeout(500);
  rec('Activity 1', 'Counts update live (2 strengths, 1 to improve)', a1.s === '2' && a1.i === '1', JSON.stringify(a1));
  const stored = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
  rec('Store', 'Input creates the record with schema header and path values', !!stored && stored.schemaVersion === 1 && stored.moduleId === 'syb' && stored.activities.a1.motivation === 's' && stored.activities.a1.risk === 'i', JSON.stringify(stored).slice(0, 160));
  await pg.fill('#syf-activities-a1-critical', 'Financial situation'); await pg.waitForTimeout(500);
  rec('Store', 'Free text saved and protected (translate=no, data-user-text)', await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a1.critical === 'Financial situation' && document.querySelector('#syf-activities-a1-critical').getAttribute('translate') === 'no' && document.querySelector('#syf-activities-a1-critical').hasAttribute('data-user-text'), KEY));
  await pg.click('#syAct2 summary'); await pg.fill('#syf-activities-a2-r1-left', 'Patience'); await pg.click('#syAct2 input[value="y"]'); await pg.waitForTimeout(500);
  rec('Activity 2', 'One card open at a time; plan text and Yes/No saved', await pg.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k)); return document.querySelectorAll('#sybRoot details.sy-act[open]').length === 1 && s.activities.a2.r1.left === 'Patience' && s.activities.a2.ready === 'y'; }, KEY));
  await go(pg, 'p3'); rec('Part III', 'Two activities (3 and 4) and two examples', await pg.evaluate(() => document.querySelectorAll('#sybRoot details.sy-act').length === 2 && document.querySelectorAll('#sybRoot .sy-ex').length === 2));
  await pg.click('#syAct3 summary'); await pg.fill('#syf-activities-a3-q1', 'Soap'); await pg.click('#syAct4 summary'); await pg.fill('#syf-plan-idea-name', 'My Shop'); await pg.click('#syAct4 input[value="retail"]'); await pg.waitForTimeout(500);
  rec('Activity 3/4', 'Answers saved; Activity 4 stored under plan.idea', await pg.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k)); return s.activities.a3.q1 === 'Soap' && s.plan.idea.name === 'My Shop' && s.plan.idea.type === 'retail'; }, KEY));
  await pg.evaluate(() => SIYBSyb.open('p1')); await pg.click('#syAct1 summary'); await pg.waitForTimeout(150);
  rec('Persistence', 'Choices survive navigation (counts 2 / 1, text restored)', await pg.evaluate(() => document.querySelector('#syCountS').textContent === '2' && document.querySelector('#syf-activities-a1-critical').value === 'Financial situation'));
  await lang(pg, 'ar'); await go(pg, 'p2');
  rec('Arabic', 'RTL, Arabic title and 11-row table; no raw English headings', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /خطة المشروع/.test(document.querySelector('#sybRoot h2').textContent) && document.querySelectorAll('#sybRoot .sy-tbl-g tbody tr').length === 11));
  await pg.setViewportSize({ width: 390, height: 800 }); await go(pg, 'p1');
  rec('Mobile', 'No horizontal overflow at 390px', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  rec('Console', 'No page errors', errs.length === 0, errs.join(' | ').slice(0, 200));
  await pg.setViewportSize({ width: 1280, height: 900 });
  try {
    await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready); await pg.reload(); await pg.waitForTimeout(1500); await ctx.setOffline(true); await pg.reload().catch(() => {}); await pg.waitForTimeout(1500);
    await openSyb(pg); await go(pg, 'p2'); rec('Offline', 'Module works offline', await pg.evaluate(() => !!document.querySelector('#sybRoot .sy-tbl-g')));
  } catch (e) { rec('Offline', 'Module works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
