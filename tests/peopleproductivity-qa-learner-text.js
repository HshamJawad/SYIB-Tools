/* IYB People and Productivity – learner-text protection (v0.46.0).
 * Learner textareas carry translate="no" + data-user-text; app.js must not translate or digit-localise their value.
 * Run: node tests/peopleproductivity-qa-learner-text.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..');
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const KEY = 'siyb.iyb.peopleproductivity.v1';
const EN_IN = 'Pay of staff to share and total sales 25 items 2026';
const AR_IN = 'مرتب العاملين والمبيعات ٢٥ وحدة ١٢٣ ٢٠٢٦';
async function openPp(pg) {
  const o = await pg.evaluate(() => !!document.querySelector('[data-tool-head="peopleproductivity"]') && document.querySelector('[data-tool-head="peopleproductivity"]').offsetParent !== null);
  if (!o) await pg.click('.sidebar-group-head').catch(() => {});
  await pg.evaluate(() => document.querySelector('[data-tool-head="peopleproductivity"]').click()); await pg.waitForFunction(() => window.SIYBPeopleProductivity && document.querySelector('#ppRoot'), null, { timeout: 8000 });
}
const go = async (pg, id) => { await pg.evaluate((x) => SIYBPeopleProductivity.open(x), id); await pg.waitForTimeout(200); };
const lang = async (pg, l) => { const cur = await pg.evaluate(() => document.documentElement.lang); if ((cur === 'en') !== (l === 'en')) { await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForTimeout(500); } };
const st = (pg, p) => pg.evaluate(([k, p]) => { try { let o = JSON.parse(localStorage.getItem(k)); p.split('.').forEach((x) => { o = o[x]; }); return o; } catch (e) { return null; } }, [KEY, p]);
const dom = (pg, id) => pg.evaluate((i) => document.getElementById(i).value, id);
(async () => {
  const shell = fs.readFileSync(path.join(ROOT, 'src/modules/peopleproductivity.js'), 'utf8');
  const app = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
  rec('Static', 'PP learner textarea carries translate="no" and data-user-text', /<textarea class="pp-input" translate="no" data-user-text /.test(shell));
  rec('Static', 'app.js guards value translation, text-node translation and digit localisation with data-user-text only', (app.match(/data-user-text/g) || []).length === 3);
  rec('Static', 'Storage key unchanged', shell.includes(KEY) === false && fs.readFileSync(path.join(ROOT, 'src/modules/peopleproductivity-store.js'), 'utf8').includes(KEY));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/403|proxy|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 10000 }); await pg.waitForTimeout(900);
  // pre-existing data (written as an earlier version would have): must survive untouched
  const seed = { moduleId: 'peopleproductivity', schemaVersion: 1, language: null, lastSection: 'home', updatedAt: '2026-12-01T00:00:00.000Z', activities: { a19: { q1: 'Bonus of 10 to staff ٣٣' } }, assessments: {} };
  await pg.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, seed]);
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  await lang(pg, 'ar'); await go(pg, 'p5'); await pg.click('#ppAct19 summary'); await pg.waitForTimeout(200);
  rec('Existing data', 'Pre-existing stored text shown exactly (Arabic mode) and stored value untouched', (await dom(pg, 'ppf-a19-q1')) === 'Bonus of 10 to staff ٣٣' && (await st(pg, 'activities.a19.q1')) === 'Bonus of 10 to staff ٣٣');
  await pg.evaluate((k) => localStorage.removeItem(k), KEY); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg);
  // 1 + 3 + 4: Arabic UI, English text
  await lang(pg, 'ar'); await go(pg, 'p5'); await pg.click('#ppAct18 summary'); await pg.waitForTimeout(150);
  rec('Markup', 'Rendered textarea has translate="no" and data-user-text', await pg.evaluate(() => { const t = document.getElementById('ppf-a18-q1'); return t.getAttribute('translate') === 'no' && t.hasAttribute('data-user-text'); }));
  await pg.fill('#ppf-a18-q1', EN_IN); await pg.waitForTimeout(600);
  await pg.evaluate(() => { document.getElementById('ppf-a18-q1').blur(); SIYBRefreshLocaleDigits(document.body); }); await pg.waitForTimeout(400);
  rec('Arabic UI', 'English text with “of/to/and” and digits unchanged after blur + locale refresh (display and storage)', (await dom(pg, 'ppf-a18-q1')) === EN_IN && (await st(pg, 'activities.a18.q1')) === EN_IN);
  await go(pg, 'p6'); await go(pg, 'p5'); await pg.click('#ppAct18 summary').catch(() => {}); await pg.waitForTimeout(300);
  rec('Navigate', 'After leaving and returning: unchanged', (await dom(pg, 'ppf-a18-q1')) === EN_IN);
  await pg.click('#ppf-a18-q1'); await pg.keyboard.press('End'); await pg.keyboard.type(' x'); await pg.waitForTimeout(600);
  rec('Edit', 'Editing again stores exactly what was typed', (await st(pg, 'activities.a18.q1')) === EN_IN + ' x' && (await dom(pg, 'ppf-a18-q1')) === EN_IN + ' x');
  // 5: language switching
  await lang(pg, 'en'); await go(pg, 'p5'); await pg.click('#ppAct18 summary').catch(() => {}); await pg.waitForTimeout(300);
  rec('Switch AR→EN', 'Text identical after switching to English', (await dom(pg, 'ppf-a18-q1')) === EN_IN + ' x');
  // 2: English UI, Arabic text
  await go(pg, 'p6'); await pg.click('#ppAct30 summary'); await pg.waitForTimeout(150);
  await pg.fill('#ppf-a30-q1', AR_IN); await pg.waitForTimeout(600);
  await pg.evaluate(() => { document.getElementById('ppf-a30-q1').blur(); SIYBRefreshLocaleDigits(document.body); }); await pg.waitForTimeout(400);
  rec('English UI', 'Arabic text with Arabic-Indic digits unchanged after blur + locale refresh (display and storage)', (await dom(pg, 'ppf-a30-q1')) === AR_IN && (await st(pg, 'activities.a30.q1')) === AR_IN);
  await lang(pg, 'ar'); await go(pg, 'p6'); await pg.click('#ppAct30 summary').catch(() => {}); await pg.waitForTimeout(300);
  rec('Switch EN→AR', 'Arabic text identical after switching to Arabic', (await dom(pg, 'ppf-a30-q1')) === AR_IN);
  // 8: UI still translated
  const ui = await pg.evaluate(() => ({ lbl: document.getElementById('ppf-a30-q1').getAttribute('aria-label'), txt: document.querySelector('#ppRoot').innerText }));
  rec('UI translation', 'Arabic mode: headings/buttons/labels remain Arabic', /[؀-ۿ]/.test(ui.txt) && /[؀-ۿ]/.test(ui.lbl || ''));
  await lang(pg, 'en'); await go(pg, 'p6');
  const uiEn = await pg.evaluate(() => document.querySelector('#ppRoot').innerText);
  rec('UI translation', 'English mode: headings and activity labels in English', /Workplace and Productivity/.test(uiEn) && /Activity/.test(uiEn) && !/[؀-ۿ]{3}/.test(uiEn.replace(/[؀-ۿ ]+/g, (m) => (m.length > 3 ? '' : m))));
  // 6: reload
  await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p6'); await pg.click('#ppAct30 summary'); await pg.waitForTimeout(200);
  rec('Reload', 'After reload (English UI) the Arabic text is identical', (await dom(pg, 'ppf-a30-q1')) === AR_IN && (await st(pg, 'activities.a30.q1')) === AR_IN);
  await lang(pg, 'ar'); await go(pg, 'p6'); await pg.click('#ppAct30 summary').catch(() => {}); await pg.reload(); await pg.waitForTimeout(900); await openPp(pg); await go(pg, 'p5'); await pg.click('#ppAct18 summary'); await pg.waitForTimeout(200);
  rec('Reload', 'After reload (Arabic UI) the English text is identical', (await dom(pg, 'ppf-a18-q1')) === EN_IN + ' x' && (await st(pg, 'activities.a18.q1')) === EN_IN + ' x');
  rec('Storage', 'Only the existing key is used; no new keys created by PP', await pg.evaluate(() => Object.keys(localStorage).filter((k) => /peopleproductivity/i.test(k)).every((k) => k.indexOf('siyb.iyb.peopleproductivity.v1') === 0)));
  rec('Console', 'No page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await browser.close();
  let f = 0; results.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + '[' + r.a + '] ' + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (results.length - f) + '  FAILED ' + f);
  process.exit(f ? 1 : 0);
})();
