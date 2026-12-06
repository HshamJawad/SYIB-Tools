/* IYB People and Productivity QA – Phase 7 (print / PDF of the job description, employment agreement and Action Plan).
 * Run: node tests/peopleproductivity-qa-phase7.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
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
const { execFileSync } = require('child_process'); const os = require('os');
const pdfText = (buf) => { const f = path.join(os.tmpdir(), 'pp7-' + Date.now() + '.pdf'); fs.writeFileSync(f, buf); const t = execFileSync('pdftotext', [f, '-']).toString().replace(/[\u202a-\u202e\u200e\u200f\u2066-\u2069]/g, '').replace(/\s+/g, ' '); const i = execFileSync('pdfinfo', [f]).toString(); fs.unlinkSync(f); return { t, pages: Number((i.match(/Pages:\s+(\d+)/) || [])[1]) }; };
(async () => {
  const shell = read('src/modules/peopleproductivity.js'), css = read('styles/peopleproductivity.css');
  rec('Scope', 'Print is limited to three templates (jd, ea, ap); no chart/svg/canvas added', /PRINT_TPL = \{ 13: 'jd', 15: 'ea', 107: 'ap' \}/.test(shell) && !/<canvas|createElementNS|<svg/i.test(shell));
  rec('Scope', 'Print CSS is .pp- scoped or inside @media print', /\.pp-printdoc\{display:none\}/.test(css) && /@media print\{\s*@page/.test(css));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await openPp(pg); await lang(pg, 'en');
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  // buttons only on the three templates
  let counts = {};
  for (const id of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'end']) { await go(pg, id); counts[id] = await pg.evaluate(() => Array.from(document.querySelectorAll('#ppRoot [data-act="ppx-print"]')).map((b) => b.dataset.tpl).join()); }
  rec('Buttons', 'Print buttons: Activity 13 (jd) and 15 (ea) in Part IV, Action Plan (ap) in the end matter; none elsewhere', counts.p4 === 'jd,ea' && counts.end === 'ap' && ['p1', 'p2', 'p3', 'p5', 'p6', 'p7', 'p8', 'p9'].every((k) => counts[k] === ''), JSON.stringify(counts));
  rec('Storage', 'Browsing and opening the print buttons created no storage record', await pg.evaluate((k) => localStorage.getItem(k) === null, KEY));
  // data entry
  await go(pg, 'p4'); await pg.evaluate(() => { document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; }); });
  const set = (id, v) => pg.evaluate(([id, v]) => { const t = document.querySelector(id); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
  await pg.evaluate(() => { document.querySelector('#ppAct13').open = true; });
  await set('#ppf-a13-name', 'Express General Store'); await set('#ppf-a13-title', 'Shop Supervisor'); await set('#ppf-a13-resp', '1. Order stock weekly\n2. Check incoming stock');
  await pg.evaluate(() => { document.querySelector('#ppAct15').open = true; });
  await set('#ppf-a15-emp', 'Hassan General Store'); await set('#ppf-a15-wage', '$550/month');
  await go(pg, 'end'); await pg.evaluate(() => { document.querySelector('#ppAct107').open = true; });
  await set('#ppf-ap-what', 'Employees do not know their duties'); await set('#ppf-ap-when', 'Before May'); await pg.waitForTimeout(700);
  // click path with stubbed dialog: document exists during print and is removed afterwards
  await pg.evaluate(() => { window.__during = null; window.print = () => { const d = document.getElementById('ppPrint'); window.__during = d ? d.innerText : null; }; });
  await pg.evaluate(() => { document.querySelector('#ppAct107').open = true; }); await pg.click('#ppAct107 [data-act="ppx-print"]');
  const click = await pg.evaluate(() => ({ during: window.__during, after: !document.getElementById('ppPrint') && !document.body.classList.contains('pp-printing') }));
  rec('Print', 'Button builds the Action Plan document, calls print and cleans up afterwards', /Employees do not know their duties/.test(click.during || '') && click.after);
  // print preview through print media
  const preview = async (tpl) => { await pg.evaluate((t) => SIYBPeopleProductivity.printTemplate(t, { noDialog: true }), tpl); await pg.emulateMedia({ media: 'print' }); };
  const endPreview = async () => { await pg.evaluate(() => { document.getElementById('ppPrint') && document.getElementById('ppPrint').remove(); document.body.classList.remove('pp-printing'); }); await pg.emulateMedia({ media: 'screen' }); };
  await preview('jd');
  const jd = await pg.evaluate(() => { const vis = (e) => e && e.offsetParent !== null; return { doc: vis(document.querySelector('#ppPrint')), root: vis(document.querySelector('#ppRoot')), nav: Array.from(document.querySelectorAll('.sidebar,.global-nav-item,nav,button')).some((e) => e.offsetParent !== null && !e.closest('#ppPrint')), rows: document.querySelectorAll('#ppPrint tbody tr').length, th: document.querySelector('#ppPrint tbody th').innerText, text: document.querySelector('#ppPrint').innerText, btn: document.querySelectorAll('#ppPrint button,#ppPrint input,#ppPrint textarea').length, prot: document.querySelectorAll('#ppPrint [data-user-text][translate="no"]').length }; });
  rec('Print preview', 'Job description: only the document is visible in print media; 10 labelled rows; no buttons or form controls', jd.doc && !jd.root && !jd.nav && jd.rows === 10 && jd.btn === 0 && /Name of the business:/.test(jd.th) && jd.prot === 10, JSON.stringify({ doc: jd.doc, root: jd.root, nav: jd.nav, rows: jd.rows, btn: jd.btn, prot: jd.prot }));
  rec('Print preview', 'Job description shows the learner’s entries, title, and the non-official notice', /Express General Store/.test(jd.text) && /Shop Supervisor/.test(jd.text) && /1\. Order stock weekly/.test(jd.text) && /JOB DESCRIPTION/.test(jd.text) && /not an official ILO form or certificate/.test(jd.text));
  let pdf = pdfText(await pg.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }));
  rec('PDF', 'Job description PDF: one page with labels and entries, no application chrome', pdf.pages === 1 && /Express General Store/.test(pdf.t) && /Principal responsibilities and main tasks:/.test(pdf.t) && !/Print \/ save as PDF|People and Productivity|Overview/.test(pdf.t), pdf.pages + ' pages');
  await endPreview();
  await preview('ea');
  const ea = await pg.evaluate(() => ({ rows: document.querySelectorAll('#ppPrint tbody tr').length, text: document.querySelector('#ppPrint').innerText }));
  pdf = pdfText(await pg.pdf({ format: 'A4', preferCSSPageSize: true }));
  rec('PDF', 'Employment agreement: 8 printed labels, entries and title in the PDF', ea.rows === 8 && /EMPLOYMENT AGREEMENT/.test(pdf.t) && /Hassan General Store/.test(pdf.t) && /\$550\/month/.test(pdf.t) && /Performance review:/.test(pdf.t));
  await endPreview();
  await preview('ap');
  const ap = await pg.evaluate(() => ({ th: document.querySelectorAll('#ppPrint thead th').length, td: document.querySelectorAll('#ppPrint tbody td').length }));
  pdf = pdfText(await pg.pdf({ format: 'A4', preferCSSPageSize: true }));
  rec('PDF', 'Action Plan: four columns (WHAT/HOW/WHO/WHEN) with entries, one page', ap.th === 4 && ap.td === 4 && /WHAT is the problem\?/.test(pdf.t) && /WHEN will the problem be solved\?/.test(pdf.t) && /Employees do not know their duties/.test(pdf.t) && /Before May/.test(pdf.t) && pdf.pages === 1, pdf.pages + ' pages');
  await endPreview();
  // page breaks: long entry
  const longText = Array.from({ length: 120 }, (_, i) => 'Task line ' + (i + 1) + ' of the long job description').join('\n');
  await go(pg, 'p4'); await pg.evaluate(() => { document.querySelector('#ppAct13').open = true; }); await set('#ppf-a13-resp', longText); await pg.waitForTimeout(500);
  await preview('jd'); pdf = pdfText(await pg.pdf({ format: 'A4', preferCSSPageSize: true }));
  rec('Page breaks', 'Long job description flows over several pages without losing content', pdf.pages >= 2 && /Task line 1 of/.test(pdf.t) && /Task line 120 of/.test(pdf.t), pdf.pages + ' pages');
  await endPreview();
  // learner text untouched on screen after printing
  rec('Persistence', 'Printing leaves stored entries intact', await pg.evaluate((k) => { const r = JSON.parse(localStorage.getItem(k)); return r.activities.a13.name === 'Express General Store' && r.activities.a15.wage === '$550/month' && r.activities.ap.when === 'Before May'; }, KEY));
  // Arabic
  await lang(pg, 'ar'); await preview('ap');
  const ar = await pg.evaluate(() => ({ dir: getComputedStyle(document.querySelector('#ppPrint')).direction, text: document.querySelector('#ppPrint').innerText, val: document.querySelector('#ppPrint tbody td').innerText }));
  rec('Arabic', 'Arabic Action Plan print: RTL, Arabic title and column labels, learner text unchanged', ar.dir === 'rtl' && /خطة العمل/.test(ar.text) && /ما المشكلة/.test(ar.text) && ar.val === 'Employees do not know their duties' && /ليست نموذجاً رسمياً/.test(ar.text));
  pdf = pdfText(await pg.pdf({ format: 'A4', preferCSSPageSize: true }));
  rec('PDF', 'Arabic PDF renders with learner text and one page', /Employees do not know their duties/.test(pdf.t) && pdf.pages === 1);
  await endPreview();
  await go(pg, 'p4'); await pg.evaluate(() => { document.querySelector('#ppAct15').open = true; }); await preview('ea');
  rec('Arabic', 'Arabic agreement print: Arabic labels, 8 rows, RTL', await pg.evaluate(() => getComputedStyle(document.querySelector('#ppPrint')).direction === 'rtl' && document.querySelectorAll('#ppPrint tbody tr').length === 8 && /اسم صاحب العمل/.test(document.querySelector('#ppPrint').innerText)));
  await endPreview(); await lang(pg, 'en');
  // existing behaviour and mobile
  await go(pg, 'p4'); rec('Regression', 'Part IV still shows its seven activities and Assessment 4', await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 7 && !!document.querySelector('#ppAssess4')));
  for (const w of [375, 768, 1280]) { await pg.setViewportSize({ width: w, height: 800 }); for (const id of ['p4', 'end']) { await go(pg, id); await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; })); await pg.waitForTimeout(150); rec('Layout', id + ' at ' + w + 'px: no horizontal overflow, print buttons reachable', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1 && document.querySelectorAll('#ppRoot [data-act="ppx-print"]').length >= 1)); } }
  rec('Console', 'No page errors during the Phase 7 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } }); await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'end'); await pg.evaluate(() => SIYBPeopleProductivity.printTemplate('ap', { noDialog: true }));
    rec('Offline', 'Network off: Action Plan print document still builds with stored entries', swOk && await pg.evaluate(() => /Employees do not know their duties/.test(document.querySelector('#ppPrint').innerText)));
  } catch (e) { rec('Offline', 'Print works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
