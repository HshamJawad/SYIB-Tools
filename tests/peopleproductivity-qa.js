/* IYB People and Productivity QA – Phase 1 (registration, shell, language, storage isolation, CSS isolation, collisions, packaging, responsive).
 * Run: node tests/peopleproductivity-qa.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const AR = /[؀-ۿ]/;
const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
async function openPp(pg) {
  const o = await pg.evaluate(() => !!document.querySelector('[data-tool-head="peopleproductivity"]') && document.querySelector('[data-tool-head="peopleproductivity"]').offsetParent !== null);
  if (!o) await pg.click('.sidebar-group-head');
  await pg.evaluate(() => document.querySelector('[data-tool-head="peopleproductivity"]').click()); await pg.waitForFunction(() => window.SIYBPeopleProductivity && document.querySelector('#ppRoot'), null, { timeout: 8000 }); await pg.waitForTimeout(400);
}
(async () => {
  // ---- static checks (no browser) ----
  const sw = read('service-worker.js'), app = read('src/app.js'), idx = read('index.html');
  const ppFiles = ['src/modules/peopleproductivity-store.js', 'src/modules/peopleproductivity-data.js', 'src/modules/peopleproductivity.js'];
  rec('Packaging', 'Service worker caches the stylesheet and the three module scripts', ['./styles/peopleproductivity.css'].concat(ppFiles.map((f) => './' + f)).every((f) => sw.includes('"' + f + '"')));
  rec('Packaging', 'Version 0.38.0 consistent in service worker, app.js and index.html', /v0\.38\.0/.test(sw) && /0\.38\.0/.test(app) && /peopleproductivity\.css\?v=0\.38\.0/.test(idx) && !/0\.37\.0/.test(sw + app + idx));
  rec('Collision', 'No module source other than Planning contains the action strings pp-add / pp-del', fs.readdirSync(path.join(ROOT, 'src/modules')).filter((f) => f.endsWith('.js') && !f.startsWith('planning')).every((f) => !/['"]pp-(add|del)['"]/.test(read('src/modules/' + f))));
  rec('Collision', 'People and Productivity sources never use data-act / action strings starting with "pp-"', ppFiles.every((f) => !/data-act=["']pp-|(act|action)\s*===?\s*['"]pp-/.test(read(f))));
  rec('Collision', 'No other stylesheet defines .pp- selectors; no id/class pp* in other modules or index.html', fs.readdirSync(path.join(ROOT, 'styles')).filter((f) => f !== 'peopleproductivity.css').every((f) => !/\.pp-[a-z]/.test(read('styles/' + f))) && !/(id|class)=["'][^"']*\bpp[A-Za-z-]/.test(idx) && fs.readdirSync(path.join(ROOT, 'src/modules')).filter((f) => !f.startsWith('peopleproductivity')).every((f) => !/ppRoot|SIYBPeopleProductivity|mode-peopleproductivity|siyb\.iyb\.peopleproductivity/.test(read('src/modules/' + f).replace(/registry\.js/, ''))  || f === 'registry.js'));
  const D = (() => { const w = {}; new Function('window', read('src/modules/peopleproductivity-data.js'))(w); return w.SIYB_PP_DATA; })();
  rec('Structure', 'Data lists the intro, nine parts I–IX and the end matter in manual order', D.SECTIONS.map((s) => s.id).join() === 'intro,p1,p2,p3,p4,p5,p6,p7,p8,p9,end' && D.SECTIONS.map((s) => s.no).join() === ',I,II,III,IV,V,VI,VII,VIII,IX,');
  const actTotal = D.SECTIONS.filter((s) => s.acts).reduce((n, s) => n + (s.acts[1] - s.acts[0] + 1), 0);
  rec('Structure', '53 activities in continuous ranges 1–53 and 9 assessments, one per part', actTotal === 53 && D.SECTIONS.filter((s) => s.acts).every((s, i, a) => (i === 0 ? s.acts[0] === 1 : s.acts[0] === a[i - 1].acts[1] + 1)) && D.SECTIONS.filter((s) => s.assessment).map((s) => s.assessment).join() === '1,2,3,4,5,6,7,8,9');
  rec('Structure', 'Activity ranges per part: I 1–3, II 4–7, III 8–10, IV 11–17, V 18–27, VI 28–33, VII 34–38, VIII 39–42, IX 43–53', D.SECTIONS.filter((s) => s.acts).map((s) => s.acts.join('-')).join() === '1-3,4-7,8-10,11-17,18-27,28-33,34-38,39-42,43-53');
  rec('Structure', 'Sensitive activities flagged for a privacy reminder (36, 38–42)', D.SENSITIVE_ACTIVITIES.join() === '36,38,39,40,41,42');
  rec('Structure', 'English titles follow the manual’s contents', ['Linking People and Productivity', 'Influencing Productivity', 'People, Productivity and Planning', 'Recruiting Productive People', 'How to Encourage Staff Productivity?', 'Workplace and Productivity', 'Workplace Culture and Productivity', 'Managing Employee Complexities', 'Business Relations and Productivity'].every((t, i) => D.SECTIONS[i + 1].title.en === t));

  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 10000 }); await pg.waitForTimeout(900);
  const before = await pg.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  const reg = await pg.evaluate(() => { const l = SIYBModules.list(); const m = SIYBModules.get('peopleproductivity'); return { ids: l.map((x) => x.id + ':' + x.order).join(), m: m && { order: m.order, group: m.group, g: m.external.global, r: m.external.rootSelector, b: m.external.bodyClass, badge: m.external.badge, modes: m.modes.join(), ar: m.title.ar, en: m.title.en } }; });
  rec('Registry', 'Registered in group iyb at order 7 immediately after Record Keeping (6), before Help (99)', reg.m && reg.m.order === 7 && reg.m.group === 'iyb' && /recordkeeping:6,peopleproductivity:7,help:99$/.test(reg.ids), reg.ids);
  rec('Registry', 'id/global/root/body class/badge as approved', reg.m && reg.m.g === 'SIYBPeopleProductivity' && reg.m.r === '#ppRoot' && reg.m.b === 'mode-peopleproductivity' && reg.m.badge === 'PP' && reg.m.modes === 'peopleproductivity');
  rec('Registry', 'Titles: «العاملون والإنتاجية» / People and Productivity (no "SIYB" in the title)', reg.m && reg.m.ar === 'العاملون والإنتاجية' && reg.m.en === 'People and Productivity');
  rec('Registry', 'Existing module orders unchanged (gyb1 costing2 stock3 marketing4 planning5 recordkeeping6 help99)', ['gyb:1', 'costing:2', 'stock:3', 'marketing:4', 'planning:5', 'recordkeeping:6', 'help:99'].every((x) => reg.ids.includes(x)));
  await pg.click('.sidebar-group-head');
  const sb = await pg.evaluate(() => [...document.querySelectorAll('[data-tool-head]')].map((e) => e.dataset.toolHead).join());
  rec('Sidebar', 'Appears inside the IYB group directly after recordkeeping', /recordkeeping,peopleproductivity/.test(sb) && /peopleproductivity,help/.test(sb), sb);
  rec('Welcome', 'Module entry visible with its Arabic title', await pg.evaluate(() => document.body.innerText.includes('العاملون والإنتاجية')));
  await openPp(pg);
  const st = await pg.evaluate(() => ({ cls: document.body.classList.contains('mode-peopleproductivity'), others: ['gyb', 'stock', 'marketing', 'planning', 'recordkeeping'].some((m) => document.body.classList.contains('mode-' + m)), nav: document.querySelectorAll('[data-nav-group="peopleproductivity"] .global-nav-item').length, cards: document.querySelectorAll('#ppRoot .pp-card').length, badge: document.querySelector('#workspaceBadgeNumber').textContent, dir: document.documentElement.dir, acts: [...document.querySelectorAll('#ppRoot [data-act]')].map((b) => b.dataset.act) }));
  rec('Open', 'Opens with body class, no other mode class, no errors', st.cls && !st.others && errs.length === 0, errs.join('|'));
  rec('Open', 'Sub-menu: overview + intro + 9 parts + end matter = 12 items', st.nav === 12, String(st.nav));
  rec('Open', 'Overview shows 11 cards (intro, nine parts, end matter)', st.cards === 11, String(st.cards));
  rec('Open', 'Badge PP; Arabic default is RTL', st.badge === 'PP' && st.dir === 'rtl');
  rec('Collision', 'Every rendered data-act is "ppx-" prefixed (never pp-add / pp-del)', st.acts.length > 0 && st.acts.every((a) => /^ppx-/.test(a)), st.acts.slice(0, 3).join());
  const txt = ad(await pg.evaluate(() => document.querySelector('#ppRoot').innerText));
  rec('Content', 'Preliminary-translation notice, ILO attribution/disclaimers and SIYB-brand restriction present (Arabic)', /ترجمة أولية/.test(txt) && /CC BY-SA 3\.0 IGO/.test(txt) && /لم يُعدّها مكتب العمل الدولي/.test(txt) && /تأييد/.test(txt) && /SIYB/.test(txt) && /شعار/.test(txt));
  rec('Content', 'Privacy reminder on the overview: entries stay on the device; no names or health details', /لا تكتب أسماء/.test(txt));
  rec('Content', 'No ILO emblem, SIYB logo or any image/SVG artwork in the module', await pg.evaluate(() => document.querySelectorAll('#ppRoot img, #ppRoot svg, #ppRoot picture, #ppRoot canvas').length === 0));
  rec('Scope', 'Phase 1 has no inputs, forms, calculators or charts', await pg.evaluate(() => document.querySelectorAll('#ppRoot input,#ppRoot textarea,#ppRoot select,#ppRoot [data-calc],#ppRoot canvas').length === 0));
  let ok = true; const secs = ['intro', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'end'];
  for (const s of secs) { await pg.evaluate((x) => SIYBPeopleProductivity.open(x), s); await pg.waitForTimeout(100); const t = await pg.evaluate(() => document.querySelector('#ppRoot').innerText); if (!/لم تُضَف بعد/.test(t) || !/(?:المرحلة|المرحلة)/.test(t)) ok = false; }
  rec('Sections', 'All 11 sections open and show their contents list with a later-phase placeholder', ok);
  await pg.evaluate(() => SIYBPeopleProductivity.open('p4')); await pg.waitForTimeout(150);
  const p4 = await pg.evaluate(() => ({ lis: document.querySelectorAll('#ppRoot .pp-topics li').length, meta: document.querySelector('#ppRoot .pp-meta').innerText, credit: document.querySelectorAll('#ppRoot .pp-credit').length, line: document.querySelectorAll('#ppRoot .pp-credit-line').length }));
  rec('Sections', 'Part IV lists its 8 manual headings and Activities 11–17 / Assessment 4', p4.lis === 8 && /11/.test(p4.meta.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))) && /17/.test(p4.meta.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))), JSON.stringify(p4));
  rec('Sections', 'Section pages carry one short credit line and no full licence card (overview keeps the card)', p4.credit === 0 && p4.line === 1);
  await pg.evaluate(() => SIYBPeopleProductivity.open('home')); await pg.waitForTimeout(150);
  rec('Sections', 'Overview keeps the full Source and licence card', await pg.evaluate(() => document.querySelectorAll('#ppRoot .pp-credit').length === 1));
  await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600);
  const en = await pg.evaluate(() => ({ dir: document.documentElement.dir, lang: document.documentElement.lang, t: document.querySelector('#ppRoot').innerText, h: document.querySelector('#workspaceTitle').textContent, nav: document.querySelector('[data-nav-group="peopleproductivity"]').innerText }));
  rec('Language', 'English switch: LTR, English text only in module and its sub-menu', en.dir === 'ltr' && en.lang === 'en' && !AR.test(en.t) && !AR.test(en.nav) && /People and Productivity/.test(en.h), (en.t.match(/[؀-ۿ]+/g) || []).slice(0, 3).join());
  rec('Language', 'English notices: preliminary translation, English sole authority, ILO licence, SIYB brand restriction', /preliminary translation/.test(en.t) && /sole authority/.test(en.t) && /CC BY-SA 3\.0 IGO/.test(en.t) && /cannot use the SIYB brand name and logo/.test(en.t));
  await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(500);
  rec('Language', 'Back to Arabic restores RTL', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /العاملون والإنتاجية/.test(document.querySelector('#workspaceTitle').textContent)));
  await pg.evaluate(() => SIYBPeopleProductivity.open('p6')); await pg.waitForTimeout(600); await pg.evaluate(() => SIYBPeopleProductivity.open('home')); await pg.waitForTimeout(600);
  const sto = await pg.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  const added = Object.keys(sto).filter((k) => !(k in before));
  rec('Storage', 'Only siyb.iyb.peopleproductivity.v1 added (plus language key if toggled)', added.filter((k) => k !== 'siyb-language' && k !== 'siyb.language').join() === 'siyb.iyb.peopleproductivity.v1', added.join());
  const own = JSON.parse(sto['siyb.iyb.peopleproductivity.v1'] || '{}');
  rec('Storage', 'Header only: schemaVersion 1, moduleId "peopleproductivity"; no learner answers stored', own.schemaVersion === 1 && own.moduleId === 'peopleproductivity' && Object.keys(own).sort().join() === 'language,lastSection,moduleId,schemaVersion,updatedAt', Object.keys(own).join());
  rec('Storage', 'Other modules’ keys untouched', Object.keys(before).every((k) => k === 'siyb-language' || sto[k] === before[k]));
  await pg.evaluate(() => { localStorage.setItem('siyb.iyb.peopleproductivity.v1', '{bad json'); }); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  const cor = await pg.evaluate(() => ({ un: localStorage.getItem('siyb.iyb.peopleproductivity.v1.unreadable'), ok: !!document.querySelector('#ppRoot h2') }));
  rec('Storage', 'Unreadable stored data is copied to .unreadable and the module still opens', cor.un === '{bad json' && cor.ok);
  await pg.evaluate(() => { localStorage.setItem('siyb.iyb.peopleproductivity.v1', JSON.stringify({ schemaVersion: 1, moduleId: 'recordkeeping' })); localStorage.removeItem('siyb.iyb.peopleproductivity.v1.unreadable'); });
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  rec('Storage', 'A foreign moduleId is rejected (treated as unreadable)', await pg.evaluate(() => !!localStorage.getItem('siyb.iyb.peopleproductivity.v1.unreadable')));
  await pg.evaluate(() => SIYBPeopleProductivity.open('p5')); await pg.waitForTimeout(600); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  rec('Persistence', 'Last visited section restored after reload', await pg.evaluate(() => SIYBPeopleProductivity.current() === 'p5'));
  await pg.evaluate(() => { SIYBPeopleProductivityStore.reset(); });
  rec('Storage', 'reset() removes the module key and its .unreadable copy', await pg.evaluate(() => localStorage.getItem('siyb.iyb.peopleproductivity.v1') === null && localStorage.getItem('siyb.iyb.peopleproductivity.v1.unreadable') === null));
  const css = await pg.evaluate(async () => { const t = await (await fetch('styles/peopleproductivity.css')).text(); const sels = t.replace(/\/\*[\s\S]*?\*\//g, '').split('}').map((r) => r.split('{')[0].trim()).filter(Boolean).flatMap((s) => s.split(',').map((x) => x.trim())); return sels.filter((s) => !/^(@media.*|\.pp-.*)$/.test(s)); });
  rec('CSS', 'Every selector in peopleproductivity.css is pp- prefixed (no global rules)', css.length === 0, css.slice(0, 3).join());
  await pg.evaluate(() => document.querySelector('[data-tool-head="planning"]').click()); await pg.waitForTimeout(900);
  const plan = await pg.evaluate(() => ({ cls: document.body.classList.contains('mode-planning') && !document.body.classList.contains('mode-peopleproductivity'), h: document.querySelector('#pypRoot h2') && getComputedStyle(document.querySelector('#pypRoot h2')).fontSize }));
  rec('CSS', 'Planning still renders unchanged beside People and Productivity (h2 19px)', plan.cls && plan.h === '19px');
  for (const [w, h] of [[375, 700], [768, 900], [1280, 800]]) { await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(250); await openPp(pg); for (const s of ['home', 'p4', 'end']) { await pg.evaluate((x) => SIYBPeopleProductivity.open(x), s); await pg.waitForTimeout(150); const ov = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); rec('Responsive', `No horizontal overflow at ${w}px (${s})`, ov <= 1, String(ov)); } }
  await pg.setViewportSize({ width: 1280, height: 800 });
  for (const t of ['marketing', 'stock', 'planning', 'recordkeeping']) { await pg.evaluate((x) => document.querySelector(`[data-tool-head="${x}"]`).click(), t); await pg.waitForTimeout(800); rec('Regression', t + ' still opens', await pg.evaluate((x) => document.body.classList.contains('mode-' + x) && !document.body.classList.contains('mode-peopleproductivity'), t)); }
  rec('Console', 'No page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
