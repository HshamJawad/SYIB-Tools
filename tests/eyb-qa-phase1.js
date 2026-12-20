/* EYB QA – Phase 1 (foundation, About EYB, Chapter 1 exercises, backup/restore/erase). Run: node tests/eyb-qa-phase1.js (Playwright + Chrome + http.server 8123) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const KEY = 'siyb.eyb.v1';
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
async function openEyb(pg) {
  const vis = await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="eyb"]'); return !!h && h.offsetParent !== null; });
  if (!vis) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="eyb"]').click());
  await pg.waitForFunction(() => window.SIYBEyb && document.querySelector('#eybRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBEyb.open(x), id); await pg.waitForTimeout(200); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600); } };
(async () => {
  const W = {}; new Function('window', read('src/modules/eyb-data.js') + '; return 0')(W);
  const SECS = W.SIYB_EYB_DATA.SECTIONS;
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200);
  await pg.evaluate((k) => { localStorage.removeItem(k); localStorage.setItem('siyb.other.module', 'keep-me'); }, KEY);
  // registry / packaging
  const order = await pg.evaluate(() => SIYBModules.list().map((m) => m.id));
  rec('Registry', 'EYB is registered last before Help', order[order.length - 1] === 'help' && order[order.length - 2] === 'eyb', order.join(','));
  const sw = read('service-worker.js'); const ix = read('index.html');
  rec('Packaging', 'Stylesheet and five scripts cached; version 0.60.0 consistent', ['./styles/eyb.css'].concat(['eyb-store', 'eyb-data', 'eyb-content-p1', 'eyb-activities-p1', 'eyb'].map((f) => './src/modules/' + f + '.js')).every((f) => sw.includes('"' + f + '"')) && /v0\.60\.0/.test(sw) && /eyb\.css\?v=0\.60\.0/.test(ix));
  rec('Structure', 'Introduction + Chapters 1–6 + summary; intro and Chapters 1–6 ready after Phase 6', SECS.length === 8 && SECS.filter((s) => s.ready).map((s) => s.id).join() === 'intro,c1,c2,c3,c4,c5,c6');
  await openEyb(pg); await lang(pg, 'en'); await go(pg, 'home');
  rec('Sidebar', 'EYB sub-menu lists home plus every section', await pg.evaluate((n) => document.querySelectorAll('[data-nav-group="eyb"] [data-nav-item^="eyb-"]').length === n, SECS.length + 1));
  rec('Home', 'Overview shows 8 cards, My data panel and the Help link; heading in English', await pg.evaluate(() => document.querySelectorAll('#eybRoot .ey-card').length === 8 && !!document.querySelector('.ey-data') && !!document.querySelector('[data-welcome-tool="help"]') && /Expand Your Business/.test(document.getElementById('workspaceTitle').textContent)));
  rec('Store', 'Browsing creates no record', await pg.evaluate((k) => localStorage.getItem(k) === null, KEY));
  await go(pg, 'sum');
  rec('Placeholder', 'Later chapters show contents and the phase they arrive in', await pg.evaluate(() => /phase 7/.test(document.querySelector('.ey-placeholder').textContent) && document.querySelectorAll('.ey-topics li').length === 2));
  await go(pg, 'intro');
  rec('Intro', 'About EYB renders sections and the delivery road map', await pg.evaluate(() => document.querySelectorAll('#eybRoot .ey-h2').length >= 4 && document.querySelectorAll('.ey-flow li').length === 6));
  await go(pg, 'c1');
  rec('Chapter 1', 'Three subsections, four exercises, summary, MJI case tables', await pg.evaluate(() => [...document.querySelectorAll('.ey-h2')].filter((h) => /^1\.[123]/.test(h.textContent)).length === 3 && document.querySelectorAll('details.ey-act').length === 4 && !!document.querySelector('.ey-summary') && document.querySelectorAll('.ey-ex table').length >= 3));
  // exercise 1
  await pg.click('#eyAct1 summary');
  await pg.fill('#eyAct1 [data-ey-path="activities.e1.purpose"]', 'خدمة زبائننا'); await pg.fill('#eyAct1 [data-ey-path="activities.e1.vision"]', 'To be the best'); await pg.waitForTimeout(700);
  rec('Exercise 1', 'Entries are stored under activities.e1 and marked as user text', await pg.evaluate((k) => { const d = JSON.parse(localStorage.getItem(k)); const f = document.querySelector('#eyAct1 [data-ey-path="activities.e1.purpose"]'); return d.activities.e1.purpose === 'خدمة زبائننا' && d.activities.e1.vision === 'To be the best' && f.getAttribute('translate') === 'no' && f.hasAttribute('data-user-text'); }, KEY));
  // exercise 2 grid
  await pg.click('#eyAct2 summary');
  const rows0 = await pg.evaluate(() => document.querySelectorAll('#eyAct2 tbody tr').length);
  await pg.fill('#eyAct2 [data-ey-path="activities.e2.obj.r0.c0"]', 'High profits'); await pg.fill('#eyAct2 [data-ey-path="activities.e2.obj.r0.c1"]', 'Financial');
  for (let i = 0; i < 5; i++) { await pg.click('#eyAct2 [data-act="eyx-addrow"]').catch(() => {}); await pg.click('#eyAct2 summary').catch(() => {}); await pg.waitForTimeout(50); }
  await pg.evaluate(() => { const d = document.querySelector('#eyAct2'); if (d && !d.open) d.open = true; });
  const rows1 = await pg.evaluate(() => document.querySelectorAll('#eyAct2 tbody tr').length);
  rec('Exercise 2', 'Grid starts with 12 rows, grows to the 15-row limit and keeps the typed values', rows0 === 12 && rows1 === 15 && await pg.evaluate(() => document.querySelector('#eyAct2 [data-ey-path="activities.e2.obj.r0.c0"]').value === 'High profits'), rows0 + '/' + rows1);
  // exercise 3/4 present with expected columns
  await go(pg, 'c1'); await pg.click('#eyAct3 summary');
  rec('Exercise 3', 'Measures grid has Objective, Measure and five yearly targets', await pg.evaluate(() => document.querySelectorAll('#eyAct3 thead th').length === 7));
  await pg.fill('#eyAct3 [data-ey-path="activities.e3.meas.r0.c1"]', 'Net profit margin %'); await pg.fill('#eyAct3 [data-ey-path="activities.e3.meas.r0.c2"]', '4');
  await go(pg, 'c1'); await pg.click('#eyAct4 summary');
  rec('Exercise 4', 'Threshold grid has 7 columns and the gap question', await pg.evaluate(() => document.querySelectorAll('#eyAct4 thead th').length === 7 && !!document.querySelector('#eyAct4 [data-ey-path="activities.e4.gap"]')));
  await pg.waitForTimeout(700);
  // persistence across reload
  await pg.reload(); await pg.waitForTimeout(1200); await openEyb(pg); await go(pg, 'c1'); await pg.click('#eyAct1 summary');
  rec('Persistence', 'Entries survive a reload', await pg.evaluate(() => document.querySelector('#eyAct1 [data-ey-path="activities.e1.vision"]').value === 'To be the best'));
  await go(pg, 'c1'); await pg.click('#eyAct3 summary');
  rec('Persistence', 'Grid values survive a reload', await pg.evaluate(() => document.querySelector('#eyAct3 [data-ey-path="activities.e3.meas.r0.c1"]').value === 'Net profit margin %'));
  // language
  await lang(pg, 'ar'); await go(pg, 'c1');
  rec('Arabic', 'Arabic page is RTL with Arabic chapter title and no untranslated placeholders', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /لماذا أنا في العمل/.test(document.querySelector('#eybRoot h2').textContent) && !/undefined|\[object/.test(document.getElementById('eybRoot').innerText)));
  await lang(pg, 'en'); await go(pg, 'home');
  // export / erase / restore
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-act="eyx-export"]')]);
  const txt = fs.readFileSync(await dl.path(), 'utf8'); const j = JSON.parse(txt);
  rec('Export', 'Backup file has format, module id and only learner entries', /^siyb-eyb-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()) && j.format === 'siyb-tools.eyb.backup' && j.data.moduleId === 'eyb' && !!j.data.activities.e1 && !j.data.plan);
  let mode = 'ok'; pg.on('dialog', async (d) => { if (d.type() === 'confirm') return d.accept(); return mode === 'wrong' ? d.accept('no') : d.accept('ERASE'); });
  mode = 'wrong'; await pg.click('[data-act="eyx-erase"]'); await pg.waitForTimeout(200);
  rec('Erase', 'Wrong confirmation word keeps the data', await pg.evaluate((k) => !!localStorage.getItem(k), KEY));
  mode = 'ok'; await pg.click('[data-act="eyx-erase"]'); await pg.waitForTimeout(300);
  rec('Erase', 'Correct word erases EYB only', await pg.evaluate((k) => localStorage.getItem(k) === null && localStorage.getItem('siyb.other.module') === 'keep-me', KEY));
  const bk = '/tmp/eyb-test-backup.json'; fs.writeFileSync(bk, txt); await go(pg, 'home');
  const [fc] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('[data-act="eyx-import"]')]); await fc.setFiles(bk); await pg.waitForTimeout(700);
  rec('Restore', 'Valid backup restores the entries', await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.e1.vision === 'To be the best', KEY));
  fs.writeFileSync('/tmp/eyb-other.json', JSON.stringify({ format: 'siyb-tools.syb.backup', data: {} })); await go(pg, 'home');
  const [f2] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('[data-act="eyx-import"]')]); await f2.setFiles('/tmp/eyb-other.json'); await pg.waitForTimeout(400);
  rec('Restore', 'A backup of another module is rejected and data kept', await pg.evaluate((k) => /not an Expand Your Business/.test(document.getElementById('eyDataMsg').textContent) && !!JSON.parse(localStorage.getItem(k)).activities.e1, KEY));
  // help + isolation
  await pg.evaluate(() => document.querySelector('[data-tool-head="help"]').click()); await pg.waitForFunction(() => window.SIYBHelp && document.querySelector('#helpRoot'));
  rec('Help', 'Help states the EYB copyright (ILO 2012), no CC licence and the unofficial Arabic translation', await pg.evaluate(() => { const t = document.getElementById('helpRoot').innerText; return /Expand Your Business: A training manual/.test(t) && /2012/.test(t) && /not under the Creative Commons/.test(t) && /unofficial preliminary translation/.test(t); }));
  rec('Isolation', 'Other modules\' storage untouched; no page errors', await pg.evaluate(() => localStorage.getItem('siyb.other.module') === 'keep-me') && errs.length === 0, errs.join(' | '));
  await browser.close();
  const bad = results.filter((r) => !r.p);
  results.forEach((r) => console.log((r.p ? 'PASS' : 'FAIL') + ' [' + r.a + '] ' + r.n + (r.p ? '' : ' — ' + r.note)));
  console.log('PASSED ' + (results.length - bad.length) + ' FAILED ' + bad.length);
  process.exit(bad.length ? 1 : 0);
})();
