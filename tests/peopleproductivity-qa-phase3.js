/* IYB People and Productivity QA – Phase 3 (Parts III–IV, Activities 8–17, Assessments 3–4).
 * Run: node tests/peopleproductivity-qa-phase3.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const AR = /[؀-ۿ]/;
const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const KEY = 'siyb.iyb.peopleproductivity.v1';
async function openPp(pg) {
  const o = await pg.evaluate(() => !!document.querySelector('[data-tool-head="peopleproductivity"]') && document.querySelector('[data-tool-head="peopleproductivity"]').offsetParent !== null);
  if (!o) await pg.click('.sidebar-group-head');
  await pg.evaluate(() => document.querySelector('[data-tool-head="peopleproductivity"]').click()); await pg.waitForFunction(() => window.SIYBPeopleProductivity && document.querySelector('#ppRoot'), null, { timeout: 8000 }); await pg.waitForTimeout(400);
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBPeopleProductivity.open(x), id); await pg.waitForTimeout(200); };
const text = async (pg) => ad(await pg.evaluate(() => document.querySelector('#ppRoot').innerText));
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(600); } };
(async () => {
  // ---------- static ----------
  const W = { SIYB_PP_CONTENT: {} };
  ['content-intro', 'content-part1', 'content-part2', 'content-part3', 'content-part4', 'activities', 'assessments', 'activities-p34', 'assessments-p34'].forEach((f) => new Function('window', read('src/modules/peopleproductivity-' + f + '.js'))(W));
  const C = W.SIYB_PP_CONTENT, AC = W.SIYB_PP_ACTIVITIES.A, AS = W.SIYB_PP_ASSESSMENTS.S;
  rec('Scope', 'Content defined for Introduction and Parts I–IV only; Activities 1–17 and Assessments 1–4 only', Object.keys(C).sort().join() === 'intro,p1,p2,p3,p4' && Object.keys(AC).join() === Array.from({ length: 17 }, (_, i) => i + 1).join() && Object.keys(AS).join() === '1,2,3,4');
  const flat3 = JSON.stringify([C.p3, C.p4, Object.fromEntries(Object.entries(AC).filter(([k]) => +k >= 8)), AS[3], AS[4]]);
  rec('Scope', 'No Part V–IX content in the Phase 3 data (Maslow, motivation techniques, health and safety, workplace culture, employee problems)', !/Maslow|Hierarchy of Needs|Needs level|occupational safety and health\b(?! policy)|Good housekeeping|Troubled|Code of conduct/i.test(flat3.replace(/Occupation safety and health policy/g, '')));
  const seq = (c) => c.blocks.filter((b) => b.t === 'act' || b.t === 'assess').map((b) => b.t[0] + b.n).join();
  rec('Order', 'Source order: Part III = Act 8, 9, 10, Assessment 3; Part IV = Act 11, 12, 13, 14, 15, 16, 17, Assessment 4', seq(C.p3) === 'a8,a9,a10,a3' && seq(C.p4) === 'a11,a12,a13,a14,a15,a16,a17,a4');
  rec('Key', 'Assessment 3 key = b, a (printed p. 103)', AS[3].q.map((q) => 'abc'[q.key]).join() === 'b,a');
  rec('Key', 'Assessment 4 key = b, a, c, a, c (printed p. 103)', AS[4].q.map((q) => 'abc'[q.key]).join() === 'b,a,c,a,c');
  rec('Key', 'Assessment option wording verbatim (spot-check Q1 of A3, Q4 of A4, Q5 of A4)', AS[3].q[0].o[1].en === 'b. how people and their jobs are arranged in a business.' && AS[4].q[3].o[0].en === 'a. treating male and female candidates differently.' && AS[4].q[4].o[2].en === 'c. which are not harmful to their physical and mental health');
  rec('Content', 'English wording verbatim (definitions, steps, summaries, quote)', /An organization structure refers to the way that an organization arranges people and jobs so that its work can be performed and its goals can be met\./.test(flat3) && /Human Resource Management \(HRM\) is the strategic process of recruiting people, training and coaching them, and motivating and rewarding them\./.test(flat3) && /Step 3: Choose the right person - Do not select the person for reasons not linked to the job itself\./.test(flat3) && /Forced labour is any work or service that people are forced to do against their will, under the threat of some form of penalty\./.test(flat3) && /Employing staff is a serious matter\./.test(flat3));
  rec('Content', 'Activity 11 table: six tasks with 20, 70, 10, 10, 20, 20 hours and total 150', JSON.stringify(AC[11].blocks[1].rows.map((r) => r[1])) === JSON.stringify(['20', '70', '10', '10', '20', '20', '150']));
  rec('Content', 'Printed answers only for Activities 9, 11, 13, 15 (8, 10, 12, 14, 16, 17 have none)', [9, 11, 13, 15].every((n) => AC[n].answer && AC[n].answerRef) && [8, 10, 12, 14, 16, 17].every((n) => !AC[n].answer));
  rec('Content', 'Job-description template (10 fields) and the printed example/answer carry the printed values (Express General Store, Messenger, $2000/month, 056 6823889)', AC[13].blocks[2].items.length === 10 && /Express General Store/.test(JSON.stringify(C.p4)) && /\$2000\/month/.test(flat3) && /056 6823889/.test(flat3) && /Sep 1st/.test(flat3));
  rec('Content', 'Employment agreement: 8 labelled fields and the printed model ($550/month, six days sick leave, 7%)', AC[15].blocks.find((b) => b.t === 'form').items.length === 8 && /\$550\/month/.test(flat3) && /Six days of paid sick leave and ten days of holidays\./.test(flat3) && /7% of the wage is paid/.test(flat3));
  rec('Content', 'Activity 15: documented correction “trial day” (printed “trail day”) with a visible note', /Test by conducting a trial day/.test(flat3) && !/Test by conducting a trail day/.test(flat3) && /printed English text reads “trail day”/.test(flat3));
  rec('Content', 'Activity 9 answer outline: Director; Accounting & Finance and Purchasing & Stock managers; Retail Manager with two supervisors and sales staff; Wholesale Manager with sales staff', (() => { const t = AC[9].answer[1].tree; const n = (x) => 1 + (x.kids || []).reduce((s, k) => s + n(k), 0); return t.name.en === 'Director (business owner)' && t.kids.length === 4 && n(t) === 10; })());
  rec('Content', 'Dunder Cement outline lists Aashana with Sales (4), Package & Delivery (3) and Production (3)', (() => { const t = C.p3.blocks.find((b) => b.t === 'tree').tree; return t.kids.map((k) => k.kids.length).join() === '4,3,3'; })());
  rec('Content', 'Part IV has the printed headings 1., 1.1, 1.2, 1.3, 1.4, 2., 3.', C.p4.blocks.filter((b) => b.t === 'h2').map((b) => b.no).join() === '1.,1.1,1.2,1.3,1.4,2.,3.');
  const shell = read('src/modules/peopleproductivity.js');
  rec('Scope', 'No calculator, chart builder or org-chart builder code added (outline lists only)', !/<canvas|createElementNS|<svg|chartBuilder/i.test(shell.split('\n').slice(3).join('\n')));
  rec('Credit', 'No credit line / licence card reintroduced', !/creditLine|const credit|pp-credit/.test(shell));
  rec('Credit', 'Help module unchanged and still lists People and Productivity', /People and Productivity/.test(read('src/modules/help.js')));

  // ---------- browser ----------
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 10000 }); await pg.waitForTimeout(900);
  await pg.evaluate((k) => { localStorage.removeItem(k); }, KEY);
  await openPp(pg);
  for (const id of ['p3', 'p4']) { await go(pg, id); const t = await text(pg); rec('Sections', `${id}: available with content, no placeholder (Arabic)`, !/لم تُضَف بعد/.test(t) && AR.test(t) && await pg.evaluate(() => document.querySelectorAll('#ppRoot .pp-content > *').length > 5)); }
  await go(pg, 'p9'); rec('Sections', 'Part IX is now available (no placeholder; Phase 6)', await pg.evaluate(() => !document.querySelector('#ppRoot .pp-placeholder') && document.querySelectorAll('#ppRoot details.pp-act').length === 11));
  rec('Storage', 'Opening Parts III and IV creates no storage record', (await pg.evaluate((k) => localStorage.getItem(k), KEY)) === null);
  await go(pg, 'p3');
  const p3 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), h: document.querySelectorAll('#ppRoot .pp-h2').length, tree: document.querySelectorAll('#ppRoot .pp-tree').length, openCnt: document.querySelectorAll('#ppRoot details[open]').length, keys: document.querySelectorAll('#ppRoot .pp-keymark').length, lead: /Summary|الملخص/.test(document.querySelector('#ppRoot .pp-summary').innerText) }));
  rec('Part III', 'Activities 8–10 and Assessment 3 in source order; two headings; outline chart; all closed; no key visible', p3.order === 'ppAct8,ppAct9,ppAct10,ppAssess3' && p3.h === 2 && p3.tree === 1 && p3.openCnt === 0 && p3.keys === 0, JSON.stringify(p3));
  await pg.click('#ppAct9 summary'); await pg.waitForTimeout(150);
  rec('Activity 9', 'Opens with the Hassan scenario and one answer field; printed answer hidden until requested', await pg.evaluate(() => document.querySelector('#ppAct9').open && document.querySelectorAll('#ppAct9 textarea').length === 1 && !document.querySelector('#ppAct9 .pp-answer') && !!document.querySelector('#ppAct9 .pp-appnote')));
  await pg.click('#ppAct9 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 9', 'Printed answer shows the 10-node outline of the Hassan structure', await pg.evaluate(() => document.querySelectorAll('#ppAct9 .pp-answer .pp-node').length === 10));
  await pg.click('#ppAct8 summary'); await pg.fill('#ppf-a8-q1', 'Five people'); await pg.waitForTimeout(700);
  const st = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
  rec('Storage', 'Record created only after input: activities.a8.q1 saved, lastSection p3', st && st.activities.a8.q1 === 'Five people' && st.lastSection === 'p3' && st.moduleId === 'peopleproductivity');
  const pick = async (n, q, o) => pg.click(`#ppAssess${n} input[data-pp-q="${n}:${q}"][value="${'abcd'[o]}"]`);
  const keyCount = (n) => pg.evaluate((x) => document.querySelectorAll(`#ppAssess${x} .pp-opt.key`).length, n);
  await pg.click('#ppAssess3 [data-act="ppx-acheck"]'); await pg.waitForTimeout(150);
  rec('Assessment 3', 'Checking with unanswered questions shows a message and reveals nothing', await pg.evaluate(() => !!document.querySelector('#ppAssess3 .pp-warnmsg')) && (await keyCount(3)) === 0);
  await pick(3, 0, 1); await pick(3, 1, 2);
  rec('Assessment 3', 'Answering does not reveal the key', (await keyCount(3)) === 0);
  await pg.click('#ppAssess3 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  rec('Assessment 3', 'After completion the key (b, a) and verdicts (one match, one non-match) are shown; no score/pass wording', await pg.evaluate(() => { const t = document.querySelector('#ppAssess3').innerText; return document.querySelectorAll('#ppAssess3 .pp-opt.key').length === 2 && document.querySelectorAll('#ppAssess3 .pp-verdict.ok').length === 1 && document.querySelectorAll('#ppAssess3 .pp-verdict.no').length === 1 && !/pass|score|certificate|نجاح|درجة|شهادة|%/i.test(t); }));
  await pg.click('#ppAssess3 [data-act="ppx-aretry"]'); await pg.waitForTimeout(150);
  rec('Assessment 3', 'Try again clears answers and hides the key', (await keyCount(3)) === 0 && await pg.evaluate(() => document.querySelectorAll('#ppAssess3 input:checked').length === 0));
  await pg.click('#ppAssess3 [data-act="ppx-akey"]'); await pg.waitForTimeout(150);
  rec('Assessment 3', 'Explicit “show the answer key” reveals it without answering', (await keyCount(3)) === 2); await pg.click('#ppAssess3 [data-act="ppx-aretry"]');
  // Part IV
  await go(pg, 'p4');
  const p4 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), h: [...document.querySelectorAll('#ppRoot .pp-h2')].map((e) => e.innerText.trim().split(/\s/)[0]).join(), kv: document.querySelectorAll('#ppRoot .pp-tbl-kv').length, openCnt: document.querySelectorAll('#ppRoot details[open]').length, cases: document.querySelectorAll('#ppRoot .pp-case').length }));
  rec('Part IV', 'Activities 11–17 and Assessment 4 in source order; seven headings; job-description template and printed example tables', p4.order === 'ppAct11,ppAct12,ppAct13,ppAct14,ppAct15,ppAct16,ppAct17,ppAssess4' && p4.h.split(',').length === 7 && p4.kv === 2 && p4.openCnt === 0, JSON.stringify(p4));
  await pg.click('#ppAct11 summary'); await pg.waitForTimeout(150);
  const a11 = await pg.evaluate(() => ({ rows: document.querySelectorAll('#ppAct11 .pp-tbl-a11 tbody tr').length, t: document.querySelector('#ppAct11 .pp-tbl-a11').innerText, ta: document.querySelectorAll('#ppAct11 textarea').length }));
  rec('Activity 11', 'Printed task table (7 rows incl. total 150) and three question fields', a11.rows === 7 && /150/.test(ad(a11.t)) && a11.ta === 3);
  await pg.click('#ppAct11 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 11', 'Printed answer: 150 hours, four people, subcontract cleaning and delivery', await pg.evaluate(() => { const t = document.querySelector('#ppAct11 .pp-answer').innerText.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); return /150/.test(t) && /40/.test(t) && (/four people|أربعة أشخاص/.test(t)) && /subcontract|التعاقد من الباطن/.test(t); }));
  await pg.click('#ppAct13 summary'); await pg.waitForTimeout(150);
  rec('Activity 13', 'Opens with the 10-field job-description form', await pg.evaluate(() => document.querySelectorAll('#ppAct13 .pp-formrow textarea').length === 10 && [...document.querySelectorAll('#ppAct13 .pp-formrow label.pp-fieldlabel')].every((l) => document.getElementById(l.htmlFor))));
  await pg.fill('#ppf-a13-title', 'Messenger'); await pg.waitForTimeout(700);
  rec('Storage', 'Activity 13 field stored under activities.a13.title', (await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a13.title, KEY)) === 'Messenger');
  await pg.click('#ppAct13 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 13', 'Printed answer shows the completed Messenger description (10 rows); typed input preserved', await pg.evaluate(() => document.querySelectorAll('#ppAct13 .pp-answer .pp-tbl-kv tbody tr').length === 10 && document.querySelector('#ppf-a13-title').value === 'Messenger'));
  await pg.click('#ppAct15 summary'); await pg.waitForTimeout(150);
  rec('Activity 15', 'Two question fields plus an 8-field agreement form', await pg.evaluate(() => document.querySelectorAll('#ppAct15 textarea').length === 10 && document.querySelectorAll('#ppAct15 .pp-formrow').length === 8));
  await pg.click('#ppAct15 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 15', 'Printed answer shows “trial day” with the correction note and the 8-row agreement', await pg.evaluate(() => { const a = document.querySelector('#ppAct15 .pp-answer'); const t = a.innerText; const body = [...a.querySelectorAll('p:not(.pp-appnote)')].map((p) => p.innerText).join(' '); return /trial day|يوم تجريبي/.test(t) && !/trail day/.test(body) && document.querySelectorAll('#ppAct15 .pp-answer .pp-tbl-kv tbody tr').length === 8 && !!document.querySelector('#ppAct15 .pp-answer .pp-appnote'); }));
  for (const n of [12, 14, 16, 17]) { await pg.click(`#ppAct${n} summary`); await pg.waitForTimeout(100); }
  rec('Activities 12, 14, 16, 17', 'Free-text only (4, 1, 1, 1 fields) and no printed answer button', await pg.evaluate(() => [[12, 4], [14, 1], [16, 1], [17, 1]].every(([n, k]) => document.querySelectorAll(`#ppAct${n} textarea`).length === k && document.querySelectorAll(`#ppAct${n} [data-act="ppx-ans"]`).length === 0)));
  await pick(4, 0, 1); await pick(4, 1, 0); await pick(4, 2, 2); await pick(4, 3, 0); await pick(4, 4, 2);
  rec('Assessment 4', 'Five answered questions do not reveal the key', (await keyCount(4)) === 0);
  await pg.click('#ppAssess4 [data-act="ppx-acheck"]'); await pg.waitForTimeout(250);
  rec('Assessment 4', 'After completion the key (b, a, c, a, c) is shown with five matches and the page reference', await pg.evaluate(() => document.querySelectorAll('#ppAssess4 .pp-opt.key').length === 5 && document.querySelectorAll('#ppAssess4 .pp-verdict.ok').length === 5 && /103/.test(document.querySelector('#ppAssess4').innerText.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)))));
  await pg.waitForTimeout(500);
  const fin = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
  rec('Storage', 'Single key; groups activities/assessments; assessments.s4 stored; no extra module keys', fin.assessments.s4.q4 === 2 && fin.assessments.s4.checked === true && Object.keys(fin).sort().join() === 'activities,assessments,language,lastSection,moduleId,schemaVersion,updatedAt' && (await pg.evaluate(() => Object.keys(localStorage).filter((k) => /peopleproductivity/.test(k)).join())) === KEY);
  // reload / persistence
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  rec('Persistence', 'After reload: Part IV restored, Assessment 4 still checked, Activity 13 input present', await pg.evaluate(() => { document.querySelector('#ppAct13').open = true; return SIYBPeopleProductivity.current() === 'p4' && document.querySelectorAll('#ppAssess4 .pp-opt.key').length === 5 && document.querySelector('#ppf-a13-title').value === 'Messenger'; }));
  // recovery
  await pg.evaluate((k) => localStorage.setItem(k, '{bad'), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p4');
  rec('Recovery', 'Unreadable data copied to .unreadable; Part IV opens with empty fields and no new record', await pg.evaluate((k) => localStorage.getItem(k + '.unreadable') === '{bad' && localStorage.getItem(k) === '{bad' && [...document.querySelectorAll('#ppRoot textarea')].every((t) => t.value === ''), KEY));
  await pg.evaluate((k) => { localStorage.removeItem(k); localStorage.removeItem(k + '.unreadable'); }, KEY); await pg.reload(); await pg.waitForTimeout(800); await openPp(pg);
  // language
  for (const id of ['p3', 'p4']) {
    await lang(pg, 'en'); await go(pg, id); const en = await pg.evaluate(() => ({ t: document.querySelector('#ppRoot').innerText, dir: document.documentElement.dir }));
    await lang(pg, 'ar'); await go(pg, id); const ar = await pg.evaluate(() => ({ t: document.querySelector('#ppRoot').innerText, dir: document.documentElement.dir }));
    rec('Language', `${id}: English is LTR with no Arabic text; Arabic is RTL`, en.dir === 'ltr' && !AR.test(en.t) && ar.dir === 'rtl' && AR.test(ar.t), (en.t.match(/[؀-ۿ]+/g) || []).slice(0, 3).join());
  }
  await lang(pg, 'en'); await go(pg, 'p3');
  rec('Language', 'English Part III carries the manual wording', /Setting up an organizational structure/.test(await text(pg)) && /Dunder Cement and Construction Company/.test(await text(pg)));
  await go(pg, 'p4'); rec('Language', 'English Part IV: official names (Express General Store) and headings intact', /Express General Store/.test(await text(pg)) && /Avoid discrimination to obtain the best employees/.test(await text(pg)));
  await go(pg, 'p3'); rec('Credit', 'Section pages have no credit/licence line or Help link', await pg.evaluate(() => document.querySelectorAll('#ppRoot .pp-credit,#ppRoot .pp-credit-line,#ppRoot [data-welcome-tool="help"]').length === 0));
  await go(pg, 'home'); rec('Credit', 'Overview: no licence card, one Help link, Introduction, Parts I–IX and the end matter marked Available', await pg.evaluate(() => document.querySelectorAll('#ppRoot [data-welcome-tool="help"]').length === 1 && document.querySelectorAll('#ppRoot .pp-status.ready').length === 11));
  await lang(pg, 'ar');
  for (const [w, h] of [[375, 700], [768, 900], [1280, 800]]) {
    await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(250);
    for (const id of ['p3', 'p4']) {
      await go(pg, id); await pg.evaluate(() => document.querySelectorAll('details.pp-act').forEach((d) => { d.open = true; })); await pg.evaluate(() => document.querySelectorAll('[data-act="ppx-ans"]').forEach((b) => b.click())); await pg.waitForTimeout(150);
      const o = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); rec('Responsive', `No horizontal overflow at ${w}px (${id}, answers open)`, o <= 1, String(o));
    }
  }
  await pg.setViewportSize({ width: 375, height: 700 }); await go(pg, 'p4');
  rec('Responsive', 'Key–value tables stack at 375px', await pg.evaluate(() => getComputedStyle(document.querySelector('#ppRoot .pp-tbl-kv th')).display === 'block'));
  await pg.setViewportSize({ width: 1280, height: 900 });
  await go(pg, 'p4'); await pg.focus('#ppAct12 summary'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(150);
  rec('Accessibility', 'Cards open by keyboard; all textareas labelled; radio groups in fieldsets with legends (5 in Part IV)', await pg.evaluate(() => document.querySelector('#ppAct12').open && [...document.querySelectorAll('#ppRoot textarea')].every((t) => t.getAttribute('aria-label')) && document.querySelectorAll('#ppRoot fieldset legend').length === 5));
  rec('Collision', 'Every data-act is ppx- prefixed; ids unique', await pg.evaluate(() => { const ids = [...document.querySelectorAll('#ppRoot [id]')].map((e) => e.id); return [...document.querySelectorAll('#ppRoot [data-act]')].every((b) => /^ppx-/.test(b.dataset.act)) && new Set(ids).size === ids.length; }));
  rec('Console', 'No page errors during the Phase 3 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  await go(pg, 'home');
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } }); await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'p4'); await pg.click('#ppAct13 summary');
    rec('Offline', 'With the network off (service worker active) Part IV, Activity 13 and Assessment 4 still render', swOk && await pg.evaluate(() => document.querySelectorAll('#ppAct13 .pp-formrow').length === 10 && document.querySelectorAll('#ppAssess4 fieldset').length === 5));
  } catch (e) { rec('Offline', 'Module works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
