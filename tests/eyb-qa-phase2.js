/* EYB QA – Phase 2 (Chapter 2: growth potential; Exercises 5–15; ratios, checklist and matrix widgets). Run: node tests/eyb-qa-phase2.js */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html'; const KEY = 'siyb.eyb.v1';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const pg = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  const sw = read('service-worker.js'); const reg = read('src/modules/registry.js');
  rec('Packaging', 'Phase 2 scripts registered and cached; version 0.60.0', ['eyb-content-p2', 'eyb-activities-p2'].every((f) => sw.includes('"./src/modules/' + f + '.js"') && reg.includes('src/modules/' + f + '.js')) && /v0\.60\.0/.test(sw));
  await pg.evaluate(() => document.querySelector('[data-tool-head="eyb"]').click()); await pg.waitForFunction(() => window.SIYBEyb && document.querySelector('#eybRoot'));
  const lang = async (l) => { const c = await pg.evaluate(() => document.documentElement.lang); if ((c === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600); } };
  await lang('en'); await pg.evaluate(() => SIYBEyb.open('c2')); await pg.waitForTimeout(250);
  rec('Chapter 2', 'Three subsections, eleven exercises (5–15), summary, MJI examples', await pg.evaluate(() => [...document.querySelectorAll('.ey-h2')].filter((h) => /^2\.[123]/.test(h.textContent)).length === 3 && [...document.querySelectorAll('details.ey-act')].map((d) => d.dataset.n).join() === '5,6,7,8,9,10,11,12,13,14,15' && !!document.querySelector('.ey-summary') && document.querySelectorAll('.ey-ex').length >= 4));
  rec('Home', 'Overview still shows 8 cards', await pg.evaluate(() => { SIYBEyb.open('home'); const c = [...document.querySelectorAll('.ey-card')]; return c.length === 8; }));
  await pg.evaluate(() => SIYBEyb.open('c2')); await pg.waitForTimeout(200);
  // E6 grid persists
  await pg.click('#eyAct6 summary'); await pg.fill('#eyAct6 [data-ey-path="activities.e6.seg.r0.c0"]', 'Hotels'); await pg.fill('#eyAct6 [data-ey-path="activities.e6.product"]', 'Orange juice'); await pg.waitForTimeout(600);
  rec('Exercise 6', 'Segmentation grid (6 columns, 5→10 rows) stores entries', await pg.evaluate((k) => { const d = JSON.parse(localStorage.getItem(k)).activities.e6; return d.seg.r0.c0 === 'Hotels' && d.product === 'Orange juice' && document.querySelectorAll('#eyAct6 thead th').length === 6 && document.querySelectorAll('#eyAct6 tbody tr').length === 5; }, KEY));
  // E10 ratios
  await pg.click('#eyAct10 summary');
  const set = { ebit: '169', assets: '1000', np: '40', sales: '1000', pat: '39', equity: '200', debt: '320', ca: '400', cl: '200' };
  for (const [k, v] of Object.entries(set)) await pg.fill(`#eyAct10 [data-ey-path="activities.e10.${k}"]`, v);
  await pg.waitForTimeout(500);
  const r = await pg.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-ey-ratio]')].map((o) => [o.dataset.eyRatio, o.textContent])));
  rec('Ratios', 'ROA 16.9, NPM 4, ROE 19.5, debt/assets 0.32, current ratio 2 computed', r.roa === '16.9' && r.npm === '4' && r.roe === '19.5' && r.da === '0.32' && r.cr === '2', JSON.stringify(r));
  rec('Ratios', 'Current ratio 2 gets the inefficient-assets note; display values are not stored', await pg.evaluate((k) => /Around|Above 2/.test(document.querySelector('[data-ey-ratio-note="cr"]').textContent) && !JSON.stringify(JSON.parse(localStorage.getItem(k))).includes('16.9'), KEY));
  await pg.fill('#eyAct10 [data-ey-path="activities.e10.cl"]', '0'); await pg.waitForTimeout(300);
  rec('Ratios', 'Division by zero shows blank, not Infinity/NaN', await pg.evaluate(() => document.querySelector('[data-ey-ratio="cr"]').textContent === ''));
  // E11 checklist
  await pg.click('#eyAct11 summary');
  const n11 = await pg.evaluate(() => document.querySelectorAll('#eyAct11 tbody tr:not(.ey-grouprow)').length);
  await pg.check('#eyAct11 input[name="eyr-activities.e11.fin0"][value="up"]'); await pg.check('#eyAct11 input[name="eyr-activities.e11.fin1"][value="down"]'); await pg.waitForTimeout(500);
  rec('Exercise 11', 'Checklist has 35 areas; ratings stored as up/avg/down', n11 === 35 && await pg.evaluate((k) => { const d = JSON.parse(localStorage.getItem(k)).activities.e11; return d.fin0 === 'up' && d.fin1 === 'down'; }, KEY), String(n11));
  // E14 matrix
  await pg.click('#eyAct14 summary');
  await pg.fill('#eyAct14 [data-ey-path="activities.e14.pos.r0.name"]', 'Orange juice');
  await pg.check('#eyAct14 input[name="eyr-activities.e14.pos.r0.att"][value="hi"]'); await pg.check('#eyAct14 input[name="eyr-activities.e14.pos.r0.cmp"][value="hi"]');
  await pg.fill('#eyAct14 [data-ey-path="activities.e14.pos.r1.name"]', 'Pineapple');
  await pg.check('#eyAct14 input[name="eyr-activities.e14.pos.r1.att"][value="lo"]'); await pg.check('#eyAct14 input[name="eyr-activities.e14.pos.r1.cmp"][value="mid"]');
  await pg.fill('#eyAct14 [data-ey-path="activities.e14.pos.r2.name"]', 'Jam');
  await pg.check('#eyAct14 input[name="eyr-activities.e14.pos.r2.att"][value="mid"]'); await pg.check('#eyAct14 input[name="eyr-activities.e14.pos.r2.cmp"][value="mid"]');
  await pg.waitForTimeout(400);
  const pos = await pg.evaluate(() => [...document.querySelectorAll('[data-ey-pos]')].slice(0, 3).map((o) => o.textContent));
  rec('Matrix', 'High/high = invest-grow; low/medium = harvest-divest; medium/medium = selective', pos[0] === 'Invest / grow' && pos[1] === 'Harvest / divest' && pos[2] === 'Selective investment', pos.join('|'));
  // persistence + Arabic
  await pg.reload(); await pg.waitForTimeout(1200); await pg.evaluate(() => document.querySelector('[data-tool-head="eyb"]').click()); await pg.waitForFunction(() => window.SIYBEyb); await pg.evaluate(() => SIYBEyb.open('c2')); await pg.waitForTimeout(250); await pg.click('#eyAct14 summary');
  rec('Persistence', 'Matrix entries and computed position survive reload', await pg.evaluate(() => document.querySelector('[data-ey-pos="activities.e14.pos.r0"]').textContent === 'Invest / grow' && document.querySelector('#eyAct14 [data-ey-path="activities.e14.pos.r0.name"]').value === 'Orange juice'));
  await lang('ar'); await pg.evaluate(() => SIYBEyb.open('c2')); await pg.waitForTimeout(250);
  rec('Arabic', 'Arabic chapter title, RTL, no raw placeholders in text', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /ما إمكانات نمو مشروعي/.test(document.querySelector('#eybRoot h2').textContent) && !/undefined|\[object|NaN/.test(document.getElementById('eybRoot').innerText)));
  await pg.click('#eyAct10 summary');
  rec('Arabic', 'Ratio results use Arabic notes', await pg.evaluate(() => [...document.querySelectorAll('[data-ey-ratio-note]')].every((n) => !/[A-Za-z]{4}/.test(n.textContent))));
  rec('Isolation', 'No page errors', errs.length === 0, errs.join(' | '));
  await browser.close();
  const bad = results.filter((x) => !x.p); results.forEach((x) => console.log((x.p ? 'PASS' : 'FAIL') + ' [' + x.a + '] ' + x.n + (x.p ? '' : ' — ' + x.note)));
  console.log('PASSED ' + (results.length - bad.length) + ' FAILED ' + bad.length); process.exit(bad.length ? 1 : 0);
})();
