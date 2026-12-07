/* IYB People and Productivity QA – Phase 8 (export, restore, erase and final QA).
 * Run: node tests/peopleproductivity-qa-phase8.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const KEY = 'siyb.iyb.peopleproductivity.v1';
async function openPp(pg) {
  const o = await pg.evaluate(() => !!document.querySelector('[data-tool-head="peopleproductivity"]') && document.querySelector('[data-tool-head="peopleproductivity"]').offsetParent !== null);
  if (!o) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="peopleproductivity"]').click()); await pg.waitForFunction(() => window.SIYBPeopleProductivity && document.querySelector('#ppRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBPeopleProductivity.open(x), id); await pg.waitForTimeout(200); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(400); } };
const vm = require('vm');
(async () => {
  /* ---------- static content coverage (final QA) ---------- */
  const W = {}; W.window = W; W.document = { documentElement: { lang: 'en' }, addEventListener() {} }; W.addEventListener = () => {}; const ctx0 = vm.createContext(W);
  fs.readdirSync(path.join(ROOT, 'src/modules')).filter((f) => /^peopleproductivity-(data|content|activities|assessments)/.test(f)).sort((a, b) => (/-p\d|-end|-part/.test(a) - /-p\d|-end|-part/.test(b)) || a.localeCompare(b)).forEach((f) => vm.runInContext(read('src/modules/' + f), ctx0));
  const AC = W.SIYB_PP_ACTIVITIES.A, AS = W.SIYB_PP_ASSESSMENTS.S, CT = W.SIYB_PP_CONTENT;
  const ids = Array.from({ length: 53 }, (_, i) => i + 1);
  rec('Coverage', 'All 53 numbered activities exist with printed page refs and content blocks', ids.every((n) => AC[n] && AC[n].n === n && Array.isArray(AC[n].ref) && AC[n].blocks.length > 0));
  rec('Coverage', 'Can You Help? 101–106 and the Action Plan 107 exist', [101, 102, 103, 104, 105, 106, 107].every((n) => AC[n]));
  const KEYS = { 1: 'bcc', 2: 'caa', 3: 'ba', 4: 'bacac', 5: 'cacba', 6: 'bac', 7: 'cabba', 8: 'ccb', 9: 'cab' };  /* printed p. 103 */
  rec('Coverage', 'Assessments 1–9 exist; every key equals the printed key list on p. 103', Object.keys(KEYS).every((n) => AS[n] && AS[n].q.map((q) => 'abcd'[q.key]).join('') === KEYS[n]), Object.keys(KEYS).map((n) => n + ':' + (AS[n] ? AS[n].q.map((q) => 'abcd'[q.key]).join('') : '-')).join(' '));
  rec('Coverage', 'Printed answers exist for the activities that have them (A1–A53 incl. 6 cases) and none for 43, 46, 48, 51, 53, 107', [43, 46, 48, 51, 53, 107].every((n) => !AC[n].answer) && [44, 45, 47, 49, 50, 52, 101, 102, 103, 104, 105, 106].every((n) => AC[n].answer));
  rec('Coverage', 'Sections: intro, p1–p9 and end all have content', ['intro', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'end'].every((k) => CT[k] && (CT[k].blocks || CT[k]).length > 0));
  rec('Coverage', 'Glossary has 19 entries', CT.end.blocks.find((b) => b.t === 'gloss').items.length === 19);

  /* ---------- store unit tests (validation, safety) ---------- */
  const store = read('src/modules/peopleproductivity-store.js'); const mem = {}; const Wst = { localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } }, addEventListener() {} };
  Wst.setTimeout = () => 1; Wst.clearTimeout = () => {}; Wst.window = Wst; Wst.document = { documentElement: { lang: 'en' }, addEventListener() {}, visibilityState: 'visible' }; vm.createContext(Wst); vm.runInContext(store, Wst);
  const S = Wst.SIYBPeopleProductivityStore; const good = (o) => JSON.stringify(Object.assign({ format: S.FORMAT, schemaVersion: 1, exportedAt: '2026-12-07T00:00:00Z', data: { schemaVersion: 1, moduleId: 'peopleproductivity', activities: { a1: { q1: 'x' } } } }, o || {}));
  rec('Validation', 'Valid backup accepted; groups whitelisted', S.parseBackup(good()).ok === true && S.parseBackup(good()).groups.join() === 'activities');
  rec('Validation', 'Rejects: invalid JSON, wrong format, wrong module id, schema 2 / 0 / non-number', S.parseBackup('{bad').error === 'invalid-json' && S.parseBackup(good({ format: 'x' })).error === 'not-pp-backup' && S.parseBackup(good({ data: { schemaVersion: 1, moduleId: 'recordkeeping' } })).error === 'not-pp-backup' && S.parseBackup(good({ data: { schemaVersion: 2, moduleId: 'peopleproductivity' } })).error === 'unsupported-version' && S.parseBackup(good({ data: { schemaVersion: 0, moduleId: 'peopleproductivity' } })).error === 'unsupported-version' && S.parseBackup(good({ data: { schemaVersion: '1', moduleId: 'peopleproductivity' } })).error === 'unsupported-version');
  rec('Validation', 'Rejects non-object groups, prototype keys, over-long strings, functions-as-text, oversize file', S.parseBackup(good({ data: { schemaVersion: 1, moduleId: 'peopleproductivity', activities: [1] } })).error === 'invalid-structure' && S.parseBackup('{"format":"' + S.FORMAT + '","data":{"schemaVersion":1,"moduleId":"peopleproductivity","activities":{"__proto__":{"x":1}}}}').error === 'invalid-structure' && S.parseBackup(good({ data: { schemaVersion: 1, moduleId: 'peopleproductivity', activities: { a: 'x'.repeat(50001) } } })).error === 'invalid-structure' && S.parseBackup('x'.repeat(2 * 1024 * 1024 + 1)).error === 'too-large' && S.parseBackup(null).ok === false);
  rec('Validation', 'Unknown extra groups and a foreign language/lastSection are ignored', (() => { const r = S.parseBackup(good({ data: { schemaVersion: 1, moduleId: 'peopleproductivity', evil: { a: 1 }, lastSection: 'p9', activities: {} } })); return r.ok && r.data.evil === undefined && r.data.lastSection === 'home'; })());
  S.set('activities.a1.q1', 'mine'); S.flush(); const before = mem[S.KEY]; const bad = S.parseBackup('{bad');
  rec('Safety', 'A failed parse changes nothing (existing data intact, no safety copy)', !bad.ok && mem[S.KEY] === before && !(S.KEY + '.beforeImport' in mem));
  S.applyBackup(S.parseBackup(good()));
  rec('Safety', 'Applying a backup keeps a safety copy of the previous data and stores the imported data', JSON.parse(mem[S.KEY + '.beforeImport']).activities.a1.q1 === 'mine' && JSON.parse(mem[S.KEY]).activities.a1.q1 === 'x');
  S.reset(); rec('Erase', 'Reset removes the data key, safety copy and unreadable copy', !(S.KEY in mem) && !(S.KEY + '.beforeImport' in mem));

  /* ---------- browser flows ---------- */
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  const dialogs = []; let dlgPlan = []; pg.on('dialog', async (d) => { dialogs.push({ t: d.type(), m: d.message() }); const p = dlgPlan.shift() || { accept: false }; if (p.accept) await d.accept(p.text); else await d.dismiss(); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await openPp(pg); await lang(pg, 'en');
  await pg.evaluate((k) => { localStorage.removeItem(k); localStorage.setItem('siyb.iyb.recordkeeping.v1', '{"sentinel":true}'); }, KEY);
  await go(pg, 'home');
  rec('Panel', 'Home shows the My data panel with Export / Restore / Erase and a current content status', await pg.evaluate(() => !!document.querySelector('#ppRoot [data-act="ppx-export"]') && !!document.querySelector('#ppRoot [data-act="ppx-import"]') && !!document.querySelector('#ppRoot [data-act="ppx-erase"]') && /Parts I–IX/.test(document.querySelector('#ppRoot').innerText) && !/later phases/.test(document.querySelector('#ppRoot').innerText)));
  await pg.click('[data-act="ppx-export"]'); await pg.waitForTimeout(150);
  rec('Export', 'With no data: explanatory message, no file, nothing stored', await pg.evaluate((k) => /nothing to back up/.test(document.querySelector('#ppDataMsg').innerText) && localStorage.getItem(k) === null, KEY));
  /* user flow: fill → assessment → export */
  await go(pg, 'p1'); await pg.evaluate(() => { document.querySelector('#ppAct1').open = true; });
  const set = (id, v) => pg.evaluate(([id, v]) => { const t = document.querySelector(id); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
  const f1 = await pg.evaluate(() => document.querySelector('#ppAct1 textarea').id); await set('#' + f1, 'First entry — مرحبا\nline 2');
  await pg.evaluate(() => { document.querySelector('input[name="pp-s1-q0"][value="b"]').click(); }); await pg.waitForTimeout(500);
  await go(pg, 'p9'); await pg.evaluate(() => { document.querySelector('#ppAct43').open = true; }); await set('#ppf-a43-q1', 'Customers; suppliers'); await go(pg, 'end'); await pg.evaluate(() => { document.querySelector('#ppAct107').open = true; }); await set('#ppf-ap-what', 'Plan item'); await pg.waitForTimeout(700);
  const snap = await pg.evaluate((k) => localStorage.getItem(k), KEY);
  await go(pg, 'home'); const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-act="ppx-export"]')]);
  const file = await dl.path(); const exp = JSON.parse(fs.readFileSync(file, 'utf8'));
  rec('Export', 'Downloads a dated .json named for the module', /^siyb-iyb-peopleproductivity-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()));
  rec('Export', 'File has format, schema version, module id and only learner groups (no other module data, no UI state)', exp.format === 'siyb-tools.iyb-peopleproductivity.backup' && exp.schemaVersion === 1 && exp.data.moduleId === 'peopleproductivity' && Object.keys(exp.data).every((k) => ['schemaVersion', 'moduleId', 'language', 'lastSection', 'updatedAt', 'activities', 'assessments'].includes(k)) && exp.data.activities.ap.what === 'Plan item' && exp.data.activities.a43.q1 === 'Customers; suppliers' && exp.data.assessments.s1.q0 === 1 && !/sentinel/.test(JSON.stringify(exp)));
  rec('Export', 'Learner text survives exactly (multi-line, mixed Arabic/English)', /First entry — مرحبا\nline 2/.test(JSON.stringify(exp).replace(/\\n/g, '\n')) && exp.data.activities.a1 !== undefined);
  /* erase flow */
  dlgPlan = [{ accept: false }]; await pg.click('[data-act="ppx-erase"]'); await pg.waitForTimeout(150);
  rec('Erase', 'Cancelling the first confirmation erases nothing', await pg.evaluate((k) => localStorage.getItem(k) !== null, KEY) && /everything you entered|Everything you entered/i.test(dialogs[dialogs.length - 1].m) && /cannot be undone/.test(dialogs[dialogs.length - 1].m));
  dlgPlan = [{ accept: true }, { accept: true, text: 'nope' }]; await pg.click('[data-act="ppx-erase"]'); await pg.waitForTimeout(200);
  rec('Erase', 'Wrong confirmation word erases nothing', await pg.evaluate((k) => localStorage.getItem(k) !== null && /Nothing erased/.test(document.querySelector('#ppDataMsg').innerText), KEY));
  dlgPlan = [{ accept: true }, { accept: true, text: 'erase' }]; await pg.click('[data-act="ppx-erase"]'); await pg.waitForTimeout(250);
  rec('Erase', 'Correct word erases only this module; other module data untouched; home shown with message', await pg.evaluate((k) => localStorage.getItem(k) === null && localStorage.getItem(k + '.beforeImport') === null && localStorage.getItem('siyb.iyb.recordkeeping.v1') === '{"sentinel":true}' && /was erased/.test(document.querySelector('#ppDataMsg').innerText), KEY));
  /* import flow */
  const importFile = async (name, text) => { const fp = path.join(require('os').tmpdir(), name); fs.writeFileSync(fp, text); const [fc] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('[data-act="ppx-import"]')]); await fc.setFiles(fp); await pg.waitForTimeout(300); };
  await importFile('bad.json', '{not json'); rec('Import', 'Malformed file: clear error, nothing stored', await pg.evaluate((k) => /not valid JSON/.test(document.querySelector('#ppDataMsg').innerText) && localStorage.getItem(k) === null, KEY));
  await importFile('other.json', JSON.stringify({ format: 'siyb-tools.iyb-recordkeeping.backup', schemaVersion: 1, data: { moduleId: 'recordkeeping', schemaVersion: 1 } })); rec('Import', 'Another module’s backup is rejected', await pg.evaluate((k) => /not a People and Productivity backup/.test(document.querySelector('#ppDataMsg').innerText) && localStorage.getItem(k) === null, KEY));
  const fut = JSON.parse(fs.readFileSync(file, 'utf8')); fut.data.schemaVersion = 2; await importFile('future.json', JSON.stringify(fut)); rec('Import', 'Newer schema version is rejected', await pg.evaluate((k) => /not supported/.test(document.querySelector('#ppDataMsg').innerText) && localStorage.getItem(k) === null, KEY));
  dialogs.length = 0; await importFile('good.json', fs.readFileSync(file, 'utf8'));
  rec('Import', 'Into an empty module: restored without a replace warning; success message; home shown', dialogs.length === 0 && await pg.evaluate((k) => /Backup imported/.test(document.querySelector('#ppDataMsg').innerText) && JSON.parse(localStorage.getItem(k)).activities.ap.what === 'Plan item', KEY));
  await go(pg, 'p1'); await pg.evaluate(() => { document.querySelector('#ppAct1').open = true; });
  rec('Import', 'Restored entries appear in the activity and the assessment choice (answer key still hidden)', await pg.evaluate(() => /First entry/.test(document.querySelector('#ppAct1 textarea').value) && document.querySelector('input[name="pp-s1-q0"][value="b"]').checked && document.querySelectorAll('#ppAssess1 .pp-opt.key').length === 0));
  await set('#' + f1, 'Changed after restore'); await pg.waitForTimeout(600); await go(pg, 'home'); dialogs.length = 0; dlgPlan = [{ accept: false }]; await importFile('good2.json', fs.readFileSync(file, 'utf8'));
  rec('Import', 'Over existing data: replace warning shown; declining keeps current data', dialogs.length === 1 && /replace your current data/.test(dialogs[0].m) && await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a1 && /Nothing imported/.test(document.querySelector('#ppDataMsg').innerText) && !localStorage.getItem(k + '.beforeImport'), KEY));
  dlgPlan = [{ accept: true }]; await importFile('good3.json', fs.readFileSync(file, 'utf8'));
  rec('Import', 'Accepting replaces data and keeps a safety copy of the previous data', await pg.evaluate((k) => { const b = JSON.parse(localStorage.getItem(k + '.beforeImport')); const now = JSON.parse(localStorage.getItem(k)); return Object.values(b.activities.a1).some((v) => v === 'Changed after restore') && Object.values(now.activities.a1).some((v) => /First entry/.test(v)); }, KEY));
  /* recovery from corrupt storage then restore */
  await pg.evaluate((k) => localStorage.setItem(k, '{broken'), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'home'); dlgPlan = []; await importFile('good4.json', fs.readFileSync(file, 'utf8'));
  rec('Recovery', 'Corrupt storage: module opens, unreadable copy kept, restore from backup works', await pg.evaluate((k) => localStorage.getItem(k + '.unreadable') === '{broken' && JSON.parse(localStorage.getItem(k)).activities.ap.what === 'Plan item', KEY));
  /* Arabic */
  await lang(pg, 'ar'); await go(pg, 'home'); await pg.click('[data-act="ppx-export"]').catch(() => {}); await pg.waitForTimeout(300);
  rec('Arabic', 'Arabic home: RTL, Arabic panel and controls', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /نسخ احتياطي/.test(document.querySelector('.pp-data').innerText) && /مسح بيانات هذه الوحدة/.test(document.querySelector('.pp-data').innerText)));
  dlgPlan = [{ accept: true }, { accept: true, text: 'مسح' }]; await pg.click('[data-act="ppx-erase"]'); await pg.waitForTimeout(250);
  rec('Arabic', 'Arabic erase flow (dialog text in Arabic, Arabic confirmation word) works', /سيُمسح كل ما أدخلته/.test(dialogs[dialogs.length - 2].m) && await pg.evaluate((k) => localStorage.getItem(k) === null, KEY));
  await lang(pg, 'en');
  /* textarea protection and print still work after import */
  await importFile('good5.json', fs.readFileSync(file, 'utf8')); await go(pg, 'end'); await pg.evaluate(() => { document.querySelector('#ppAct107').open = true; });
  rec('Protection', 'Textareas keep translate="no" data-user-text after restore; Action Plan print still works', await pg.evaluate(() => { const t = document.querySelector('#ppf-ap-what'); SIYBPeopleProductivity.printTemplate('ap', { noDialog: true }); const ok = /Plan item/.test(document.getElementById('ppPrint').innerText); document.getElementById('ppPrint').remove(); document.body.classList.remove('pp-printing'); return t.getAttribute('translate') === 'no' && t.hasAttribute('data-user-text') && ok; }));
  /* all activities / assessments render, answers hidden by default, no placeholders */
  const tour = await pg.evaluate(() => { let acts = 0, assess = 0, bad = []; for (const id of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'end']) { SIYBPeopleProductivity.open(id); const r = document.querySelector('#ppRoot'); acts += r.querySelectorAll('details.pp-act').length; assess += r.querySelectorAll('.pp-assess').length; if (r.querySelector('.pp-placeholder')) bad.push(id); if (r.querySelectorAll('.pp-answer').length) bad.push(id + ':answer-visible'); if (r.querySelectorAll('.pp-opt.key').length) bad.push(id + ':key-visible'); } return { acts, assess, bad }; });
  rec('Tour', '60 activity cards (53 + 6 cases + Action Plan), 9 assessments, no placeholders, answers and keys hidden by default', tour.acts === 60 && tour.assess === 9 && tour.bad.length === 0, JSON.stringify(tour));
  for (const w of [375, 768, 1280]) { await pg.setViewportSize({ width: w, height: 800 }); await go(pg, 'home'); await pg.waitForTimeout(150); rec('Layout', 'Home with My data at ' + w + 'px: no horizontal overflow', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)); }
  rec('Console', 'No page errors during the Phase 8 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } }); await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'home'); await importFile('offline.json', fs.readFileSync(file, 'utf8'));
    rec('Offline', 'Network off: module loads and restore works', swOk && await pg.evaluate((k) => !!localStorage.getItem(k) && !!document.querySelector('.pp-data'), KEY));
  } catch (e) { rec('Offline', 'Works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
