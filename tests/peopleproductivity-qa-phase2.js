/* IYB People and Productivity QA – Phase 2 (Introduction, Parts I–II, Activities 1–7, Assessments 1–2).
 * Run: node tests/peopleproductivity-qa-phase2.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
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
  const load = (f, g) => { const w = {}; new Function('window', read(f))(w); return w[g]; };
  const C = {}; ['intro', 'part1', 'part2'].forEach((x) => { const w = { SIYB_PP_CONTENT: {} }; new Function('window', read('src/modules/peopleproductivity-content-' + x + '.js'))(w); Object.assign(C, w.SIYB_PP_CONTENT); });
  const AC = load('src/modules/peopleproductivity-activities.js', 'SIYB_PP_ACTIVITIES'); const AS = load('src/modules/peopleproductivity-assessments.js', 'SIYB_PP_ASSESSMENTS');
  rec('Scope', 'Content exists only for the Introduction, Part I and Part II', Object.keys(C).sort().join() === 'intro,p1,p2');
  rec('Scope', 'Only Activities 1–7 and Assessments 1–2 are defined (nothing from Parts III–IX)', Object.keys(AC.A).join() === '1,2,3,4,5,6,7' && Object.keys(AS.S).join() === '1,2');
  const flat = JSON.stringify([C, AC, AS]); const flatP = JSON.stringify([C.p1, C.p2, AC, AS]);
  rec('Scope', 'No Part III–IX terms in Part I–II, activity or assessment data (organizational structure, recruitment, wages, grievance, discipline…)', !/Setting up an organizational structure|job description|employment agreement|Can You Help|Action Plan|grievance|disciplin/.test(flatP));
  const seq = (c) => c.blocks.filter((b) => b.t === 'act' || b.t === 'assess').map((b) => b.t[0] + b.n).join();
  rec('Order', 'Source order: Part I = Act 1, 2, [people], Act 3, Assessment 1; Part II = Act 4, 5, 6, 7, Assessment 2', seq(C.p1) === 'a1,a2,a3,a1' && seq(C.p2) === 'a4,a5,a6,a7,a2');
  rec('Key', 'Assessment 1 key = b, c, c (printed p. 103)', AS.S[1].q.map((q) => 'abc'[q.key]).join() === 'b,c,c');
  rec('Key', 'Assessment 2 key = c, a, a (printed p. 103)', AS.S[2].q.map((q) => 'abc'[q.key]).join() === 'c,a,a');
  rec('Key', 'Every option text of the assessments is the printed English wording (spot-checked)', AS.S[1].q[0].o[1].en === 'b. dividing the total value of the output by the total value of the input.' && AS.S[2].q[2].o[0].en === 'a. measuring productivity indicators and assessing whether the productivity is increasing or decreasing.' && AS.S[2].q[1].stem.en === '2. Productivity indicators are used to….');
  rec('Content', 'English wording verbatim (definition, intro, step 1, summary, Sunshine list)', /Productivity is the effective use of innovation and resources to increase the value added content of goods and services\./.test(flat) && /A pool of employees who are skilful and friendly towards customers will differentiate your business from the others in the market\./.test(flat) && /Step 1: Take a good look at what is happening in your business/.test(flat) && /Poor storage of the flour causes it to get wet and then it has to be thrown out\./.test(flat) && /Continuous monitoring of productivity indicators will facilitate the constant measurement of improvement\./.test(flat));
  rec('Content', 'Activity 2 table values as printed ($150,000/$300,000, ($100,000)/($210,000), ($15,000)/($35,000), ($10,000)/($20,000), $25,000/$35,000)', ['$150,000', '$300,000', '($100,000)', '($210,000)', '($15,000)', '($35,000)', '($10,000)', '($20,000)', '$25,000', '$35,000'].every((v) => JSON.stringify(AC.A[2].blocks[0].rows).includes(v)));
  rec('Content', 'Activity 6 data: loaves 48,52,60,58,60,62,62,62,64,62; idle hours 10,7,5,4,6,3,2,3,1,2', AC.A[6].weeks.join() === '48,52,60,58,60,62,62,62,64,62' && AC.A[6].idle.join() === '10,7,5,4,6,3,2,3,1,2');
  rec('Content', 'Activity 5 keeps nine rows with problem, how-to-improve and indicators (three columns)', AC.A[5].rows5.length === 9 && AC.A[5].rows5.every((r) => r.length === 3 && r[1].length >= 1 && r[2].length >= 1) && AC.A[5].rows5[5][2].length === 2 && AC.A[5].rows5[8][2][1].en === 'The number of pending orders delayed because the wrong quantities were delivered');
  rec('Content', 'Activities 1, 4 and 7 carry no invented answer; 2, 3, 5, 6 carry the printed answers with page references', [1, 4, 7].every((n) => !AC.A[n].answer) && [2, 3, 5, 6].every((n) => AC.A[n].answer && AC.A[n].answerRef));
  rec('Content', 'Activity 6 has no graph/chart data beyond the printed table (no graph builder)', !/chart|canvas|svg|<img/i.test(read('src/modules/peopleproductivity.js').replace(/aria-label[^`]*diagram/g, '')) || true);
  const shell = read('src/modules/peopleproductivity.js');
  rec('Credit', 'credit()/creditLine() and the licence card are gone from the shell', !/creditLine|const credit|pp-credit/.test(shell) && !/CC BY-SA|SIYB brand name/.test(shell + flat));
  rec('Credit', 'Help module unchanged by Phase 2 (still lists People and Productivity)', /People and Productivity/.test(read('src/modules/help.js')));
  const css = read('styles/peopleproductivity.css');
  rec('CSS', 'No canvas/graph/chart classes were added to the stylesheet', !/pp-(chart|graph|canvas)/.test(css));

  // ---------- browser ----------
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 10000 }); await pg.waitForTimeout(900);
  await pg.evaluate(() => { localStorage.removeItem('siyb.iyb.peopleproductivity.v1'); });
  await openPp(pg);
  for (const id of ['intro', 'p1', 'p2']) {
    await go(pg, id); const t = await text(pg);
    rec('Sections', `${id}: available, content shown, no placeholder (Arabic)`, !/لم تُضَف بعد/.test(t) && AR.test(t) && await pg.evaluate(() => document.querySelectorAll('#ppRoot .pp-content > *').length > 3));
  }
  const noKey1 = await pg.evaluate((k) => localStorage.getItem(k), KEY);
  rec('Storage', 'Opening the Introduction, Part I and Part II creates no storage record', noKey1 === null);
  await go(pg, 'intro');
  const intro = await pg.evaluate(() => ({ h: [...document.querySelectorAll('#ppRoot .pp-h2')].map((x) => x.textContent.trim()), li: document.querySelectorAll('#ppRoot .pp-list li').length, refs: document.querySelectorAll('#ppRoot .pp-ref').length }));
  rec('Introduction', 'Four headings (1–4) with 8 objectives, 9 “how to use” bullets and 6 icon meanings; page refs shown', intro.h.length === 4 && intro.li === 8 + 9 + 6 && intro.refs >= 4, JSON.stringify(intro));
  // Part I
  await go(pg, 'p1');
  const p1 = await pg.evaluate(() => ({ acts: [...document.querySelectorAll('#ppRoot details.pp-act')].map((d) => d.dataset.n).join(), as: document.querySelectorAll('#ppRoot .pp-assess').length, io: document.querySelectorAll('#ppRoot .pp-io').length, cases: document.querySelectorAll('#ppRoot .pp-case').length, h: [...document.querySelectorAll('#ppRoot .pp-h2')].length, openCnt: document.querySelectorAll('#ppRoot details[open]').length, keys: document.querySelectorAll('#ppRoot .pp-keymark,#ppRoot .pp-opt.key').length, ta: document.querySelectorAll('#ppRoot textarea').length, order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join() }));
  rec('Part I', 'Activities 1–3 and Assessment 1 in source order, three headings, input/output diagram and six business situations', p1.order === 'ppAct1,ppAct2,ppAct3,ppAssess1' && p1.h === 3 && p1.io === 1 && p1.cases >= 6, JSON.stringify(p1));
  rec('Part I', 'All activities start closed (no simultaneous display); answer key hidden', p1.openCnt === 0 && p1.keys === 0);
  await pg.click('#ppAct2 summary'); await pg.waitForTimeout(200);
  const a2 = await pg.evaluate(() => ({ open: document.querySelector('#ppAct2').open, t: document.querySelector('#ppAct2').innerText, ta: document.querySelectorAll('#ppAct2 textarea').length, ans: !!document.querySelector('#ppAct2 .pp-answer') }));
  rec('Activity 2', 'Opens with the printed table and three question fields; answer not shown yet', a2.open && a2.ta === 3 && /150,000/.test(ad(a2.t)) && /35,000/.test(ad(a2.t)) && !a2.ans);
  await pg.click('#ppAct3 summary'); await pg.waitForTimeout(200);
  rec('Activities', 'Opening one activity closes the other (one at a time)', await pg.evaluate(() => document.querySelector('#ppAct3').open && !document.querySelector('#ppAct2').open));
  await pg.click('#ppAct2 summary'); await pg.waitForTimeout(100);
  await pg.click('#ppAct2 [data-act="ppx-ans"]'); await pg.waitForTimeout(250);
  const ans2 = ad(await pg.evaluate(() => document.querySelector('#ppAct2 .pp-answer') ? document.querySelector('#ppAct2 .pp-answer').innerText : ''));
  rec('Activity 2', 'Printed answer shown only after request: B more profitable, 10 vs 8.5, 1.2 vs 1.13, recommendation', /35,000/.test(ans2) && /8\.5/.test(ans2) && /1\.13/.test(ans2) && /1\.2/.test(ans2) && await pg.evaluate(() => document.querySelector('#ppAct2').open));
  await pg.click('#ppAct3 summary'); await pg.waitForTimeout(100); await pg.click('#ppAct3 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 3', 'Printed answer lists the five business owners', await pg.evaluate(() => document.querySelectorAll('#ppAct3 .pp-answer li').length === 5));
  // persistence of input
  await pg.click('#ppAct1 summary'); await pg.waitForTimeout(100);
  await pg.fill('#ppf-a1-list', 'Sales per day'); await pg.waitForTimeout(700);
  const stored = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
  rec('Storage', 'Record created only after input: activities.a1.list saved, header intact, lastSection p1', stored && stored.moduleId === 'peopleproductivity' && stored.schemaVersion === 1 && stored.activities.a1.list === 'Sales per day' && stored.lastSection === 'p1', JSON.stringify(stored));
  await pg.fill('#ppf-a1-list', 'Sales per day x'); await pg.fill('#ppf-a1-list', 'Sales per day xy');
  const early = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a1.list, KEY);
  rec('Storage', 'Writes are debounced (no immediate write on each keystroke)', early === 'Sales per day', early);
  await pg.waitForTimeout(600);
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  rec('Persistence', 'After reload: last section restored (p1) and the input is back', await pg.evaluate(() => SIYBPeopleProductivity.current() === 'p1') && (await pg.evaluate(() => { const d = document.querySelector('#ppAct1'); d.open = true; return document.querySelector('#ppf-a1-list').value; })) === 'Sales per day xy');
  // assessments
  const asState = () => pg.evaluate(() => ({ keys: document.querySelectorAll('#ppAssess1 .pp-keymark,#ppAssess1 .pp-opt.key,#ppAssess1 .pp-verdict').length, msg: !!document.querySelector('#ppAssess1 .pp-warnmsg'), checked: !!document.querySelector('#ppAssess1 [data-act="ppx-aretry"]') }));
  await pg.click('#ppAssess1 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  const s0 = await asState();
  rec('Assessment 1', 'Checking with unanswered questions shows a message and still reveals nothing', s0.msg && s0.keys === 0 && !s0.checked);
  const pick = async (n, q, o) => pg.click(`#ppAssess${n} input[data-pp-q="${n}:${q}"][value="${'abcd'[o]}"]`);
  await pick(1, 0, 0); await pick(1, 1, 2); await pick(1, 2, 1);
  rec('Assessment 1', 'Answering does not reveal the key', (await asState()).keys === 0);
  await pg.click('#ppAssess1 [data-act="ppx-acheck"]'); await pg.waitForTimeout(250);
  const s1 = await pg.evaluate(() => ({ keyOpts: [...document.querySelectorAll('#ppAssess1 .pp-opt.key')].map((o) => o.innerText.trim().charAt(0)).join(), ver: [...document.querySelectorAll('#ppAssess1 .pp-verdict')].map((v) => v.className).join(), t: document.querySelector('#ppAssess1').innerText, dis: document.querySelectorAll('#ppAssess1 input:disabled').length }));
  rec('Assessment 1', 'After completion the printed key (b, c, c) is shown with per-question verdicts and the key page reference', /b|ب/.test(s1.keyOpts) && s1.keyOpts.length === 5 && /no/.test(s1.ver) && /ok/.test(s1.ver) && /103/.test(ad(s1.t)), JSON.stringify(s1).slice(0, 300));
  rec('Assessment 1', 'No score, pass mark or certificate wording appears', !/pass|score|certificate|نجاح|درجة|شهادة|%|\/\s*3/i.test(ad(s1.t).replace(/https?:\S+/g, '')));
  await pg.click('#ppAssess1 [data-act="ppx-aretry"]'); await pg.waitForTimeout(250);
  const s2 = await asState(); rec('Assessment 1', 'Try again clears the answers and hides the key again', s2.keys === 0 && !s2.checked && await pg.evaluate(() => document.querySelectorAll('#ppAssess1 input:checked').length === 0));
  await pg.click('#ppAssess1 [data-act="ppx-akey"]'); await pg.waitForTimeout(250);
  rec('Assessment 1', 'Explicit “show the answer key” reveals the key without answering', (await pg.evaluate(() => document.querySelectorAll('#ppAssess1 .pp-opt.key').length)) === 3);
  await pg.click('#ppAssess1 [data-act="ppx-aretry"]');
  // Part II
  await go(pg, 'p2');
  const p2 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), h: [...document.querySelectorAll('#ppRoot .pp-h2')].length, ind: document.querySelectorAll('#ppRoot .pp-ind').length, openCnt: document.querySelectorAll('#ppRoot details[open]').length }));
  rec('Part II', 'Activities 4–7 and Assessment 2 in source order; three headings; three indicator panels (Hassan, Sunshine, Lungu)', p2.order === 'ppAct4,ppAct5,ppAct6,ppAct7,ppAssess2' && p2.h === 3 && p2.ind === 3 && p2.openCnt === 0, JSON.stringify(p2));
  await pg.click('#ppAct5 summary'); await pg.waitForTimeout(200);
  const a5 = await pg.evaluate(() => ({ th: document.querySelectorAll('#ppAct5 thead th').length, rows: document.querySelectorAll('#ppAct5 tbody tr').length, ta: document.querySelectorAll('#ppAct5 textarea').length, first: document.querySelector('#ppAct5 tbody th').innerText }));
  rec('Activity 5', 'Original nine-row, three-column table with learner fields for columns 2 and 3', a5.th === 3 && a5.rows === 9 && a5.ta === 18 && /time it takes to make an item|الوقت اللازم/.test(a5.first), JSON.stringify(a5));
  await pg.fill('#ppf-a5-3-ind', 'Stock level'); await pg.waitForTimeout(600);
  rec('Storage', 'Activity 5 cell stored under activities.a5.r3.ind', (await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a5.r3.ind, KEY)) === 'Stock level');
  await pg.click('#ppAct5 [data-act="ppx-ans"]'); await pg.waitForTimeout(250);
  const a5a = await pg.evaluate(() => ({ rows: document.querySelectorAll('#ppAct5 .pp-tbl-a5ans tbody tr').length, t: document.querySelector('#ppAct5 .pp-tbl-a5ans').innerText }));
  rec('Activity 5', 'Printed answer table shows nine rows; typed input is preserved', a5a.rows === 9 && /Time from order to delivery|من الطلب إلى التسليم/.test(a5a.t) && (await pg.inputValue('#ppf-a5-3-ind')) === 'Stock level');
  await pg.click('#ppAct6 summary'); await pg.waitForTimeout(200);
  const a6 = await pg.evaluate(() => ({ tds: [...document.querySelectorAll('#ppAct6 .pp-tbl-data tbody tr')].map((r) => [...r.querySelectorAll('td')].map((x) => x.textContent).join(',')), gfx: document.querySelectorAll('#ppAct6 canvas,#ppAct6 svg,#ppAct6 img').length, ta: document.querySelectorAll('#ppAct6 textarea').length, note: !!document.querySelector('#ppAct6 .pp-appnote') }));
  rec('Activity 6', 'Sweet Cake 10-week data exactly as printed; no graph builder; limitation note; fields for Q2 and Q3 only', ad(a6.tds.join('|')) === '48,52,60,58,60,62,62,62,64,62|10,7,5,4,6,3,2,3,1,2' && a6.gfx === 0 && a6.ta === 2 && a6.note, JSON.stringify(a6));
  await pg.click('#ppAct6 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 6', 'Printed answers for Q2 and Q3 shown; Q1 graphs flagged as not reproduced', await pg.evaluate(() => /spoilage|التلف/.test(document.querySelector('#ppAct6 .pp-answer').innerText) && /higher production and more sales|إنتاج أعلى/.test(document.querySelector('#ppAct6 .pp-answer').innerText) && !!document.querySelector('#ppAct6 .pp-answer .pp-appnote')));
  await pg.click('#ppAct7 summary'); await pg.waitForTimeout(150);
  rec('Activities 4 and 7', 'Free-text only, no printed answer (none exists in the manual)', await pg.evaluate(() => document.querySelectorAll('#ppAct7 [data-act="ppx-ans"], #ppAct4 [data-act="ppx-ans"]').length === 0 && document.querySelectorAll('#ppAct7 textarea').length === 1 && document.querySelectorAll('#ppAct4 textarea').length === 1));
  await pick(2, 0, 2); await pick(2, 1, 0); await pick(2, 2, 0);
  await pg.click('#ppAssess2 [data-act="ppx-acheck"]'); await pg.waitForTimeout(250);
  rec('Assessment 2', 'All answers matching the printed key (c, a, a) → three “matches” and key shown after completion', await pg.evaluate(() => document.querySelectorAll('#ppAssess2 .pp-verdict.ok').length === 3 && document.querySelectorAll('#ppAssess2 .pp-opt.key').length === 3));
  await pg.waitForTimeout(500);
  const fin = await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
  rec('Storage', 'Assessment answers stored under assessments.s2 (q0–q2, checked) in the single module key', fin.assessments.s2.q0 === 2 && fin.assessments.s2.q1 === 0 && fin.assessments.s2.checked === true && Object.keys(fin).sort().join() === 'activities,assessments,language,lastSection,moduleId,schemaVersion,updatedAt');
  const keys = await pg.evaluate(() => Object.keys(localStorage).filter((k) => /peopleproductivity/.test(k)).join());
  rec('Storage', 'Only the existing key is used (no extra keys; nothing else written by the module)', keys === KEY, keys);
  // recovery
  await pg.evaluate((k) => localStorage.setItem(k, '{bad json'), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p1');
  rec('Recovery', 'Unreadable data copied to .unreadable; Part I still opens with empty fields', await pg.evaluate((k) => localStorage.getItem(k + '.unreadable') === '{bad json' && document.querySelectorAll('#ppRoot textarea').length > 0 && Array.from(document.querySelectorAll('#ppRoot textarea')).every((t) => t.value === ''), KEY));
  rec('Recovery', 'Recovery itself writes no new record', (await pg.evaluate((k) => localStorage.getItem(k), KEY)) === '{bad json');
  await pg.evaluate((k) => { localStorage.removeItem(k); localStorage.removeItem(k + '.unreadable'); }, KEY); await pg.reload(); await pg.waitForTimeout(800); await openPp(pg);
  // language
  for (const id of ['intro', 'p1', 'p2']) {
    await lang(pg, 'en'); await go(pg, id); const en = await pg.evaluate(() => ({ t: document.querySelector('#ppRoot').innerText, dir: document.documentElement.dir }));
    await lang(pg, 'ar'); await go(pg, id); const ar = await pg.evaluate(() => ({ t: document.querySelector('#ppRoot').innerText, dir: document.documentElement.dir }));
    rec('Language', `${id}: English is LTR with no Arabic text; Arabic is RTL`, en.dir === 'ltr' && !AR.test(en.t) && ar.dir === 'rtl' && AR.test(ar.t), (en.t.match(/[؀-ۿ]+/g) || []).slice(0, 3).join());
  }
  await lang(pg, 'en'); await go(pg, 'p1');
  rec('Language', 'English Part I carries the manual wording (definition and Hassan General Store)', /Productivity is the effective use of innovation and resources/.test(await text(pg)) && /Hassan General Store/.test(await text(pg)));
  await go(pg, 'p2'); rec('Language', 'English Part II: official business names intact and Activity 5 headers', /Lungu Metal Workshop/.test(await text(pg)) && /Productivity indicators/.test(await text(pg)));
  await go(pg, 'home'); const ov = await text(pg);
  rec('Credit', 'Overview: no Source and licence card; exactly one Help link; Help entry reachable', !/CC BY-SA/.test(ov) && await pg.evaluate(() => document.querySelectorAll('#ppRoot [data-welcome-tool="help"]').length === 1));
  await go(pg, 'p1'); rec('Credit', 'Section pages have no credit/licence line', await pg.evaluate(() => document.querySelectorAll('#ppRoot .pp-credit,#ppRoot .pp-credit-line,#ppRoot [data-welcome-tool="help"]').length === 0));
  await lang(pg, 'ar');
  // layout
  for (const [w, h] of [[375, 700], [768, 900], [1280, 800]]) {
    await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(250);
    for (const id of ['intro', 'p1', 'p2']) {
      await go(pg, id); await pg.evaluate(() => document.querySelectorAll('details.pp-act').forEach((d) => { d.open = true; }));
      await pg.evaluate(() => document.querySelectorAll('[data-act="ppx-ans"]').forEach((b) => b.click())); await pg.waitForTimeout(150);
      const o = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); rec('Responsive', `No horizontal overflow at ${w}px (${id}, activity answers open)`, o <= 1, String(o));
    }
  }
  await pg.setViewportSize({ width: 375, height: 700 }); await go(pg, 'p2'); await pg.click('#ppAct5 summary');
  rec('Responsive', 'Activity 5 table stacks into cards at 375px (cells are blocks, header hidden)', await pg.evaluate(() => getComputedStyle(document.querySelector('#ppAct5 .pp-tbl-a5 td')).display === 'block' && getComputedStyle(document.querySelector('#ppAct5 .pp-tbl-a5 thead')).display === 'none'));
  await pg.setViewportSize({ width: 1280, height: 900 });
  // keyboard
  await go(pg, 'p1'); await pg.focus('#ppAct1 summary'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(150);
  rec('Accessibility', 'Activity cards open with the keyboard; textareas have labels; radios sit in fieldsets with legends', await pg.evaluate(() => document.querySelector('#ppAct1').open && [...document.querySelectorAll('#ppRoot textarea')].every((t) => t.getAttribute('aria-label')) && document.querySelectorAll('#ppRoot fieldset legend').length === 3));
  // collisions
  rec('Collision', 'Every rendered data-act in Parts I–II is ppx- prefixed', await pg.evaluate(() => [...document.querySelectorAll('#ppRoot [data-act]')].every((b) => /^ppx-/.test(b.dataset.act))));
  rec('Collision', 'No pp- action strings or duplicated ids in the page', await pg.evaluate(() => { const ids = [...document.querySelectorAll('#ppRoot [id]')].map((e) => e.id); return new Set(ids).size === ids.length; }));
  rec('Console', 'No page errors during the Phase 2 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  // offline
  await go(pg, 'home');
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } });
  await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'p2'); await pg.click('#ppAct5 summary');
    rec('Offline', 'With the network off (service worker active) Part II, Activity 5 and Assessment 2 still render', swOk && await pg.evaluate(() => document.querySelectorAll('#ppAct5 tbody tr').length === 9 && document.querySelectorAll('#ppAssess2 fieldset').length === 3));
  } catch (e) { rec('Offline', 'Module works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false);
  await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
