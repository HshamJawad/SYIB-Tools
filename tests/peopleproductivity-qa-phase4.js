/* IYB People and Productivity QA – Phase 4 (Parts V–VI, Activities 18–33, Assessments 5–6).
 * Run: node tests/peopleproductivity-qa-phase4.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const KEY = 'siyb.iyb.peopleproductivity.v1';
async function openPp(pg) {
  const o = await pg.evaluate(() => !!document.querySelector('[data-tool-head="peopleproductivity"]') && document.querySelector('[data-tool-head="peopleproductivity"]').offsetParent !== null);
  if (!o) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="peopleproductivity"]').click()); await pg.waitForFunction(() => window.SIYBPeopleProductivity && document.querySelector('#ppRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBPeopleProductivity.open(x), id); await pg.waitForTimeout(200); };
const text = async (pg) => ad(await pg.evaluate(() => document.querySelector('#ppRoot').innerText));
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(400); } };
(async () => {
  const W = { SIYB_PP_CONTENT: {} };
  ['content-part5', 'content-part6', 'activities', 'assessments', 'activities-p34', 'assessments-p34', 'activities-p56', 'assessments-p56'].forEach((f) => new Function('window', read('src/modules/peopleproductivity-' + f + '.js'))(W));
  const C = W.SIYB_PP_CONTENT, AC = W.SIYB_PP_ACTIVITIES.A, AS = W.SIYB_PP_ASSESSMENTS.S;
  rec('Scope', 'Activities 18–33 and Assessments 5–6 defined with the right numbers; Parts V and VI content defined', Array.from({ length: 16 }, (_, i) => i + 18).every((n) => AC[n]) && !AC[34] && AS[5] && AS[6] && !AS[7] && C.p5 && C.p6 && !C.p7);
  const seq = (c) => c.blocks.filter((b) => b.t === 'act' || b.t === 'assess').map((b) => b.t[0] + b.n).join();
  rec('Order', 'Part V = acts 18–27 then Assessment 5', seq(C.p5) === 'a18,a19,a20,a21,a22,a23,a24,a25,a26,a27,a5');
  rec('Order', 'Part VI = acts 28–33 then Assessment 6', seq(C.p6) === 'a28,a29,a30,a31,a32,a33,a6');
  rec('Key', 'Assessment 5 key = c, a, c, b, a (printed p. 103)', AS[5].q.map((q) => 'abc'[q.key]).join() === 'c,a,c,b,a');
  rec('Key', 'Assessment 6 key = b, a, c (printed p. 103)', AS[6].q.map((q) => 'abc'[q.key]).join() === 'b,a,c');
  rec('Key', 'Option wording verbatim (A5-Q1 c, A6-Q1 b)', AS[5].q[0].o[2].en === 'c. the need for a salary that is sufficient to ensure a decent standard of living.' && AS[6].q[0].o[1].en.includes('minimal occupational and health hazards'));
  rec('Content', 'Printed answers only for Activities 19, 23, 25, 29, 31, 32', [19, 23, 25, 29, 31, 32].every((n) => AC[n].answer && AC[n].answerRef) && [18, 20, 21, 22, 24, 26, 27, 28, 30, 33].every((n) => !AC[n].answer));
  rec('Content', 'Activity 32 has five fields; Activity 31 two; Activity 29 six workflow prompts', AC[32].blocks.filter((b) => b.t === 'field').length === 5 && AC[31].blocks.filter((b) => b.t === 'field').length === 2 && AC[29].blocks.find((b) => b.t === 'ul').items.length === 6);
  const f5 = JSON.stringify(C.p5), f6 = JSON.stringify(C.p6);
  rec('Content', 'Part V: five Maslow levels, six teamwork speech bubbles, summary of 8 points', C.p5.blocks.find((b) => b.t === 'levels').items.length === 5 && C.p5.blocks.find((b) => b.t === 'cases').items[0].bubbles.length === 6 && C.p5.blocks.find((b) => b.t === 'sum').items.length === 8);
  rec('Content', 'Part VI headings 1., 2., 2.1–2.5, 3., 4.', C.p6.blocks.filter((b) => b.t === 'h2').map((b) => b.no).join() === '1.,2.,2.1,2.2,2.3,2.4,2.5,3.,4.');
  rec('Content', 'Preserved as printed: “seven common types of waste” with six items; five S’s', /seven common types of waste/.test(f6) && C.p6.blocks.find((b) => b.t === 'ol' && b.items.length === 6 && b.head && /seven/.test(b.head.en)) && /Self-discipline/.test(f6));
  rec('Scope', 'No Part VII–IX content (culture, teamwork-building, conflict, employee problems, rights, HIV/AIDS) in Phase 4 data', !/workplace culture|HIV|discipline procedure|grievance|Can You Help/i.test(f5 + JSON.stringify([AC[18], AC[33]])));
  const shell = read('src/modules/peopleproductivity.js');
  rec('Scope', 'No chart / canvas / calculator added to the shell', !/<canvas|createElementNS|<svg/i.test(shell));
  rec('Credit', 'Help module still lists People and Productivity', /People and Productivity/.test(read('src/modules/help.js')));
  const sw = read('service-worker.js'); rec('Service worker', 'All four new scripts are in the app shell and version is 0.46.0', ['content-part5', 'content-part6', 'activities-p56', 'assessments-p56'].every((f) => sw.includes('peopleproductivity-' + f + '.js')) && /0\.46\.0/.test(sw));

  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 10000 }); await pg.waitForTimeout(900);
  await pg.evaluate((k) => localStorage.removeItem(k), KEY); await openPp(pg);
  for (const id of ['p5', 'p6']) { await go(pg, id); const t = await pg.evaluate(() => document.querySelector('#ppRoot').innerText); rec('Sections', id + ': available, no placeholder', !/لم تُضَف بعد/.test(t) && await pg.evaluate(() => !document.querySelector('#ppRoot .pp-placeholder'))); }
  await go(pg, 'p9'); rec('Sections', 'Part IX is now available (no placeholder; Phase 6)', await pg.evaluate(() => !document.querySelector('#ppRoot .pp-placeholder') && document.querySelectorAll('#ppRoot details.pp-act').length === 11));
  await go(pg, 'p5');
  const p5 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), lv: document.querySelectorAll('#ppRoot .pp-levels-list li').length, open: document.querySelectorAll('#ppRoot details[open]').length }));
  rec('Part V', 'Activities 18–27 and Assessment 5 in order; five levels; all cards closed', p5.order === 'ppAct18,ppAct19,ppAct20,ppAct21,ppAct22,ppAct23,ppAct24,ppAct25,ppAct26,ppAct27,ppAssess5' && p5.lv === 5 && p5.open === 0, JSON.stringify(p5));
  rec('Storage', 'Browsing Parts V–VI records nothing', await pg.evaluate((k) => localStorage.getItem(k) === null, KEY));
  await pg.click('#ppAct19 summary'); await pg.waitForTimeout(150);
  rec('Activity 19', 'Three fields; printed answer hidden until requested', await pg.evaluate(() => document.querySelectorAll('#ppAct19 textarea').length === 3 && !document.querySelector('#ppAct19 .pp-answer')));
  await pg.fill('#ppf-a19-q1', 'Stock level'); await pg.waitForTimeout(700);
  rec('Storage', 'Activity 19 stored under activities.a19.q1', (await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a19.q1, KEY)) === 'Stock level');
  await pg.click('#ppAct19 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 19', 'Printed answer shows bonus based on total sales; input preserved', await pg.evaluate(() => /bonus|مكافأة/.test(document.querySelector('#ppAct19 .pp-answer').innerText) && document.querySelector('#ppf-a19-q1').value === 'Stock level'));
  await pg.click('#ppAct23 summary'); await pg.waitForTimeout(150); await pg.click('#ppAct23 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 23', 'Printed answer lists Cooks 4, Wait staff 4, Cleaners 3 criteria', await pg.evaluate(() => document.querySelectorAll('#ppAct23 .pp-answer ul').length === 3 && [...document.querySelectorAll('#ppAct23 .pp-answer ul')].map((u) => u.children.length).join() === '4,4,3'));
  await pg.click('#ppAct25 summary'); await pg.waitForTimeout(150);
  rec('Activity 25', 'Answer button present; two printed bullets after reveal', await pg.evaluate(() => !!document.querySelector('#ppAct25 [data-act="ppx-ans"]')) && (await pg.click('#ppAct25 [data-act="ppx-ans"]'), await pg.waitForTimeout(150), await pg.evaluate(() => document.querySelectorAll('#ppAct25 .pp-answer li').length === 2)));
  await pg.click('#ppAct18 summary'); await pg.waitForTimeout(150);
  rec('Activity 18', 'Free text only, no printed-answer button', await pg.evaluate(() => document.querySelectorAll('#ppAct18 textarea').length === 1 && !document.querySelector('#ppAct18 [data-act="ppx-ans"]')));
  const pick = async (n, qi, oi) => { await pg.evaluate(([n, qi, oi]) => { const r = document.querySelector(`input[name="pp-s${n}-q${qi}"][value="${'abc'[oi]}"]`); r.click(); }, [n, qi, oi]); await pg.waitForTimeout(80); };
  const keyCount = (n) => pg.evaluate((n) => document.querySelectorAll(`#ppAssess${n} .pp-opt.key`).length, n);
  await pick(5, 0, 2); await pick(5, 1, 1); await pick(5, 2, 2); await pick(5, 3, 1); await pick(5, 4, 0);
  rec('Assessment 5', 'Answers do not reveal the key', (await keyCount(5)) === 0);
  await pg.click('#ppAssess5 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  rec('Assessment 5', 'Check shows key (5) and four matches, one mismatch (Q2), no score', (await keyCount(5)) === 5 && await pg.evaluate(() => document.querySelectorAll('#ppAssess5 .pp-verdict.ok').length === 4 && document.querySelectorAll('#ppAssess5 .pp-verdict.no').length === 1 && !/\d+\s*\/\s*5|%/.test(document.querySelector('#ppAssess5').innerText)));
  await pg.click('#ppAssess5 [data-act="ppx-aretry"]'); await pg.waitForTimeout(150);
  rec('Assessment 5', 'Try again clears the selections and hides the key', (await keyCount(5)) === 0 && await pg.evaluate(() => document.querySelectorAll('#ppAssess5 input:checked').length === 0));
  await go(pg, 'p6');
  const p6 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), h: [...document.querySelectorAll('#ppRoot .pp-h2')].length }));
  rec('Part VI', 'Activities 28–33 and Assessment 6 in order; nine headings', p6.order === 'ppAct28,ppAct29,ppAct30,ppAct31,ppAct32,ppAct33,ppAssess6' && p6.h === 9, JSON.stringify(p6));
  await pg.click('#ppAct32 summary'); await pg.waitForTimeout(150);
  rec('Activity 32', 'Five numbered fields; answer lists five measures', await pg.evaluate(() => document.querySelectorAll('#ppAct32 textarea').length === 5) && (await pg.click('#ppAct32 [data-act="ppx-ans"]'), await pg.waitForTimeout(150), await pg.evaluate(() => document.querySelectorAll('#ppAct32 .pp-answer li').length === 5)));
  await pg.click('#ppAct29 summary'); await pg.waitForTimeout(150);
  rec('Activity 29', 'Six workflow prompts, one field, six printed answers', await pg.evaluate(() => document.querySelectorAll('#ppAct29 .pp-act-body ul li').length === 6 && document.querySelectorAll('#ppAct29 textarea').length === 1) && (await pg.click('#ppAct29 [data-act="ppx-ans"]'), await pg.waitForTimeout(150), await pg.evaluate(() => document.querySelectorAll('#ppAct29 .pp-answer li').length === 6)));
  await pick(6, 0, 1); await pick(6, 1, 0); await pick(6, 2, 2);
  await pg.click('#ppAssess6 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  rec('Assessment 6', 'All three match the printed key', await pg.evaluate(() => document.querySelectorAll('#ppAssess6 .pp-verdict.ok').length === 3));
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  // persistence
  await go(pg, 'p6'); await pg.click('#ppAct30 summary'); await pg.fill('#ppf-a30-q1', 'Offcuts'); await pg.waitForTimeout(700);
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  rec('Persistence', 'After reload: Part VI restored and Activity 30 text present', await pg.evaluate(() => SIYBPeopleProductivity.current && document.querySelector('#ppf-a30-q1') !== null || !!document.querySelector('#ppAct30')) && await pg.evaluate(() => { const d = document.querySelector('#ppAct30'); if (d) d.open = true; const t = document.querySelector('#ppf-a30-q1'); return !!t && t.value === 'Offcuts'; }));
  await pg.evaluate((k) => localStorage.setItem(k, '{bad'), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p6');
  rec('Recovery', 'Corrupt storage does not break Part VI', await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 6));
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  // language / layout
  await lang(pg, 'en'); await go(pg, 'p5');
  rec('Language', 'English Part V: LTR, verbatim headings', await pg.evaluate(() => document.documentElement.dir === 'ltr') && /Job security and workplace safety/.test(await text(pg)) && /Performance appraisal and rewards/.test(await text(pg)));
  await go(pg, 'p6'); rec('Language', 'English Part VI: five S’s and workflow wording', /Self-discipline/.test(await text(pg)) && /Lungu Metal Workshop/.test(await text(pg)));
  await lang(pg, 'ar'); await go(pg, 'p6'); rec('Language', 'Arabic Part VI: RTL', await pg.evaluate(() => document.documentElement.dir === 'rtl' && /[؀-ۿ]/.test(document.querySelector('#ppRoot').innerText)));
  for (const w of [375, 768, 1280]) { await pg.setViewportSize({ width: w, height: 800 }); for (const id of ['p5', 'p6']) { await go(pg, id); await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; })); await pg.waitForTimeout(100); rec('Layout', `${id} at ${w}px: no horizontal overflow`, await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)); } }
  rec('Console', 'No page errors during the Phase 4 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  await go(pg, 'home');
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } }); await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'p6');
    rec('Offline', 'Network off: Part VI with six activities and Assessment 6 still renders', swOk && await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 6 && document.querySelectorAll('#ppAssess6 fieldset').length === 3));
  } catch (e) { rec('Offline', 'Module works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
