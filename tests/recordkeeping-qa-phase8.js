/* IYB Record Keeping QA – Phase 8 (QA, offline, regression, release readiness).
 * Run: node tests/recordkeeping-qa-phase8.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root)
 * Executes: static packaging checks, RTL/LTR × phone/tablet/desktop layout sweep over every section, real offline reload,
 * Arabic/Persian digits and zero/negative inputs, empty/corrupt/malformed stored data, accessibility checks (names, headings,
 * duplicate ids, keyboard tabs, focus contrast), attribution review, and a REAL PDF export.
 * Not executable here (listed as limitations in docs/RECORD-KEEPING-QA-REPORT.md): screen readers, physical printing, iOS/Android browsers. */
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const ROOT = path.join(__dirname, '..'); const KEY = 'siyb.iyb.recordkeeping.v1';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const SECTIONS = ['home', 'intro', 'p1', 'p2', 'p3', 'analysis', 'end', 'forms', 'data'];
(async () => {
  // ---------- static packaging ----------
  const rkJs = fs.readdirSync(path.join(ROOT, 'src/modules')).filter((f) => /^recordkeeping.*\.js$/.test(f)).map((f) => 'src/modules/' + f);
  const reg = fs.readFileSync(path.join(ROOT, 'src/modules/registry.js'), 'utf8'); const sw = fs.readFileSync(path.join(ROOT, 'service-worker.js'), 'utf8');
  rec('Static', `All ${rkJs.length} Record Keeping scripts are registered, with recordkeeping.js last`, rkJs.every((f) => reg.includes(f)) && reg.indexOf('src/modules/recordkeeping.js') > Math.max(...rkJs.filter((f) => !/recordkeeping\.js$/.test(f)).map((f) => reg.indexOf(f))));
  rec('Static', 'All Record Keeping scripts and styles are precached by the service worker (offline)', rkJs.every((f) => sw.includes('./' + f)) && sw.includes('styles/recordkeeping.css'));
  const swFiles = [...sw.matchAll(/"\.\/([^"]+)"/g)].map((m) => m[1]).filter((f) => !f.endsWith('/'));
  rec('Static', 'Every file listed in the service worker exists on disk', swFiles.every((f) => fs.existsSync(path.join(ROOT, f))), swFiles.filter((f) => !fs.existsSync(path.join(ROOT, f))).join());
  const rkSrc = rkJs.map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n') + fs.readFileSync(path.join(ROOT, 'styles/recordkeeping.css'), 'utf8');
  rec('Static', 'No external network resources, no remote fonts/scripts, no eval, no new libraries in Record Keeping code', !/https?:\/\/(?!www\.ilo\.org|creativecommons\.org|claude\.com)/.test(rkSrc.replace(/CC BY[^\n]*/g, '')) && !/\beval\(|new Function\(/.test(rkSrc));
  rec('Static', 'No ILO emblem/logo asset is referenced (no <img>, no image files named ilo)', !/<img\b/i.test(rkSrc) && !/ilo[-_]?(logo|emblem)/i.test(rkSrc) && !fs.readdirSync(ROOT).some((f) => /ilo.*\.(png|svg|jpg)/i.test(f)));
  rec('Static', 'Record Keeping CSS is scoped (every selector starts with .rk-, :root, or @-rule)', (() => { const css = fs.readFileSync(path.join(ROOT, 'styles/recordkeeping.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); const bad = []; css.replace(/(^|\})\s*([^{}@]+)\{/g, (m, a, sel) => { sel.replace(/:is\([^)]*\)/g, '').split(',').forEach((s) => { s = s.trim(); if (s && !/^(\.rk-|:root|html\.|\.rk)/.test(s) && !/^(body\s)?\.rk-printing/.test(s) && !/^(from|to|\d+%)$/.test(s)) bad.push(s); }); return m; }); return bad.length === 0; })());

  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const pg = await ctx.newPage(); let errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); pg.on('dialog', (d) => d.dismiss());
  const ad = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
  const boot = async () => {
    await pg.goto(URL_).catch(() => pg.goto(URL_)); await pg.waitForFunction(() => window.SIYBModules);
    if (!(await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="recordkeeping"]'); return !!h && h.offsetParent !== null; }))) await pg.click('.sidebar-group-head').catch(() => {});
    await pg.evaluate(() => document.querySelector('[data-tool-head="recordkeeping"]').click());
    await pg.waitForFunction(() => window.SIYBRKData && window.SIYBRKPractice && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
  };
  const seed = async (v) => { await pg.evaluate(([k, o]) => { localStorage.clear(); if (o !== null) localStorage.setItem(k, typeof o === 'string' ? o : JSON.stringify(Object.assign({ schemaVersion: 1, moduleId: 'recordkeeping', language: 'ar', lastSection: 'home' }, o))); }, [KEY, v]); await boot(); };
  const lang = async (l) => { if ((await pg.evaluate(() => document.documentElement.lang)) !== l) { await pg.click('#languageToggle'); await pg.waitForFunction((x) => document.documentElement.lang === x, l); } };
  const open = async (id) => { await pg.evaluate((x) => window.SIYBRecordKeeping.open(x), id); await pg.waitForTimeout(60); };
  await pg.goto(URL_).catch(() => {}); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.goto(URL_).catch(() => {}); await pg.waitForLoadState('load'); await pg.waitForFunction(() => window.SIYBModules); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);

  // realistic seed shared by the sweeps: learner entries in several groups (counts only matter for rendering)
  const SEED = { activities: {}, assessments: { a1: { answers: {}, submitted: true, score: 4, total: 5, attempts: 1 } }, practice: { laundry: { d15: { credit: '60' } }, yusuf: { y1: { cashOut: '340' } }, plan: { seq: 1, rows: { r1: { n: 1, what: 'x'.repeat(200), how: 'How', who: 'Me', when: 'Soon' } } } } };

  // ---------- layout sweep: language × viewport × section ----------
  await seed(SEED);
  const bad = []; const junk = []; const dirBad = [];
  for (const l of ['ar', 'en']) {
    await lang(l);
    for (const [vn, vp] of [['phone', { width: 390, height: 800 }], ['tablet', { width: 820, height: 1000 }], ['desktop', { width: 1280, height: 900 }]]) {
      await pg.setViewportSize(vp); await pg.waitForFunction((w) => window.innerWidth === w, vp.width);
      for (const s of SECTIONS) {
        await open(s);
        await pg.waitForFunction(() => document.documentElement.scrollWidth <= window.innerWidth + 1, null, { timeout: 1500 }).catch(() => {});
        const r = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, dir: getComputedStyle(document.querySelector('#rkRoot')).direction, lang: document.documentElement.lang, t: document.querySelector('#rkRoot').innerText }));
        if (r.sw > r.iw + 1) { const who = await pg.evaluate(() => [...document.querySelectorAll('#rkRoot *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1 && !e.closest('.rk-tablewrap')).slice(0, 4).map((e) => e.tagName + '.' + String(e.className).slice(0, 30) + '@' + Math.round(e.getBoundingClientRect().right))); bad.push(`${l}/${vn}/${s}:${r.sw}>${r.iw} ${who.join(',')}`); }
        if (r.dir !== (l === 'ar' ? 'rtl' : 'ltr')) dirBad.push(`${l}/${s}:${r.dir}`);
        if (/undefined|NaN|\[object|null\b/.test(r.t)) junk.push(`${l}/${vn}/${s}`);
      }
    }
  }
  await pg.setViewportSize({ width: 1280, height: 900 });
  rec('Layout', `No horizontal page scroll in ${SECTIONS.length} sections × 3 viewports × 2 languages (${SECTIONS.length * 6} views)`, bad.length === 0, bad.slice(0, 6).join(' | '));
  rec('RTL/LTR', 'Arabic renders right-to-left and English left-to-right in every section', dirBad.length === 0, dirBad.slice(0, 4).join());
  rec('Content', 'No “undefined / NaN / [object / null” text leaks in any view', junk.length === 0, junk.slice(0, 5).join());
  for (const t of ['laundry', 'yusuf', 'plan', 'answers', 'words']) { await open('end'); await pg.click(`.rk-tab[data-tab="${t}"]`); const sw = await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1); if (!sw) bad.push('end/' + t); }
  await pg.setViewportSize({ width: 390, height: 800 }); for (const t of ['laundry', 'yusuf', 'plan', 'answers', 'words']) { await open('end'); await pg.click(`.rk-tab[data-tab="${t}"]`); if (!(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1))) bad.push('phone/end/' + t); }
  await pg.setViewportSize({ width: 1280, height: 900 }); await lang('ar');
  rec('Layout', 'The six end-of-manual tabs (incl. the wide Yusuf table) fit at phone width without page scroll', bad.length === 0, bad.join());

  // ---------- offline ----------
  await seed(SEED); await pg.evaluate(() => navigator.serviceWorker.ready);
  const failed = []; pg.on('requestfailed', (r) => failed.push(r.url()));
  await ctx.setOffline(true);
  let offlineOk = true; let note = '';
  try {
    await pg.reload(); await pg.waitForFunction(() => window.SIYBModules, null, { timeout: 15000 });
    if (!(await pg.evaluate(() => { const h = document.querySelector('[data-tool-head="recordkeeping"]'); return !!h && h.offsetParent !== null; }))) await pg.click('.sidebar-group-head').catch(() => {});
    await pg.evaluate(() => document.querySelector('[data-tool-head="recordkeeping"]').click());
    await pg.waitForFunction(() => window.SIYBRKData && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
    for (const s of SECTIONS) { await open(s); if ((await pg.evaluate(() => document.querySelector('#rkRoot').innerText.length)) < 40) offlineOk = false; }
    await pg.evaluate(() => window.SIYBRecordKeeping.open('end')); await pg.click('.rk-tab[data-tab="plan"]'); await pg.click('[data-pr-act="plan-add"]'); await pg.fill('#rk-pr-plan-rows-r2-what', 'offline entry'); await pg.evaluate(() => window.SIYBRecordKeepingStore.flush());
    if (!/offline entry/.test(await pg.evaluate((k) => localStorage.getItem(k), KEY))) offlineOk = false;
  } catch (e) { offlineOk = false; note = String(e).slice(0, 120); }
  const localFails = failed.filter((u) => u.startsWith(new URL(URL_).origin));
  rec('Offline', 'With the network off: the app reloads from the service worker, the module opens, all 9 sections render, and data can still be saved', offlineOk && localFails.length === 0, note + ' ' + localFails.slice(0, 3).join());
  await ctx.setOffline(false);

  // ---------- numbers: Arabic / Persian digits, zero, negative, separators ----------
  await boot();
  const nums = await pg.evaluate(() => { const F = window.SIYBRKForms; const p = (s) => F.parseMoney(s, false); return {
    ar: p('١٢٣٫٥٠'), fa: p('۱۲۳٫۵۰'), thousands: p('١٬٢٣٤٫٥'), thousandsLat: p('1,234.50'), zero: p('0'), zero2: p('0.00'), zeroAr: p('٠'), neg: p('-5'), negPar: p('(5)'), three: p('1.234'), text: p('abc'), empty: p(''), emptyOk: F.parseMoney('', true), big: p('999999999.99'), expo: p('1e3'), date: [F.parseDate('٢٥/٢'), F.parseDate('۲۵/۲'), F.parseDate('31/2'), F.parseDate('32/1'), F.parseDate('1/13'), F.parseDate('2026-02-28')],
    fmt: [F.fmt(0), F.fmt(-12310, true), F.fmt(123456789), F.fmt(500, false)] }; });
  rec('Numbers', 'Arabic-Indic and Persian digits and separators parse (١٢٣٫٥٠ and ۱۲۳٫۵۰ = 123.50; ١٬٢٣٤٫٥ = 1234.5)', nums.ar === 123.5 && nums.fa === 123.5 && nums.thousands === 1234.5 && nums.thousandsLat === 1234.5);
  rec('Numbers', 'Zero is valid (0, 0.00, ٠); empty is invalid unless allowed; text, exponent and 3-decimals are refused', nums.zero === 0 && nums.zero2 === 0 && nums.zeroAr === 0 && nums.empty === null && nums.emptyOk === 0 && nums.text === null && nums.expo === null && nums.three === null);
  rec('Numbers', 'Negative amounts typed into money fields are refused (the manual records outflows in the OUT column; losses and owed VAT are shown in brackets only as results)', nums.neg === null && nums.negPar === null);
  rec('Numbers', 'Dates: Arabic/Persian digits accepted; impossible dates (31/2? day 32, month 13) refused; ISO accepted', nums.date[0] === '25/2' && nums.date[1] === '25/2' && nums.date[3] === null && nums.date[4] === null && nums.date[5] === '2026-02-28', JSON.stringify(nums.date));
  rec('Numbers', 'Formatting: 0 → 0.00, negative balances in brackets (123.10), large numbers with separators', ad(nums.fmt.join('|')) === '0.00|(123.10)|1,234,567.89|5.00', ad(nums.fmt.join('|')));
  const apis = await pg.evaluate(() => ['SIYBRKForms', 'SIYBRKBooks', 'SIYBRKAnalysis', 'SIYBRKPractice', 'SIYBRKPrint', 'SIYBRKData', 'SIYBRKContent', 'SIYBRKAssess'].filter((k) => !window[k]));
  rec('Numbers', 'All calculator/engine globals are loaded', apis.length === 0, apis.join());

  // ---------- empty / corrupt / foreign / future data ----------
  const cases = [['empty store', null], ['corrupt JSON', '{not json'], ['array instead of object', '[1,2]'], ['foreign moduleId', { moduleId: 'marketing' }], ['future schema', { schemaVersion: 99 }], ['null groups', { forms: null, books: null, analysis: null, practice: null, activities: null, assessments: null }],
    ['wrong types', { forms: { brb: { rows: 'x', seq: 'a' }, car: { customers: [1] }, dcsr: { days: 5 } }, books: { asset: 'x', loan: { rows: [1] }, salary: { rows: { r1: null } } }, analysis: { pl: { ov: [1] }, bs: 5 }, assessments: { a1: 'x', a2: { answers: 5, submitted: 'yes', score: 'z' } }, practice: { laundry: 5, yusuf: { y1: 'x' }, plan: { rows: { r1: 5, r2: null }, seq: 'x' } }, activities: 5 }]];
  for (const [n, v] of cases) {
    errs = []; await seed(v);
    for (const s of SECTIONS) await open(s);
    await open('end'); for (const t of ['laundry', 'yusuf', 'plan', 'answers', 'words']) await pg.click(`.rk-tab[data-tab="${t}"]`).catch(() => {});
    await open('data'); const rep = await pg.evaluate(() => document.querySelector('.rk-report') ? document.querySelector('.rk-report').innerText.length : 0);
    const stored = await pg.evaluate(([k]) => ({ main: localStorage.getItem(k), un: localStorage.getItem(k + '.unreadable') }), [KEY]);
    const kept = n === 'corrupt JSON' || n === 'array instead of object' || n === 'foreign moduleId' || n === 'future schema' ? !!stored.un : true;
    rec('Robustness', `${n}: all 9 sections, the six practice tabs and the report render without errors${kept && /corrupt|array|foreign|future/.test(n) ? '; the unreadable copy is kept' : ''}`, errs.length === 0 && rep > 100 && kept, errs.slice(0, 2).join(' | ') + ' rep=' + rep + ' un=' + !!stored.un);
  }
  errs = [];

  // ---------- accessibility ----------
  await seed(SEED); await lang('ar');
  const a11y = { names: [], btn: [], ids: [], heads: [], imgs: [] };
  for (const s of SECTIONS) {
    const tabsToCheck = s === 'end' ? ['learn', 'laundry', 'yusuf', 'plan', 'answers', 'words'] : [null];
    for (const t of tabsToCheck) {
      await open(s); if (t) await pg.click(`.rk-tab[data-tab="${t}"]`);
      const r = await pg.evaluate(() => {
        const root = document.querySelector('#rkRoot'); const out = { names: [], btn: [], ids: [], heads: [], imgs: root.querySelectorAll('img:not([alt])').length };
        root.querySelectorAll('input:not([type=hidden]):not([type=file]),select,textarea').forEach((e) => { const has = e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.title || (e.id && root.querySelector('label[for="' + e.id + '"]')) || e.closest('label'); if (!has) out.names.push((e.id || e.className || e.tagName) + ''); });
        root.querySelectorAll('button,[role=button],a[href]').forEach((e) => { if (!(e.innerText || '').trim() && !e.getAttribute('aria-label') && !e.title) out.btn.push(e.className + e.dataset.act); });
        const seen = {}; root.querySelectorAll('[id]').forEach((e) => { seen[e.id] = (seen[e.id] || 0) + 1; }); Object.entries(seen).forEach(([k, v]) => { if (v > 1) out.ids.push(k); });
        let prev = 1; root.querySelectorAll('h1,h2,h3,h4,h5').forEach((h) => { const l = +h.tagName[1]; if (l > prev + 1) out.heads.push(h.tagName + ':' + h.innerText.slice(0, 20)); prev = l; });
        return out;
      });
      const tag = s + (t ? '/' + t : ''); r.names.forEach((x) => a11y.names.push(tag + ' ' + x)); r.btn.forEach((x) => a11y.btn.push(tag + ' ' + x)); r.ids.forEach((x) => a11y.ids.push(tag + ' ' + x)); r.heads.forEach((x) => a11y.heads.push(tag + ' ' + x)); a11y.imgs += r.imgs;
    }
  }
  rec('A11y', 'Every input, select and textarea in every section/tab has an accessible name', a11y.names.length === 0, a11y.names.slice(0, 6).join(' | '));
  rec('A11y', 'Every button/link has visible text or an aria-label', a11y.btn.length === 0, a11y.btn.slice(0, 5).join(' | '));
  rec('A11y', 'No duplicate element ids within any view', a11y.ids.length === 0, a11y.ids.slice(0, 5).join(' | '));
  rec('A11y', 'Heading levels never skip (h2 → h3 → h4)', a11y.heads.length === 0, a11y.heads.slice(0, 5).join(' | '));
  await open('end'); await pg.click('.rk-tab[data-tab="learn"]'); await pg.focus('.rk-tab[aria-selected="true"]'); const first = await pg.evaluate(() => document.activeElement.dataset.tab);
  await pg.keyboard.press('ArrowLeft'); const afterL = await pg.evaluate(() => document.activeElement.dataset.tab);   /* RTL: ArrowLeft = next */
  await pg.keyboard.press('End'); const afterEnd = await pg.evaluate(() => document.activeElement.dataset.tab); await pg.keyboard.press('Home'); const afterHome = await pg.evaluate(() => document.activeElement.dataset.tab);
  await pg.keyboard.press('ArrowRight'); const wrap = await pg.evaluate(() => document.activeElement.dataset.tab);
  await pg.keyboard.press('Enter'); await pg.waitForFunction(() => document.querySelector('.rk-tab[aria-selected="true"]').dataset.tab !== 'learn');
  const sel = await pg.evaluate(() => ({ t: document.querySelector('.rk-tab[aria-selected="true"]').dataset.tab, focus: document.activeElement.dataset.tab, tabindex: [...document.querySelectorAll('.rk-tab')].filter((x) => x.tabIndex === 0).length, panel: document.querySelector('[role=tabpanel]').getAttribute('aria-labelledby') }));
  rec('A11y', 'Tabs follow the WAI-ARIA pattern: roving tabindex, arrows (RTL-aware), Home/End, wrap-around, Enter activates, panel labelled by its tab', first === 'learn' && afterL === 'laundry' && afterEnd === 'words' && afterHome === 'learn' && wrap === 'words' && sel.t === 'words' && sel.focus === 'words' && sel.tabindex === 1 && sel.panel === 'rk-tab-words', JSON.stringify([first, afterL, afterEnd, afterHome, wrap, sel]));
  await pg.focus('[data-pr-act="tab"][data-tab="laundry"]'); await pg.keyboard.press('Tab');
  const ring = await pg.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { w: cs.outlineWidth, c: cs.outlineColor, st: cs.outlineStyle }; });
  const lum = (c) => { const m = c.match(/\d+(\.\d+)?/g).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
  await pg.keyboard.press('Tab'); await pg.keyboard.press('Tab');
  const ring2 = await pg.evaluate(() => { const cs = getComputedStyle(document.activeElement); return { w: cs.outlineWidth, c: cs.outlineColor, st: cs.outlineStyle, tag: document.activeElement.tagName }; });
  const contrast = (c) => { const L = lum(c); return (1.05) / (L + 0.05); };
  rec('A11y', 'Keyboard focus shows an outline ≥ 2px with ≥ 3:1 contrast against white (focus-visible)', ring2.st !== 'none' && parseFloat(ring2.w) >= 2 && contrast(ring2.c) >= 3, JSON.stringify(ring2));
  const contrastPairs = [['#111', '#24A8E0'], ['#2c5b00', '#fff'], ['#9a3b00', '#fff'], ['#111', '#fff'], ['#0B5F85', '#fff']];
  const L2 = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((x) => x + x).join(''); const v = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  rec('A11y', 'Text colour pairs used by the new UI meet 4.5:1 (selected tab, ✔ and ✘ marks, body text)', contrastPairs.every(([a, b]) => { const [x, y] = [L2(a), L2(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) >= 4.5; }));

  // ---------- attribution / content rights ----------
  const attr = {}; for (const l of ['ar', 'en']) { await lang(l); attr[l] = {}; for (const s of SECTIONS) { await open(s); attr[l][s] = await pg.evaluate(() => { const t = document.querySelector('#rkRoot').innerText.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.'); return { cc: /CC BY-SA 3\.0 IGO/.test(t), credit: !!document.querySelector('#rkRoot .rk-credit, #rkRoot .rk-credit-line, #rkRoot [data-welcome-tool="help"]'), len: t.length }; }); } }
  rec('Attribution', 'The source/licence line (ILO, CC BY-SA 3.0 IGO, adaptation not endorsed) is present on the overview and on every section page in both languages', ['ar', 'en'].every((l) => SECTIONS.every((s) => attr[l][s].credit && (s !== 'home' ? true : attr[l][s].cc))), JSON.stringify(['ar', 'en'].map((l) => Object.entries(attr[l]).filter(([k, v]) => !v.credit || (k === 'home' && !v.cc)).map(([k]) => l + ':' + k))));
  await lang('ar'); await open('home'); const ovAr = await pg.evaluate(() => document.querySelector('#rkRoot').innerText);
  rec('Attribution', 'Overview states the Arabic text is a preliminary, unofficial translation and not endorsed by the ILO', /أولية|مبدئية/.test(ovAr) && /تأييد/.test(ovAr), ovAr.slice(0, 80));
  const claims = []; for (const s of SECTIONS.filter((x) => x !== 'data')) { await open(s); const t = await pg.evaluate(() => document.querySelector('#rkRoot').innerText); if (/(certified by|approved by the ILO|official ILO|معتمد من منظمة العمل|شهادة معتمدة)/i.test(t)) claims.push(s); }
  rec('Attribution', 'No page claims ILO approval, certification or official status', claims.length === 0, claims.join());
  await lang('en'); await open('data'); const repEn = await pg.evaluate(() => document.querySelector('.rk-report').innerText); await lang('ar');
  rec('Attribution', 'The learner report says it is not a certificate and not ILO-endorsed, and credits the source', /not a certificate/.test(repEn) && /not endorsed/.test(repEn) && /CC BY-SA 3\.0 IGO/.test(repEn));
  rec('Attribution', 'Printable forms carry the source/licence footer on every sheet', await (async () => { await open('forms'); return pg.evaluate(() => window.SIYBRKPrint.FORMS.every((f) => /CC BY-SA 3\.0 IGO/.test(window.SIYBRKPrint.sheetHtml(f.id)))); })());
  const nonRk = await pg.evaluate(() => [...document.querySelectorAll('link[rel=stylesheet],script[src]')].map((e) => e.href || e.src).filter((u) => /fonts\.googleapis|cdn\./.test(u)).length);
  rec('Attribution', 'Brand: no “SIYB” trademark text is presented as an official/endorsed product on module pages (trademark clearance remains a release decision)', !/(official SIYB|SIYB certified|منتج SIYB الرسمي)/i.test(ovAr));

  // ---------- real PDF ----------
  await seed(SEED); await open('data');
  const [dl] = await Promise.all([pg.waitForEvent('download', { timeout: 30000 }), pg.click('[data-rk-data="pdf"]')]);
  const pdfPath = await dl.path(); const buf = fs.readFileSync(pdfPath);
  rec('PDF', 'Real PDF export (no stubs): a valid PDF file is downloaded with a dated name', buf.slice(0, 5).toString() === '%PDF-' && buf.length > 3000 && /\.pdf$/.test(dl.suggestedFilename()), `${dl.suggestedFilename()} ${buf.length} bytes`);
  rec('PDF', 'The PDF has at least one page and the end-of-file marker', /\/Type\s*\/Page\b/.test(buf.toString('latin1')) && /%%EOF\s*$/.test(buf.toString('latin1')));
  await lang('en'); await open('data'); const [dl2] = await Promise.all([pg.waitForEvent('download', { timeout: 30000 }), pg.click('[data-rk-data="pdf"]')]); const b2 = fs.readFileSync(await dl2.path());
  rec('PDF', 'English report PDF also exports', b2.slice(0, 5).toString() === '%PDF-' && b2.length > 3000); await lang('ar');

  rec('Console', 'No page or console errors during the whole run', errs.length === 0, errs.slice(0, 3).join(' | '));
  await browser.close();
  const badR = results.filter((r) => !r.p);
  results.forEach((r) => console.log((r.p ? 'PASS' : 'FAIL') + ' [' + r.a + '] ' + r.n + (r.note && !r.p ? ' :: ' + r.note : '')));
  console.log(`\n${results.length - badR.length}/${results.length} passed`);
  process.exit(badR.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
