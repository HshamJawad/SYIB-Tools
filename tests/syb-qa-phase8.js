/* SYB QA – Phase 8 (backup / restore / erase) and final QA sweep. Run: node tests/syb-qa-phase8.js (Playwright + Chrome + http.server 8123) */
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
const go = async (pg, id) => { await pg.evaluate((x) => SIYBSyb.open(x), id); await pg.waitForTimeout(200); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600); } };
(async () => {
  const W = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', 'src/modules/syb-data.js'), 'utf8') + '; return 0')(W);
  const IDS = ['home'].concat(W.SIYB_SYB_DATA.SECTIONS.map((s) => s.id));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200);
  await pg.evaluate((k) => { localStorage.removeItem(k); localStorage.setItem('siyb.other.module', 'keep-me'); }, KEY); await openSyb(pg); await lang(pg, 'en'); await go(pg, 'home');
  rec('Panel', 'My data panel on the overview; browsing stored nothing', await pg.evaluate(() => !!document.querySelector('.sy-data [data-act="syx-export"]') && !!document.querySelector('[data-act="syx-import"]') && !!document.querySelector('[data-act="syx-erase"]') && localStorage.getItem('siyb.syb.v1') === null));
  await pg.click('[data-act="syx-export"]'); await pg.waitForTimeout(150);
  rec('Export', 'Empty module: nothing to back up, no file', await pg.evaluate(() => /nothing to back up/.test(document.getElementById('syDataMsg').textContent)));
  // enter data on several pages
  await go(pg, 'p13'); await pg.click('#syAct33 summary'); await pg.click('#syAct33 [data-sy-radio="activities.a33.q1"][value="y"]');
  await go(pg, 'bp'); await pg.click('#syAct35 summary'); await pg.fill('#syAct35 [data-sy-path="plan.exec.name"]', 'City Garbage Recyclers');
  await go(pg, 'p11'); await pg.click('#syAct30 summary'); await pg.fill('#syAct30 [data-sy-path="plan.cap.mach"]', '28000');
  await pg.waitForTimeout(700); await go(pg, 'home');
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-act="syx-export"]')]);
  const file = await dl.path(); const txt = fs.readFileSync(file, 'utf8'); const j = JSON.parse(txt);
  rec('Export', 'Download named siyb-syb-backup-DATE.json with format, module id and only learner inputs', /^siyb-syb-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()) && j.format === 'siyb-tools.syb.backup' && j.data.moduleId === 'syb' && j.data.plan.exec.name === 'City Garbage Recyclers' && j.data.plan.cap.mach === '28000' && j.data.activities.a33.q1 === 'y' && !/siyb\.other/.test(txt));
  // erase: cancel, wrong word, correct word
  let mode = 'cancel'; pg.on('dialog', async (d) => { if (d.type() === 'confirm') return mode === 'cancel' ? d.dismiss() : d.accept(); return mode === 'wrong' ? d.accept('no') : d.accept('ERASE'); });
  await pg.click('[data-act="syx-erase"]'); await pg.waitForTimeout(200);
  rec('Erase', 'Cancelling the confirm keeps the data', await pg.evaluate((k) => !!JSON.parse(localStorage.getItem(k)).plan.exec.name, KEY));
  mode = 'wrong'; await pg.click('[data-act="syx-erase"]'); await pg.waitForTimeout(200);
  rec('Erase', 'Wrong confirmation word keeps the data and says so', await pg.evaluate((k) => !!JSON.parse(localStorage.getItem(k)).plan.exec.name && /Nothing erased/.test(document.getElementById('syDataMsg').textContent), KEY));
  mode = 'ok'; await pg.click('[data-act="syx-erase"]'); await pg.waitForTimeout(300);
  rec('Erase', 'Correct word erases this module only', await pg.evaluate((k) => localStorage.getItem(k) === null && localStorage.getItem('siyb.other.module') === 'keep-me' && /erased/.test(document.getElementById('syDataMsg').textContent), KEY));
  await go(pg, 'bp'); await pg.click('#syAct35 summary');
  rec('Erase', 'Fields are empty after erase', await pg.evaluate(() => document.querySelector('#syAct35 [data-sy-path="plan.exec.name"]').value === ''));
  // restore valid backup via file chooser
  await go(pg, 'home'); const bk = path.join('/tmp', 'syb-test-backup.json'); fs.writeFileSync(bk, txt);
  const [fc] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('[data-act="syx-import"]')]); await fc.setFiles(bk); await pg.waitForTimeout(700);
  rec('Restore', 'Valid backup restores the data into the store', await pg.evaluate((k) => { const d = JSON.parse(localStorage.getItem(k)); return d.plan.exec.name === 'City Garbage Recyclers' && d.plan.cap.mach === '28000' && /imported/.test(document.getElementById('syDataMsg').textContent); }, KEY));
  await go(pg, 'p11'); await pg.click('#syAct30 summary');
  rec('Restore', 'Restored values appear in the activity and totals recalculate', await pg.evaluate(() => document.querySelector('#syAct30 [data-sy-path="plan.cap.mach"]').value === '28000' && document.querySelector('#syAct30 [data-fin="cap_inv"]').textContent === '28,000'));
  // restore over existing data: safety copy
  await go(pg, 'bp'); await pg.click('#syAct35 summary'); await pg.fill('#syAct35 [data-sy-path="plan.exec.name"]', 'Changed'); await pg.waitForTimeout(700); await go(pg, 'home');
  mode = 'ok'; const [fc2] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('[data-act="syx-import"]')]); await fc2.setFiles(bk); await pg.waitForTimeout(700);
  rec('Restore', 'Replacing existing data asks first and keeps a safety copy', await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).plan.exec.name === 'City Garbage Recyclers' && JSON.parse(localStorage.getItem(k + '.beforeImport')).plan.exec.name === 'Changed', KEY));
  // invalid files
  const bad = [['not json', 'x.json', '{nope', /not valid JSON/], ['other module', 'o.json', JSON.stringify({ format: 'siyb-tools.pp.backup', data: {} }), /not a Start Your Business/], ['bad structure', 's.json', JSON.stringify({ format: 'siyb-tools.syb.backup', data: { moduleId: 'syb', schemaVersion: 1, plan: { a: { __proto__: 1, b: { fn: undefined } }, c: [[[[[[[[1]]]]]]]] } } }), /invalid|JSON/]];
  for (const [nm, fn, body, re] of bad) {
    fs.writeFileSync('/tmp/' + fn, body); await go(pg, 'home');
    const [f] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('[data-act="syx-import"]')]); await f.setFiles('/tmp/' + fn); await pg.waitForTimeout(400);
    const m = await pg.evaluate(() => document.getElementById('syDataMsg').textContent);
    rec('Restore', 'Rejects ' + nm + ' and keeps data', re.test(m) && await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).plan.exec.name === 'City Garbage Recyclers', KEY), m);
  }
  // Final QA sweep: every section in both languages
  let sweep = true; const bad2 = [];
  for (const l of ['en', 'ar']) {
    await lang(pg, l);
    for (const id of IDS) {
      await go(pg, id);
      const r = await pg.evaluate(() => { const rt = document.querySelector('#sybRoot'); return { ph: !!rt.querySelector('.sy-placeholder'), empty: rt.innerText.trim().length < 80, fields: [...rt.querySelectorAll('textarea,input[type=text],input[data-sy-num]')].some((f) => f.getAttribute('translate') !== 'no' || !f.hasAttribute('data-user-text')), undef: /undefined|\[object|NaN/.test(rt.innerText) }; });
      if (r.ph || r.empty || r.fields || r.undef) { sweep = false; bad2.push(l + ':' + id + JSON.stringify(r)); }
    }
  }
  rec('Sweep', 'All 17 pages × AR/EN: no placeholder, not empty, no undefined/NaN, all learner fields protected', sweep, bad2.join(' '));
  await lang(pg, 'en');
  await pg.setViewportSize({ width: 390, height: 800 }); let ovf = true; const o2 = [];
  for (const id of IDS) { await go(pg, id); const ok = await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1); if (!ok) { ovf = false; o2.push(id); } }
  rec('Sweep', 'No horizontal page overflow at 390px on any page', ovf, o2.join());
  await pg.setViewportSize({ width: 1280, height: 900 });
  // every activity card opens
  const acts = W.SIYB_SYB_DATA.SECTIONS.filter((s) => s.acts).reduce((a, s) => a.concat([...Array(s.acts[1] - s.acts[0] + 1).keys()].map((i) => [s.id, s.acts[0] + i])), []);
  let opened = 0; for (const [id, n] of acts) { await go(pg, id); const ok = await pg.evaluate((nn) => { const d = document.getElementById('syAct' + nn); if (!d) return false; d.open = true; return d.querySelector('.sy-act-body').innerText.length > 20; }, n); if (ok) opened++; }
  rec('Sweep', 'Every activity (1–35) renders its card with content', opened === acts.length, opened + '/' + acts.length);
  await ctx.setOffline(true); await go(pg, 'p10'); rec('Offline', 'Module works offline', await pg.evaluate(() => document.querySelectorAll('#sybRoot .sy-content').length === 1)); await ctx.setOffline(false);
  rec('Console', 'No page errors during the whole run', errs.length === 0, errs.join(' | ').slice(0, 200));
  await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f); process.exit(f ? 1 : 0);
})();
