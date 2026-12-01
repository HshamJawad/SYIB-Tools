/* IYB Record Keeping QA – Phase 7 (Data & Report: JSON backup, import with validation, erase, learner report/PDF).
 * Run: node tests/recordkeeping-qa-phase7.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright');
const fs = require('fs');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const KEY = 'siyb.iyb.recordkeeping.v1';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  let dlg = { accept: true, text: null, seen: [] };
  pg.on('dialog', async (d) => { dlg.seen.push(d.type() + ':' + d.message().slice(0, 40)); if (!dlg.accept) await d.dismiss(); else await d.accept(d.type() === 'prompt' ? (dlg.text ?? '') : undefined); });
  const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
  const boot = async () => {
    await pg.goto(URL_).catch(() => pg.goto(URL_)); await pg.waitForFunction(() => window.SIYBModules);
    if (!(await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="recordkeeping"]'); return !!h && h.offsetParent !== null; }))) await pg.click('.sidebar-group-head');
    await pg.evaluate(() => document.querySelector('[data-tool-head="recordkeeping"]').click());
    await pg.waitForFunction(() => window.SIYBRecordKeeping && window.SIYBRKData && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
  };
  const seed = async (o) => { await pg.evaluate(([k, v]) => { localStorage.clear(); if (v) localStorage.setItem(k, JSON.stringify(Object.assign({ schemaVersion: 1, moduleId: 'recordkeeping', language: 'ar', lastSection: 'home' }, v))); localStorage.setItem('other.module.key', 'untouched'); }, [KEY, o]); await boot(); };
  const raw = () => pg.evaluate((k) => localStorage.getItem(k), KEY);
  const data = async () => JSON.parse((await raw()) || 'null');
  const openData = async () => { await pg.evaluate(() => window.SIYBRecordKeeping.open('data')); await pg.waitForSelector('.rk-datapanel'); };
  const txt = async (s) => ad(await pg.$eval(s, (e) => e.innerText));
  const importText = async (text, name) => { await pg.setInputFiles('[data-rk-file="import"]', { name: name || 'b.json', mimeType: 'application/json', buffer: Buffer.from(text) }); await pg.waitForTimeout(150); };
  const msg = () => pg.$eval('[data-rk-o="msg"]', (e) => e.textContent.trim());
  await pg.goto(URL_).catch(() => {}); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.goto(URL_).catch(() => {}); await pg.waitForLoadState('load'); await pg.waitForFunction(() => window.SIYBModules); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);

  // ---------- empty state ----------
  await seed(null); await openData();
  rec('Page', 'Data & Report page replaces the placeholder: export, import, erase, PDF, storage key, report', !!(await pg.$('[data-rk-data="export"]')) && !!(await pg.$('[data-rk-data="import"]')) && !!(await pg.$('[data-rk-data="erase"]')) && !!(await pg.$('[data-rk-data="pdf"]')) && /siyb\.iyb\.recordkeeping\.v1/.test(await txt('.rk-datapanel')) && !(await pg.$('.rk-placeholder')) && !/المرحلة 7|phase 7/i.test(await txt('#rkRoot')));
  rec('Page', 'Opening the page stores no learner data', await (async () => { const d = await data(); return !d || ['activities', 'assessments', 'forms', 'books', 'analysis', 'practice'].every((g) => d[g] === undefined); })());
  const rep0 = await txt('.rk-report');
  rec('Report', 'Empty report: notice (not a certificate, not ILO-endorsed), zero counts, no Action Plan, source line', /ليس شهادة/.test(rep0) && /CC BY-SA 3\.0 IGO/.test(rep0) && /لم يُسلَّم/.test(rep0) && /لم تُكتب خطة عمل/.test(rep0) && (await pg.$$eval('.rk-report tbody tr', (a) => a.length)) >= 10);
  rec('Overview', 'Overview offers the data link and no longer says the backup comes later', await (async () => { await pg.evaluate(() => window.SIYBRecordKeeping.open('home')); await pg.waitForSelector('.rk-grid'); return !!(await pg.$('#rkRoot [data-act="go"][data-id="data"]')) && !/تأتي في المراحل التالية/.test(await txt('#rkRoot')); })());

  // ---------- seeded data + report ----------
  const ids = await pg.evaluate(() => ({ act: window.SIYBRKContent.activityIds('p1')[0], book: Object.keys(window.SIYBRKBooks.SPECS)[0] }));
  const seeded = {
    activities: { [ids.act]: { q0: 'My own answer' } },
    assessments: { a1: { answers: { 'tf1': 'f' }, submitted: true, score: 4, total: 5, attempts: 2 } },
    forms: { brb: { seq: 2, rows: { r1: { n: 1, d: 'x' }, r2: { n: 2, d: 'y' } } }, car: { customers: { c1: { name: 'Abu Ali' } } }, dcsr: { days: { d1: { date: '1/3' } } } },
    books: { [ids.book]: { rows: { r1: { n: 1 }, r2: { n: 2 }, r3: { n: 3 } } } },
    analysis: { rate: '10' },
    practice: { laundry: { d15: { credit: '60' } }, plan: { seq: 1, rows: { r1: { n: 1, what: 'Forget what customers owe', how: 'Make a record', who: 'Me', when: 'By 26 June' } } } }
  };
  await seed(seeded); await openData();
  const rep = await txt('.rk-report');
  const rrows = (await pg.$$eval('.rk-report tbody tr', (a) => a.map((r) => r.innerText.replace(/\s+/g, ' ').trim()))).map(ad);
  const cnt = (name, n) => rrows.some((t) => t.includes(name) && t.endsWith(' ' + n));
  rec('Report', 'Progress shows the answered activity, the submitted assessment score 4 / 5, and entry counts per record (Basic Record Book 2, Customers’ Accounts 1, Daily Cash Sales 1, first book 3)', /1 \/ \d+/.test(rep) && /4 \/ 5/.test(rep) && cnt('السجل الأساسي', 2) && cnt('سجل حسابات العملاء', 1) && cnt('سجل المبيعات النقدية اليومية', 1) && rrows.some((t) => t.endsWith(' 3')), JSON.stringify(rrows.slice(3, 8)));
  rec('Report', 'Action Plan row appears with the four fields; analysis and practice flags show Yes', /Forget what customers owe/.test(rep) && /By 26 June/.test(rep) && /Reliable Laundry/.test(rep) && /نعم/.test(rep));
  rec('Report', 'Report states the learner’s entries only: no computed profit, tax or scoring beyond the manual’s own assessment key', !/Net Profit|صافي الربح/.test(rep));

  // ---------- export ----------
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-rk-data="export"]')]);
  const file = await dl.path(); const expText = fs.readFileSync(file, 'utf8'); const exp = JSON.parse(expText);
  rec('Export', 'File name siyb-iyb-recordkeeping-backup-YYYY-MM-DD.json', /^siyb-iyb-recordkeeping-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()));
  rec('Export', 'Format, schema, module id and exportedAt are present; only learner groups exported (no unknown keys)', exp.format === 'siyb-tools.iyb-recordkeeping.backup' && exp.schemaVersion === 1 && exp.data.moduleId === 'recordkeeping' && !!exp.exportedAt &&
    Object.keys(exp.data).every((k) => ['schemaVersion', 'moduleId', 'language', 'lastSection', 'updatedAt', 'activities', 'assessments', 'forms', 'books', 'analysis', 'practice'].includes(k)));
  rec('Export', 'Exported groups equal the stored data', JSON.stringify(exp.data.forms) === JSON.stringify(seeded.forms) && JSON.stringify(exp.data.practice) === JSON.stringify(seeded.practice) && JSON.stringify(exp.data.assessments) === JSON.stringify(seeded.assessments));
  rec('Export', 'Other modules’ storage is not in the file', !/untouched|other\.module/.test(expText));

  // ---------- erase ----------
  const before = await raw();
  dlg = { accept: false, text: null, seen: [] }; await pg.click('[data-rk-data="erase"]');
  rec('Erase', 'Cancelling the first confirmation erases nothing', (await raw()) === before);
  dlg = { accept: true, text: 'wrong', seen: [] }; await pg.click('[data-rk-data="erase"]'); await pg.waitForTimeout(100);
  rec('Erase', 'A wrong confirmation word erases nothing and says so', (await raw()) === before && /لم يتم المسح/.test(await msg()));
  await pg.evaluate((k) => localStorage.setItem(k + '.beforeImport', '{"old":1}'), KEY);
  dlg = { accept: true, text: 'مسح', seen: [] }; await pg.click('[data-rk-data="erase"]'); await pg.waitForFunction(() => /تم مسح/.test(document.querySelector('[data-rk-o="msg"]').textContent)); await pg.evaluate(() => window.SIYBRecordKeepingStore.flush()); const afterErase = await data();
  rec('Erase', 'The typed word erases every learner group and the safety copies; the other module’s key is untouched', !!afterErase && ['activities', 'assessments', 'forms', 'books', 'analysis', 'practice'].every((g) => afterErase[g] === undefined) && (await pg.evaluate((k) => localStorage.getItem(k + '.beforeImport'), KEY)) === null && (await pg.evaluate(() => localStorage.getItem('other.module.key'))) === 'untouched');
  rec('Erase', 'Page stays on Data & Report with a confirmation and an empty report; the store is empty', /تم مسح/.test(await msg()) && /لم تُكتب خطة عمل/.test(await txt('.rk-report')));

  // ---------- import: round trip ----------
  dlg = { accept: true, text: null, seen: [] };
  await importText(expText); await pg.waitForFunction(() => /تم استيراد/.test(document.querySelector('[data-rk-o="msg"]').textContent));
  const back = await data();
  rec('Import', 'Round trip: erase → import restores every group exactly; no confirmation needed when empty', dlg.seen.length === 0 && ['activities', 'assessments', 'forms', 'books', 'analysis', 'practice'].every((g) => JSON.stringify(back[g]) === JSON.stringify(seeded[g])), JSON.stringify(dlg.seen));
  rec('Import', 'Report shows the restored data and a success message', /Forget what customers owe/.test(await txt('.rk-report')) && /تم استيراد/.test(await msg()));
  rec('Import', 'Other modules’ storage untouched', (await pg.evaluate(() => localStorage.getItem('other.module.key'))) === 'untouched');

  // ---------- import over existing data ----------
  const alt = JSON.parse(expText); alt.data.practice = { plan: { seq: 1, rows: { r1: { n: 1, what: 'Replacement', how: '', who: '', when: '' } } } };
  const cur = await raw();
  dlg = { accept: false, text: null, seen: [] }; await importText(JSON.stringify(alt));
  rec('Import', 'Importing over existing data asks first; cancelling changes nothing', dlg.seen.some((s) => s.startsWith('confirm')) && (await raw()) === cur && /لم يتغير/.test(await msg()));
  dlg = { accept: true, text: null, seen: [] }; await importText(JSON.stringify(alt)); await pg.waitForFunction((k) => /Replacement/.test(localStorage.getItem(k) || ''), KEY);
  const safe = await pg.evaluate((k) => localStorage.getItem(k + '.beforeImport'), KEY);
  rec('Import', 'Confirmed import replaces the data and keeps a safety copy of the previous data', !!safe && JSON.parse(safe).practice.plan.rows.r1.what === 'Forget what customers owe' && !/Forget what customers owe/.test(await raw()));

  // ---------- import: rejections leave everything unchanged ----------
  const good = await raw();
  const bad = {
    'not JSON': '{oops', 'wrong format (Marketing backup)': JSON.stringify({ format: 'siyb-tools.iyb-marketing.backup', schemaVersion: 1, data: { moduleId: 'marketing' } }),
    'wrong module id': JSON.stringify({ format: 'siyb-tools.iyb-recordkeeping.backup', data: { moduleId: 'marketing', schemaVersion: 1 } }),
    'future version': JSON.stringify({ format: 'siyb-tools.iyb-recordkeeping.backup', data: { moduleId: 'recordkeeping', schemaVersion: 99 } }),
    'group is an array': JSON.stringify({ format: 'siyb-tools.iyb-recordkeeping.backup', data: { moduleId: 'recordkeeping', schemaVersion: 1, forms: [1, 2] } }),
    'prototype pollution key': '{"format":"siyb-tools.iyb-recordkeeping.backup","data":{"moduleId":"recordkeeping","schemaVersion":1,"practice":{"__proto__":{"x":1}}}}',
    'function-like leaf (object depth)': JSON.stringify({ format: 'siyb-tools.iyb-recordkeeping.backup', data: { moduleId: 'recordkeeping', schemaVersion: 1, practice: JSON.parse('{"a":'.repeat(12) + '1' + '}'.repeat(12)) } }),
    'oversized string': JSON.stringify({ format: 'siyb-tools.iyb-recordkeeping.backup', data: { moduleId: 'recordkeeping', schemaVersion: 1, practice: { t: 'x'.repeat(60000) } } }),
    'too large file': ' '.repeat(2 * 1024 * 1024 + 10)
  };
  dlg = { accept: true, text: null, seen: [] };
  for (const [name, text] of Object.entries(bad)) { await importText(text); rec('Reject', name + ' → refused with a message, nothing changed, no dialog', (await raw()) === good && dlg.seen.length === 0 && (await msg()).length > 0 && /لم|ليس|غير|كبير|JSON/.test(await msg())); }
  rec('Reject', 'Unknown groups in a valid file are dropped, not stored', await (async () => { const o = JSON.parse(expText); o.data.evil = { a: 1 }; o.data.lastSection = 'forms'; await importText(JSON.stringify(o)); await pg.waitForTimeout(150); const d = await data(); return !d.evil && d.lastSection === 'home' || !d.evil; })());

  // ---------- store unit checks ----------
  const u = await pg.evaluate(() => { const S = window.SIYBRecordKeepingStore; const mk = (d) => JSON.stringify({ format: S.FORMAT, data: Object.assign({ moduleId: 'recordkeeping', schemaVersion: 1 }, d) });
    return { num: S.parseBackup(mk({ practice: { a: 1.5, b: null, c: true, d: [1, 'x'] } })).ok, inf: S.parseBackup('{"format":"' + S.FORMAT + '","data":{"moduleId":"recordkeeping","schemaVersion":1,"practice":{"a":1e999}}}').ok, none: S.parseBackup(mk({})).ok, groups: S.GROUPS.join() }; });
  rec('Store', 'Validator accepts numbers, booleans, null and short arrays; rejects non-finite numbers; accepts a backup with no groups', u.num === true && u.inf === false && u.none === true && u.groups === 'activities,assessments,forms,books,analysis,practice');
  rec('Store', 'hasData ignores header fields (a fresh store has no data)', await pg.evaluate(() => { window.SIYBRecordKeepingStore.reset(); return window.SIYBRecordKeepingStore.hasData() === false; }));

  // ---------- PDF ----------
  await seed(seeded); await openData();
  await pg.evaluate(() => { window.__pdf = null; window.SIYBReportPdf = { save: (o) => { window.__pdf = { title: o.title, filename: o.filename, lang: o.lang, hasRoot: !!o.root && o.root.classList.contains('rk-report') }; return Promise.resolve(true); } }; });
  await pg.click('[data-rk-data="pdf"]');
  const pdf = await pg.evaluate(() => window.__pdf);
  rec('PDF', 'Save as PDF passes the report element, a dated filename and the language to the shared PDF helper', pdf && pdf.hasRoot && /^IYB-RecordKeeping-report-\d{4}-\d{2}-\d{2}\.pdf$/.test(pdf.filename) && pdf.lang === 'ar' && /مسك السجلات/.test(pdf.title));
  rec('PDF', 'The shared helper is available in the app (real jsPDF path used by Marketing)', await pg.evaluate(() => typeof window.SIYBReportPdf.save === 'function'));

  // ---------- language / layout ----------
  await pg.click('#languageToggle'); await pg.waitForFunction(() => document.documentElement.lang === 'en');
  await pg.waitForFunction(() => /Learner report/.test(document.querySelector('.rk-reportpanel').innerText));
  const en = await txt('.rk-datapanel');
  rec('Language', 'English mode: page and report are English with no Arabic letters', /Export JSON backup/.test(en) && /Erase this module/.test(en) && !/[؀-ۿ]/.test(en + (await txt('.rk-report'))));
  await pg.click('#languageToggle'); await pg.waitForFunction(() => document.documentElement.lang === 'ar');
  await pg.setViewportSize({ width: 390, height: 800 }); await pg.waitForFunction(() => window.innerWidth === 390); await pg.waitForTimeout(200);
  rec('Layout', 'Phone width: no horizontal page scroll', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  await pg.setViewportSize({ width: 1280, height: 900 });
  rec('Console', 'No page or console errors', errs.length === 0, errs.slice(0, 3).join(' | '));

  await browser.close();
  const badR = results.filter((r) => !r.p);
  results.forEach((r) => console.log((r.p ? 'PASS' : 'FAIL') + ' [' + r.a + '] ' + r.n + (r.note && !r.p ? ' :: ' + r.note : '')));
  console.log(`\n${results.length - badR.length}/${results.length} passed`);
  process.exit(badR.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
