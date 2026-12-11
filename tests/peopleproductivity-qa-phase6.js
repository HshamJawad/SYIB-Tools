/* IYB People and Productivity QA – Phase 6 (Part IX, Activities 43–53, Assessment 9, end matter).
 * Run: node tests/peopleproductivity-qa-phase6.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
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
  ['content-part9', 'content-end', 'activities', 'assessments', 'activities-p9', 'assessments-p9'].forEach((f) => new Function('window', read('src/modules/peopleproductivity-' + f + '.js'))(W));
  const C = W.SIYB_PP_CONTENT, AC = W.SIYB_PP_ACTIVITIES.A, AS = W.SIYB_PP_ASSESSMENTS.S;
  const seq = (c) => (c.blocks || c).filter((b) => b.t === 'act' || b.t === 'assess').map((b) => b.t[0] + b.n).join();
  rec('Order', 'Part IX = acts 43–53 then Assessment 9 in manual order', seq(C.p9) === 'a43,a44,a45,a46,a47,a48,a49,a50,a51,a52,a53,a9');
  rec('Order', 'End matter = Can You Help? 101–106 then Action Plan 107', seq(C.end.blocks) === 'a101,a102,a103,a104,a105,a106,a107');
  rec('Key', 'Assessment 9 key = c, a, b (printed p. 103)', AS[9].q.map((q) => 'abc'[q.key]).join() === 'c,a,b');
  rec('Content', 'Printed answers exist only for 44, 45, 47, 49, 50, 52 and the six Can You Help? cases', [44, 45, 47, 49, 50, 52, 101, 102, 103, 104, 105, 106].every((n) => AC[n].answer && AC[n].answerRef) && [43, 46, 48, 51, 53, 107].every((n) => !AC[n].answer));
  rec('Content', 'Wood tables: totals 90,230 / 82,150 and 38,170 / 43,739 verbatim; printed answer $52,060 and $38,411', /90,230/.test(JSON.stringify(AC[101].blocks)) && /43,739/.test(JSON.stringify(AC[101].blocks)) && /\$52,060 and \$38,411/.test(JSON.stringify(AC[101].answer)));
  rec('Content', 'Glossary has 19 entries as printed', C.end.blocks.find((b) => b.t === 'gloss').items.length === 19);
  rec('Content', 'Part IX summary has 7 points; seven headings 1.–7.', C.p9.blocks.find((b) => b.t === 'sum').items.length === 7 && C.p9.blocks.filter((b) => b.t === 'h2').map((b) => b.no).join() === '1.,2.,3.,4.,5.,6.,7.');
  rec('Privacy', 'Privacy block present in Can You Help? 1.5 and the Action Plan; no name/ID fields anywhere', AC[105].blocks.some((b) => b.t === 'privacy') && AC[107].blocks.some((b) => b.t === 'privacy') && [43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 101, 102, 103, 104, 105, 106, 107].every((n) => AC[n].blocks.every((b) => ['p', 'ul', 'ol', 'field', 'table', 'kv', 'privacy', 'appnote', 'plan'].includes(b.t))));
  const sw = read('service-worker.js'); rec('Service worker', 'Four new scripts in the app shell; version 0.49.0', ['content-part9', 'content-end', 'activities-p9', 'assessments-p9'].every((f) => sw.includes('peopleproductivity-' + f + '.js')) && /0\.49\.0/.test(sw));
  const reg = read('src/modules/registry.js'); rec('Registry', 'New scripts load before the shell', reg.indexOf('assessments-p9.js') > 0 && reg.indexOf('assessments-p9.js') < reg.indexOf("peopleproductivity.js'"));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForTimeout(1200); await openPp(pg); await lang(pg, 'en');
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  await go(pg, 'p9');
  const p9 = await pg.evaluate(() => ({ acts: document.querySelectorAll('#ppRoot details.pp-act').length, open: document.querySelectorAll('#ppRoot details.pp-act[open]').length, ph: !!document.querySelector('#ppRoot .pp-placeholder'), st: localStorage.getItem('siyb.iyb.peopleproductivity.v1') }));
  rec('Part IX', '11 activity cards closed, no placeholder, nothing stored by browsing', p9.acts === 11 && p9.open === 0 && !p9.ph && p9.st === null, JSON.stringify(p9));
  await pg.click('#ppAct44 summary'); rec('Activity 44', 'Answer hidden until requested, then shows two printed answers', await pg.evaluate(() => !document.querySelector('#ppAct44 .pp-answer')) && (await pg.click('#ppAct44 [data-act="ppx-ans"]'), await pg.waitForTimeout(150), await pg.evaluate(() => /good relations with buyers/.test(document.querySelector('#ppAct44 .pp-answer').innerText))));
  await pg.click('#ppAct49 summary'); await pg.click('#ppAct49 [data-act="ppx-ans"]'); await pg.waitForTimeout(150);
  rec('Activity 49', 'Printed answer lists 5 good-neighbour and 7 bad-neighbour points', await pg.evaluate(() => document.querySelectorAll('#ppAct49 .pp-answer li').length === 12));
  const pick = async (n, qi, oi) => { await pg.evaluate(([n, qi, oi]) => { document.querySelector(`input[name="pp-s${n}-q${qi}"][value="${'abc'[oi]}"]`).click(); }, [n, qi, oi]); await pg.waitForTimeout(80); };
  for (const [qi, oi] of [[0, 2], [1, 0], [2, 0]]) await pick(9, qi, oi);
  rec('Assessment 9', 'Answers do not reveal key', await pg.evaluate(() => document.querySelectorAll('#ppAssess9 .pp-opt.key').length === 0));
  await pg.click('#ppAssess9 [data-act="ppx-acheck"]'); await pg.waitForTimeout(200);
  rec('Assessment 9', 'Check shows key (3), two matches, one mismatch (Q3), no score', await pg.evaluate(() => document.querySelectorAll('#ppAssess9 .pp-opt.key').length === 3 && document.querySelectorAll('#ppAssess9 .pp-verdict.ok').length === 2 && document.querySelectorAll('#ppAssess9 .pp-verdict.no').length === 1 && !/\d+\s*\/\s*\d+/.test(document.querySelector('#ppAssess9').innerText)));
  await pg.click('#ppAct43 summary'); await pg.fill('#ppf-a43-q1', 'Customers, suppliers, tax office'); await pg.waitForTimeout(700);
  await go(pg, 'end');
  const en = await pg.evaluate(() => ({ cards: document.querySelectorAll('#ppRoot details.pp-act').length, rows: document.querySelectorAll('#ppRoot .pp-tbl-gloss tbody tr').length, plan: document.querySelectorAll('#ppRoot .pp-plan textarea').length, tags: Array.from(document.querySelectorAll('#ppRoot .pp-act-tag')).map((e) => e.innerText).join('|') }));
  rec('End matter', '7 cards (6 Can You Help? + Action Plan), 19 glossary rows, 4 plan boxes, printed labels', en.cards === 7 && en.rows === 19 && en.plan === 4 && /Can You Help\? 1\.1/.test(en.tags) && /Action Plan/.test(en.tags), JSON.stringify(en).slice(0, 200));
  rec('Privacy', 'Privacy reminder shown in Can You Help? 1.5 and in the Action Plan', await pg.evaluate(() => { document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; }); return document.querySelectorAll('#ppAct105 .pp-privacy').length === 1 && document.querySelectorAll('#ppAct107 .pp-privacy').length === 1; }));
  rec('Wood', 'Wood tables render with printed totals', await pg.evaluate(() => /90,230/.test(document.querySelector('#ppAct101').innerText) && /43,739/.test(document.querySelector('#ppAct101').innerText)));
  await pg.evaluate(() => { document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; }); }); await pg.click('#ppAct107 summary').catch(() => {}); await pg.evaluate(() => { const set = (id, v) => { const t = document.querySelector(id); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); }; set('#ppf-ap-what', 'Plan text sample'); set('#ppf-c11-q1', '52,060 and 38,411'); }); await pg.waitForTimeout(700);
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'end'); await pg.evaluate(() => { document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; }); });
  rec('Persistence', 'After reload Action Plan and Can You Help? 1.1 entries are restored', await pg.evaluate(() => document.querySelector('#ppf-ap-what').value === 'Plan text sample' && document.querySelector('#ppf-c11-q1').value === '52,060 and 38,411'));
  rec('Storage', 'Stored record has only activities/assessments groups with plain text', await pg.evaluate((k) => { const r = JSON.parse(localStorage.getItem(k)); return r.moduleId === 'peopleproductivity' && r.activities.ap.what === 'Plan text sample' && r.activities.a43.q1 === 'Customers, suppliers, tax office' && r.assessments; }, KEY));
  await lang(pg, 'ar'); await go(pg, 'end'); await pg.evaluate(() => { document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; }); }); await pg.evaluate(() => SIYBRefreshLocaleDigits(document.body)); await pg.waitForTimeout(300);
  rec('Language', 'Arabic mode: RTL, learner text unchanged, glossary in Arabic', await pg.evaluate(() => document.documentElement.dir === 'rtl' && document.querySelector('#ppf-ap-what').value === 'Plan text sample' && /مفردات أعمال مفيدة/.test(document.querySelector('#ppRoot').innerText)));
  await pg.evaluate((k) => localStorage.setItem(k, '{bad'), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p9');
  rec('Recovery', 'Corrupt storage does not break Part IX', await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 11));
  await pg.evaluate((k) => localStorage.removeItem(k), KEY);
  await lang(pg, 'en');
  for (const w of [375, 768, 1280]) { await pg.setViewportSize({ width: w, height: 800 }); for (const id of ['p9', 'end']) { await go(pg, id); await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').forEach((d) => { d.open = true; })); await pg.waitForTimeout(150); rec('Layout', id + ' at ' + w + 'px: no horizontal page overflow', await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)); } }
  rec('Console', 'No page errors during the Phase 6 run', errs.length === 0, errs.slice(0, 2).join(' | '));
  const swOk = await pg.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (_) { return false; } }); await pg.waitForTimeout(1500);
  await ctx.setOffline(true);
  try { await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(1500); await openPp(pg); await go(pg, 'end');
    rec('Offline', 'Network off: end matter still renders', swOk && await pg.evaluate(() => document.querySelectorAll('#ppRoot details.pp-act').length === 7));
  } catch (e) { rec('Offline', 'Module works offline', false, String(e).slice(0, 120)); }
  await ctx.setOffline(false); await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
