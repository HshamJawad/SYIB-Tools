/* SIYB Help module QA: sidebar entry "المساعدة", Source and licence card, de-duplicated attribution on Planning / Record Keeping section pages.
 * Run: node tests/help-qa.js   (Playwright + Chrome + `python3 -m http.server 8123` at the repo root). Condition-based waits only. */
const { chromium } = require('playwright');
const fs = require('fs');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const results = []; const rec = (a, n, p, note) => results.push({ a, n, p: !!p, note: note || '' });
const AR = /[؀-ۿ]/;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(URL_).catch(() => {}); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.goto(URL_).catch(() => {}); await pg.waitForLoadState('load'); await pg.waitForFunction(() => window.SIYBModules); await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
  const before = await pg.evaluate(() => Object.keys(localStorage).sort().join('|'));
  const openTool = async (id) => { await pg.evaluate((i) => document.querySelector(`[data-tool-head="${i}"]`).click(), id); };

  rec('Sidebar', 'Help is registered last, outside the IYB group, titled المساعدة / Help', await pg.evaluate(() => { const r = window.SIYBModules.list(); const h = r[r.length - 1]; return h.id === 'help' && !h.group && h.title.ar === 'المساعدة' && h.title.en === 'Help' && h.external.global === 'SIYBHelp'; }));
  rec('Sidebar', 'A top-level "المساعدة" entry exists in the sidebar (not nested in a group)', await pg.evaluate(() => { const b = document.querySelector('[data-tool-head="help"]'); return !!b && /المساعدة/.test(b.innerText) && !b.closest('.sidebar-group'); }));
  await openTool('help'); await pg.waitForFunction(() => window.SIYBHelp && document.querySelector('#helpRoot .hp-card'), null, { timeout: 15000 });
  rec('Sidebar', 'Opening Help shows the Source and licence card and marks its sub-menu item active', await pg.evaluate(() => { const a = document.querySelector('[data-nav-item="help-sources"]'); return !!a && a.classList.contains('active') && a.getAttribute('aria-current') === 'page' && /المصدر والترخيص/.test(a.innerText) && document.body.classList.contains('mode-help'); }));
  const T = async () => pg.evaluate(() => document.querySelector('#helpRoot').innerText);
  let t = await T(); t = t.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.');
  rec('Card', 'States ILO as source and CC BY-SA 3.0 IGO', /International Labour Office \(ILO\)/.test(t) && /CC BY-SA 3\.0 IGO/.test(t));
  rec('Card', 'Licence link points to creativecommons.org (opens safely in a new tab)', await pg.evaluate(() => { const a = document.querySelector('#helpRoot a'); return a && a.href === 'https://creativecommons.org/licenses/by-sa/3.0/igo/' && a.target === '_blank' && /noopener/.test(a.rel); }));
  rec('Card', 'Lists the six ILO-based modules with the original works and year', await pg.evaluate(() => document.querySelectorAll('#helpRoot .hp-table tbody tr').length === 6) && /Generate Your Business Idea/.test(t) && /Marketing/.test(t) && /Planning for Your Business/.test(t) && /Record Keeping/.test(t) && /People and Productivity/.test(t) && /Start Your Business/.test(t) && /2015/.test(t));
  rec('Card', 'Adaptation and translation disclaimers present (English original and Arabic)', /not endorsed by the ILO/.test(t) && /should not be considered an official ILO translation/.test(t) && /لا يحظى بتأييد منظمة العمل الدولية/.test(t) && /لم يُعدّها مكتب العمل الدولي/.test(t));
  rec('Card', 'Preliminary-translation note and no-emblem / SIYB-brand statements present', /ترجمة أولية/.test(t) && /لا يُستخدم شعار منظمة العمل الدولية/.test(t) && /SME Unit|وحدة المنشآت الصغيرة/.test(t));
  rec('Card', 'No images or SVG logos in the Help module', await pg.evaluate(() => document.querySelectorAll('#helpRoot img, #helpRoot svg').length === 0));
  rec('Card', 'Table is a labelled, focusable region with column headers', await pg.evaluate(() => { const w = document.querySelector('#helpRoot .hp-tablewrap'); return w.tabIndex === 0 && !!w.getAttribute('aria-label') && document.querySelectorAll('#helpRoot .hp-table thead th[scope="col"]').length === 3; }));
  rec('Storage', 'Help stores nothing: no localStorage key was created or changed', (await pg.evaluate(() => Object.keys(localStorage).sort().join('|'))) === before);
  rec('Extensible', 'Cards are data-driven (SIYBHelp.sections lists the card ids, sub-menu built from them)', await pg.evaluate(() => window.SIYBHelp.sections.join() === 'sources' && document.querySelectorAll('[data-nav-group="help"] [data-nav-item]').length === window.SIYBHelp.sections.length));

  // language
  await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForFunction(() => document.documentElement.lang === 'en' && /Source and licence/.test(document.querySelector('#helpRoot').innerText));
  t = await T(); rec('Language', 'English mode: English card, no Arabic letters, LTR', !AR.test(t) && /Source and licence/.test(t) && (await pg.evaluate(() => getComputedStyle(document.documentElement).direction)) === 'ltr', (t.match(/.{0,15}[؀-ۿ]+/g) || []).slice(0, 2).join('|'));
  rec('Language', 'English mode: sidebar entry and heading read Help', await pg.evaluate(() => /Help/.test(document.querySelector('[data-tool-head="help"]').innerText) && document.getElementById('workspaceTitle').textContent === 'Help'));
  rec('Language', 'English mode: every sidebar tool title is English (Marketing, Planning, Record Keeping, Help)', await pg.evaluate(() => [...document.querySelectorAll('.sidebar-tool-head')].every((e) => !/[؀-ۿ]/.test(e.innerText))));
  await pg.evaluate(() => document.querySelector('#languageToggle').click()); await pg.waitForFunction(() => document.documentElement.lang === 'ar' && /المصدر والترخيص/.test(document.querySelector('#helpRoot').innerText));

  // de-duplication: Record Keeping
  await openTool('recordkeeping'); await pg.waitForFunction(() => window.SIYBRecordKeeping && document.querySelector('#rkRoot h2'), null, { timeout: 15000 });
  await pg.evaluate(() => window.SIYBRecordKeeping.open('home')); await pg.waitForFunction(() => document.querySelector('#rkRoot .rk-credit'));
  rec('De-dup', 'Record Keeping overview keeps the full attribution card', await pg.evaluate(() => /CC BY-SA [3٣][.٫][0٠] IGO/.test(document.querySelector('#rkRoot .rk-credit').innerText)));
  let counts = []; for (const s of ['intro', 'p1', 'p2', 'p3', 'forms']) { await pg.evaluate((x) => window.SIYBRecordKeeping.open(x), s); await pg.waitForFunction((x) => window.SIYBRecordKeeping.current() === x, s); counts.push(await pg.evaluate(() => [document.querySelectorAll('#rkRoot .rk-credit').length, document.querySelectorAll('#rkRoot .rk-credit-line').length])); }
  rec('De-dup', 'Record Keeping section pages show one short credit line and no full card', counts.every((c) => c[0] === 0 && c[1] === 1), JSON.stringify(counts));
  rec('De-dup', 'The credit line keeps the ILO source, licence and not-endorsed / not-official-translation notes', await pg.evaluate(() => { const t = document.querySelector('#rkRoot .rk-credit-line').innerText; return /ILO/.test(t) && /CC BY-SA/.test(t) && /تأييد/.test(t) && /غير رسمية/.test(t); }));
  await pg.click('#rkRoot .rk-credit-line [data-welcome-tool="help"]'); await pg.waitForFunction(() => document.body.classList.contains('mode-help') && document.querySelector('#helpRoot .hp-card'));
  rec('De-dup', 'The credit line opens Help → Source and licence', await pg.evaluate(() => window.SIYBHelp.current() === 'sources' && !document.body.classList.contains('mode-recordkeeping')));
  // Planning
  await openTool('planning'); await pg.waitForFunction(() => window.SIYBPlanning && document.querySelector('#pypRoot h2'), null, { timeout: 15000 });
  await pg.evaluate(() => window.SIYBPlanning.open('home')); await pg.waitForFunction(() => document.querySelector('#pypRoot .pyp-credit'));
  const secs = await pg.evaluate(() => window.SIYBPlanning.sections.filter((s) => s !== 'home'));
  const pc = []; for (const s of secs) { await pg.evaluate((x) => window.SIYBPlanning.open(x), s); await pg.waitForFunction((x) => window.SIYBPlanning.current() === x, s); pc.push([s, await pg.evaluate(() => [document.querySelectorAll('#pypRoot .pyp-credit').length, document.querySelectorAll('#pypRoot .pyp-credit-line').length])]); }
  rec('De-dup', 'Planning: no section page shows the full card more than once-per-module (only the overview does); content sections show the short line', pc.every(([s, c]) => c[0] === 0 && (s === 'data' ? c[1] === 0 : c[1] === 1)), JSON.stringify(pc));
  const linkSec = pc.find(([s, c]) => c[1] === 1)[0]; await pg.evaluate((x) => window.SIYBPlanning.open(x), linkSec); await pg.waitForFunction((x) => window.SIYBPlanning.current() === x, linkSec);
  await pg.click('#pypRoot .pyp-credit-line [data-welcome-tool="help"]'); await pg.waitForFunction(() => document.body.classList.contains('mode-help'));
  rec('De-dup', 'Planning credit line opens Help → Source and licence', await pg.evaluate(() => window.SIYBHelp.current() === 'sources'));

  // welcome + layout
  rec('Welcome', 'The Help card is generated on the welcome page from the registry', await pg.evaluate(() => { const r = window.SIYBModules.list().some((m) => m.id === 'help'); return r && !!document.querySelector('[data-welcome-tool="help"]'); }));
  for (const w of [1280, 768, 375]) { await pg.setViewportSize({ width: w, height: 900 }); await openTool('help'); await pg.waitForSelector('#helpRoot .hp-card'); rec('Layout', `Help has no horizontal page overflow at ${w}px`, await pg.waitForFunction(() => document.documentElement.scrollWidth <= window.innerWidth + 1, null, { timeout: 4000 }).then(() => true).catch(() => false)); }

  // packaging
  const sw = fs.readFileSync('service-worker.js', 'utf8'); const reg = fs.readFileSync('src/modules/registry.js', 'utf8'); const idx = fs.readFileSync('index.html', 'utf8');
  rec('Packaging', 'help.js and help.css are in APP_SHELL; css linked; script registered', sw.includes('./src/modules/help.js') && sw.includes('./styles/help.css') && idx.includes('styles/help.css') && reg.includes("'src/modules/help.js'"));
  rec('Packaging', 'Version 0.50.0 consistent in service worker, app.js and index.html', /v0\.50\.0/.test(sw) && fs.readFileSync('src/app.js', 'utf8').includes('0.50.0') && idx.includes('0.50.0') && !/0\.32\.0/.test(sw));
  const css = fs.readFileSync('styles/help.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').split('}').map((r) => r.split('{')[0].trim()).filter(Boolean).flatMap((x) => x.split(',').map((y) => y.trim())).filter((x) => !/hp-/.test(x));
  rec('Packaging', 'Every selector in help.css is hp- prefixed', css.length === 0, css.slice(0, 3).join());
  rec('Packaging', 'No JavaScript errors during the whole run', errs.length === 0, errs.slice(0, 3).join('|'));
  await browser.close();
  let f = 0; for (const r of results) { if (!r.p) f++; console.log((r.p ? 'PASS' : 'FAIL') + '  [' + r.a + '] ' + r.n + (r.p || !r.note ? '' : '  -> ' + r.note)); }
  console.log(`PASSED ${results.length - f}  FAILED ${f}`); process.exit(f ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
