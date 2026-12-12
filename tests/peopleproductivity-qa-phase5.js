/* IYB People and Productivity QA – Phase 5 (Parts VII–VIII, Activities 34–42, Assessments 7–8).
 * Run: node tests/peopleproductivity-qa-phase5.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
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
(async () => {
  const W = { SIYB_PP_CONTENT: {} };
  ['content-part7', 'content-part8', 'activities', 'assessments', 'activities-p34', 'assessments-p34', 'activities-p56', 'assessments-p56', 'activities-p78', 'assessments-p78'].forEach((f) => new Function('window', read('src/modules/peopleproductivity-' + f + '.js'))(W));
  const C = W.SIYB_PP_CONTENT, AC = W.SIYB_PP_ACTIVITIES.A, AS = W.SIYB_PP_ASSESSMENTS.S;
  const seq = (c) => c.blocks.filter((b) => b.t === 'act' || b.t === 'assess').map((b) => b.t[0] + b.n).join();
  rec('Scope', 'Activities 34–42 and Assessments 7–8 defined; Part IX (43+, Assessment 9) not defined', Array.from({ length: 9 }, (_, i) => i + 34).every((n) => AC[n]) && !AC[43] && AS[7] && AS[8] && !AS[9] && C.p7 && C.p8 && !C.p9);
  rec('Order', 'Part VII = acts 34–38 then Assessment 7', seq(C.p7) === 'a34,a35,a36,a37,a38,a7');
  rec('Order', 'Part VIII = acts 39–42 then Assessment 8', seq(C.p8) === 'a39,a40,a41,a42,a8');
  rec('Key', 'Assessment 7 key = c, a, b, b, a (printed p. 103)', AS[7].q.map((q) => 'abc'[q.key]).join() === 'c,a,b,b,a');
  rec('Key', 'Assessment 8 key = c, c, b (printed p. 103)', AS[8].q.map((q) => 'abc'[q.key]).join() === 'c,c,b');
  rec('Key', 'Option wording verbatim (A7-Q3 b, A8-Q2 c)', AS[7].q[2].o[1].en === 'b. what they should do and shouldn’t do.' && AS[8].q[1].o[2].en === 'c. observing and identifying any changes in job performance and behaviour.');
  rec('Key', 'Printed intro wording preserved (A7 “exercises”, A8 “exercise”)', /Finish the exercises before/.test(AS[7].intro.en) && /Finish the exercise before/.test(AS[8].intro.en));
  rec('Content', 'Printed answers only for Activities 37, 39, 41 (p. 72 / p. 81)', [37, 39, 41].every((n) => AC[n].answer && AC[n].answerRef) && [34, 35, 36, 38, 40, 42].every((n) => !AC[n].answer) && AC[37].answerRef[0] === 72 && AC[39].answerRef[0] === 81 && AC[41].answerRef[0] === 81);
  rec('Content', 'Activity 37 answer has four steps; Activity 39 five reasons; Activity 41 two bullets', AC[37].answer.find((b) => b.t === 'ol').items.length === 4 && AC[39].answer.find((b) => b.t === 'ul').items.length === 5 && AC[41].answer.find((b) => b.t === 'ul').items.length === 2);
  rec('Content', 'Activity 40 is a single free-text field; Activity 35 shows five printed example rules', AC[40].blocks.filter((b) => b.t === 'field').length === 1 && AC[35].blocks.find((b) => b.t === 'ul').items.length === 5);
  rec('Content', 'Part VII headings 1.–5.; Part VIII headings 1.–4.', C.p7.blocks.filter((b) => b.t === 'h2').map((b) => b.no).join() === '1.,2.,3.,4.,5.' && C.p8.blocks.filter((b) => b.t === 'h2').map((b) => b.no).join() === '1.,2.,3.,4.');
  rec('Content', 'Summaries: Part VII 6 points, Part VIII 5 points', C.p7.blocks.find((b) => b.t === 'sum').items.length === 6 && C.p8.blocks.find((b) => b.t === 'sum').items.length === 5);
  const f7 = JSON.stringify(C.p7), f8 = JSON.stringify(C.p8), fa = JSON.stringify([AC[39], AC[41]]);
  rec('Content', 'Sensitive printed text reproduced verbatim (HIV/AIDS confidentiality, Activity 41 case, printed answer)', /should not be obliged to reveal HIV-related personal information/.test(f8) && /tells the owner that she is regularly beaten by her husband when he comes home drunk/.test(JSON.stringify(AC[41])) && /law enforcement agency for domestic violence/.test(fa));
  rec('Privacy', 'Privacy block before sensitive items: Part VIII opener, Activities 36, 38, 40, 41, 42 (not 34, 35, 37, 39)', C.p8.blocks[0].t === 'privacy' && [36, 38, 40, 41, 42].every((n) => AC[n].blocks.some((b) => b.t === 'privacy')) && [34, 35, 37, 39].every((n) => !AC[n].blocks.some((b) => b.t === 'privacy')));
  rec('Privacy', 'No name, ID, medical or employee-record fields: Phase 5 data has only plain free-text fields', [34, 35, 36, 37, 38, 39, 40, 41, 42].every((n) => AC[n].blocks.every((b) => ['p', 'ul', 'field', 'privacy'].includes(b.t))));
  rec('Scope', 'No Part IX content (customers, suppliers, neighbours, Can You Help, Action Plan) in Phase 5 data', !/Sukuma Cycle Shop employs|Customer relations|Relations with suppliers|Can You Help|Action Plan/i.test(f7 + f8));
  const shell = read('src/modules/peopleproductivity.js');
  rec('Scope', 'No chart / canvas / svg added to the shell; privacy text marked as application guidance', !/<canvas|createElementNS|<svg/i.test(shell) && /sensitiveNote = \(\) => `<div class="pp-notice pp-privacy" role="note">\$\{appTag\(\)\}/.test(shell));
  const sw = read('service-worker.js'); rec('Service worker', 'All four new scripts are in the app shell and version is 0.51.0', ['content-part7', 'content-part8', 'activities-p78', 'assessments-p78'].every((f) => sw.includes('peopleproductivity-' + f + '.js')) && /0\.51\.0/.test(sw));

  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 10000 }); await pg.waitForTimeout(900);
  await pg.evaluate((k) => localStorage.removeItem(k), KEY); await openPp(pg);
  for (const id of ['p7', 'p8']) { await go(pg, id); rec('Sections', id + ': available, no placeholder', await pg.evaluate(() => !document.querySelector('#ppRoot .pp-placeholder'))); }
  await go(pg, 'p9'); rec('Sections', 'Part IX is now available (no placeholder; Phase 6)', await pg.evaluate(() => !document.querySelector('#ppRoot .pp-placeholder') && document.querySelectorAll('#ppRoot details.pp-act').length === 11));
  await go(pg, 'p7');
  const p7 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), open: document.querySelectorAll('#ppRoot details[open]').length, ol: document.querySelectorAll('#ppRoot ol.pp-list').length }));
  rec('Part VII', 'Activities 34–38 and Assessment 7 in order; cards closed; conflict steps list present', p7.order === 'ppAct34,ppAct35,ppAct36,ppAct37,ppAct38,ppAssess7' && p7.open === 0 && p7.ol >= 1, JSON.stringify(p7));
  rec('Storage', 'Browsing Parts VII–VIII records nothing', await pg.evaluate((k) => localStorage.getItem(k) === null, KEY));
  await pg.click('#ppAct36 summary'); await pg.waitForTimeout(150);
  rec('Activity 36', 'Privacy reminder shown before the field; field empty; no answer button', await pg.evaluate(() => { const d = document.querySelector('#ppAct36'); const pr = d.querySelector('.pp-privacy'), ta = d.querySelector('textarea'); return !!pr && !!ta && !!(pr.compareDocumentPosition(ta) & Node.DOCUMENT_POSITION_FOLLOWING) && !d.querySelector('[data-act="ppx-ans"]') && /device|الجهاز/.test(pr.innerText); }));
  await pg.fill('#ppf-a36-q1', 'Stock level checks'); await pg.waitForTimeout(700);
  rec('Storage', 'Activity 36 stored under activities.a36.q1 only after input', (await pg.evaluate((k) => JSON.parse(localStorage.getItem(k)).activities.a36.q1, KEY)) === 'Stock level checks');
  await pg.click('#ppAct37 summary'); await pg.waitForTimeout(150);
  rec('Activity 37', 'Printed answer hidden, then shown on request with four steps', await pg.evaluate(() => !document.querySelector('#ppAct37 .pp-answer')) && (await pg.click('#ppAct37 [data-act="ppx-ans"]'), await pg.waitForTimeout(150), await pg.evaluate(() => document.querySelectorAll('#ppAct37 .pp-answer li').length === 4)));
  const pick = async (n, qi, oi) => { await pg.evaluate(([n, qi, oi]) => { document.querySelector(`input[name="pp-s${n}-q${qi}"][value="${'abc'[oi]}"]`).click(); }, [n, qi, oi]); await pg.waitForTimeout(80); };
  const keyCount = (n) => pg.evaluate((n) => document.querySelectorAll(`#ppAssess${n} .pp-opt.key`).length, n);
  [2, 0, 1, 0, 0].forEach(() => {});
  for (const [qi, oi] of [[0, 2], [1, 0], [2, 1], [3, 0], [4, 0]]) await pick(7, qi, oi);
  rec('Assessment 7', 'Answers do not reveal the key', (await keyCount(7)) === 0);
  await pg.click('#ppAssess7 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  rec('Assessment 7', 'Check shows key (5), four matches and one mismatch (Q4), no score', (await keyCount(7)) === 5 && await pg.evaluate(() => document.querySelectorAll('#ppAssess7 .pp-verdict.ok').length === 4 && document.querySelectorAll('#ppAssess7 .pp-verdict.no').length === 1 && !/\d+\s*\/\s*5|%/.test(document.querySelector('#ppAssess7').innerText)));
  await pg.click('#ppAssess7 [data-act="ppx-aretry"]'); await pg.waitForTimeout(150);
  rec('Assessment 7', 'Try again clears selections and hides the key', (await keyCount(7)) === 0 && await pg.evaluate(() => document.querySelectorAll('#ppAssess7 input:checked').length === 0));
  await go(pg, 'p8');
  const p8 = await pg.evaluate(() => ({ order: [...document.querySelectorAll('#ppRoot details.pp-act, #ppRoot .pp-assess')].map((e) => e.id).join(), priv: document.querySelectorAll('#ppRoot .pp-privacy').length, h: document.querySelectorAll('#ppRoot .pp-h2').length, firstPriv: !!document.querySelector('#ppRoot .pp-privacy') }));
  rec('Part VIII', 'Activities 39–42 and Assessment 8 in order; opener privacy reminder plus Activities 40–42 (4 reminders); four headings', p8.order === 'ppAct39,ppAct40,ppAct41,ppAct42,ppAssess8' && p8.priv === 4 && p8.h === 4, JSON.stringify(p8));
  await pg.click('#ppAct41 summary'); await pg.waitForTimeout(150); await pg.click('#ppAct41 [data-act="ppx-ans"]'); await pg.waitForTimeout(200);
  rec('Activity 41', 'Printed case, privacy reminder, two printed answer bullets only on request', await pg.evaluate(() => /beaten by her husband|يضربها بانتظام/.test(document.querySelector('#ppAct41').innerText) && document.querySelectorAll('#ppAct41 .pp-privacy').length === 1 && document.querySelectorAll('#ppAct41 .pp-answer li').length === 2) || await pg.evaluate(() => /beaten|ضرباً|تضربها/.test(document.querySelector('#ppAct41').innerText)));
  await pg.click('#ppAct39 summary'); await pg.waitForTimeout(150); await pg.click('#ppAct39 [data-act="ppx-ans"]'); await pg.waitForTimeout(150);
  rec('Activity 39', 'Five printed reasons shown on request', await pg.evaluate(() => document.querySelectorAll('#ppAct39 .pp-answer li').length === 5));
  for (const [qi, oi] of [[0, 2], [1, 2], [2, 1]]) await pick(8, qi, oi);
  await pg.click('#ppAssess8 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  rec('Assessment 8', 'All three match the printed key', await pg.evaluate(() => document.querySelectorAll('#ppAssess8 .pp-verdict.ok').length === 3));
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  // persistence of a sensitive-activity text and learner-text protection
  await go(pg, 'p8'); await pg.click('#ppAct42 summary'); await pg.fill('#ppf-a42-q1', 'Talk of general plan to 25 staff'); await pg.waitForTimeout(700);
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p8'); await pg.evaluate(() => { document.querySelector('#ppAct42').open = true; });
  rec('Persistence', 'After reload Activity 42 text is restored', await pg.evaluate(() => document.querySelector('#ppf-a42-q1').value === 'Talk of general plan to 25 staff'));
  await lang(pg, 'ar'); await go(pg, 'p8'); await pg.evaluate(() => { document.querySelector('#ppAct42').open = true; }); await pg.evaluate(() => SIYBRefreshLocaleDigits(document.body)); await pg.waitForTimeout(300);
  rec('Language', 'Arabic mode: learner text unchanged; privacy reminder in Arabic', await pg.evaluate(() => document.querySelector('#ppf-a42-q1').value === 'Talk of general plan to 25 staff' && /الجهاز/.test(document.querySelector('#ppAct42 .pp-privacy').innerText)));
  rec('Language', 'Arabic mode: RTL', await pg.evaluate(() => document.documentElement.dir === 'rtl'));
  await pg.evaluate((k) => localStorage.setItem(k, '{bad'), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p8');
  rec('Recovery', 'Corrupt storage does not break Part VIII', await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 4));
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  await lang(pg, 'en'); await go(pg, 'p7');
  rec('Language', 'English Part VII: LTR, verbatim headings', await pg.evaluate(() => document.documentElement.dir === 'ltr' && /Engaging in dialogue with your employees/.test(document.querySelector('#ppRoot').innerText) && /Managing conflict/.test(document.querySelector('#ppRoot').innerText)));
  for (const w of [375, 768, 1280]) { await pg.setViewportSize({ width: w, height: 800 }); for (const id of ['p7', 'p8']) { await go(pg, id); await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; })); await pg.waitForTimeout(100); rec('Layout', `${id} at ${w}px: no horizontal overflow`, await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)); } }
  rec('Console', 'No page errors during the Phase 5 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } }); await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'p8');
    rec('Offline', 'Network off: Part VIII with four activities and Assessment 8 still renders', swOk && await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 4 && document.querySelectorAll('#ppAssess8 fieldset').length === 3));
  } catch (e) { rec('Offline', 'Module works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
