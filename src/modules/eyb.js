/* EYB (mode "eyb") – Expand Your Business: shell, overview, section rendering, learner exercises, backup / restore / erase (Phase 1).
   Chapters are added phase by phase (see docs/EYB-MODULE-PLAN.md). Source / copyright / translation notices live in Help (one link only).
   Scoped under .ey-root; all actions use the "eyx-" prefix. Shares nothing with other modules (own store key siyb.eyb.v1). */
(() => {
  'use strict';
  const D = window.SIYB_EYB_DATA;
  const B = D.B;
  const store = window.SIYBEybStore;
  const $ = (id) => document.getElementById(id);
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (o && typeof o === 'object' ? (o[lang()] ?? '') : (o ?? ''));
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NAV = [{ id: 'home', icon: '▥', no: '', title: D.B('لوحة وسّع عملك', 'Expand Your Business overview') }].concat(D.SECTIONS);
  const byId = (id) => NAV.find((s) => s.id === id) || NAV[0];
  let root = null; let currentId = null;
  const CONTENT = () => window.SIYB_EYB_CONTENT || {};
  const ACTS = () => (window.SIYB_EYB_ACTIVITIES || { A: {} }).A;
  const ui = { openAct: null };
  const secName = (s) => (s.no ? X("الفصل ", "Chapter ") + s.no + ": " : "") + T(s.title);
  const later = (s) => X('المحتوى في المرحلة ' + s.phase + ' من التطوير', 'Content arrives in development phase ' + s.phase);
  const appTag = () => `<span class="ey-apptag">${X('إرشاد التطبيق', 'Application guidance')}</span>`;
  const notice = (txt, cls) => `<div class="ey-notice${cls ? ' ' + cls : ''}" role="note">${appTag()} ${txt}</div>`;
  const prelim = () => notice(X('هذه الوحدة <strong>ملخّص تعليمي وأدوات تمارين</strong> مبنية على دليل منظمة العمل الدولية «وسّع عملك» (2012) بصياغة موجزة، وليست نسخة من الدليل ولا ترجمة رسمية له. النص العربي <strong>ترجمة أولية</strong> لم تراجعها المنظمة. للرجوع إلى الدليل الكامل انظر «المساعدة».', 'This module is a <strong>learning summary and exercise tools</strong> based on the ILO manual “Expand Your Business” (2012), written in condensed form; it is not a copy of the manual or an official translation. The Arabic text is a <strong>preliminary translation</strong> not reviewed by the ILO. See Help for the full manual and its copyright.'));
  const edu = () => notice(X('هذه الوحدة أداة تعليمية لتخطيط المشروع، ولا تقدّم استشارة مالية أو قانونية.', 'This module is a learning tool for business planning; it does not give financial or legal advice.'));
  const privacy = () => notice(X('تُحفظ إجاباتك على هذا الجهاز فقط ولا تُرسل إلى أي جهة. لا تكتب بيانات شخصية حساسة في الحقول.', 'Your entries are saved on this device only and are never sent anywhere. Do not type sensitive personal data in the fields.'));
  const storageNote = () => (store.status().available ? '' : `<div class="ey-notice warn" role="alert">${X('تعذّر الحفظ الدائم على هذا الجهاز؛ تُحفظ بياناتك في الذاكرة المؤقتة لهذه الجلسة فقط.', 'Permanent saving is unavailable on this device; your entries are kept in memory for this session only.')}</div>`);

  function buildNav() {
    const nav = document.querySelector('[data-nav-group="eyb"]'); if (!nav) return;
    const act = document.body.classList.contains('mode-eyb');
    nav.innerHTML = NAV.map((s) => {
      const on = act && s.id === currentId;
      return `<button type="button" class="global-nav-item${on ? ' active' : ''}" data-nav-item="eyb-${s.id}" data-section="${s.id}"${on ? ' aria-current="page"' : ''}><span class="global-nav-icon">${s.icon}</span><span class="global-nav-label">${s.no ? `<bdi>${s.no}</bdi> · ` : ''}${esc(T(s.title))}</span></button>`;
    }).join('');
  }
  function setHeading() {
    const t = $('workspaceTitle'), d = $('workspaceDescription'), n = $('workspaceBadgeNumber'), l = $('workspaceBadgeLabel');
    if (t) t.textContent = X('وسّع عملك (EYB)', 'Expand Your Business (EYB)');
    if (d) d.textContent = X('ثلاثة عشر قسماً تقودك من تقييم جاهزيتك إلى إعداد خطة المشروع والخطة التنفيذية للبدء', 'Thirteen parts that take you from assessing your readiness to a Business Plan and an Action Plan for starting');
    if (n) n.textContent = 'EYB';
    if (l) l.textContent = X('وسّع عملك · استراتيجية النمو', 'Expand Your Business · Growth strategy');
  }

  const pill = (s) => (s.ready ? `<span class="ey-status ready">${X('متاح', 'Available')}</span>` : `<span class="ey-status">${esc(later(s))}</span>`);
  const li = (items) => items.map((i) => `<li>${esc(T(i))}</li>`).join('');
  const val = (path) => String(store.get(path, '') || '');
  const area = (path, label, rows) => `<textarea class="ey-input" translate="no" data-user-text rows="${rows || 3}" data-ey-path="${esc(path)}" id="eyf-${esc(path.replace(/\./g, '-'))}" aria-label="${esc(T(label))}">${esc(val(path))}</textarea>`;
  const radio = (path, v, text, name) => `<label><input type="radio" name="${esc(name)}" data-ey-radio="${esc(path)}" value="${esc(v)}"${val(path) === v ? ' checked' : ''}> ${esc(T(text))}</label>`;

  /* ---------- generic activity widgets (Phase 2+) ---------- */
  const num = (v) => { const t = String(v || '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[٫,]/g, '.').replace(/[^0-9.\-]/g, ''); const n = parseFloat(t); return Number.isFinite(n) ? n : 0; };
  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const cellInput = (path, k, label) => (k === 'area'
    ? `<textarea class="ey-input" translate="no" data-user-text rows="3" data-ey-path="${esc(path)}" aria-label="${esc(label)}">${esc(val(path))}</textarea>`
    : `<input type="text" class="ey-input" translate="no" data-user-text${k === 'num' ? ' inputmode="decimal" data-ey-num' : ''} data-ey-path="${esc(path)}" value="${esc(val(path))}" aria-label="${esc(label)}">`);
  function wGrid(w) {
    const n = Math.min(w.max, Math.max(w.rows, Number(store.get(w.base + '.n', 0)) || 0));
    const head = w.cols.map((c) => `<th scope="col">${esc(T(c.h))}</th>`).join('');
    let body = '';
    for (let r = 0; r < n; r++) body += `<tr>${w.cols.map((c, i) => `<td>${cellInput(`${w.base}.r${r}.c${i}`, c.k, T(c.h) + ' ' + (r + 1))}</td>`).join('')}</tr>`;
    const sums = w.cols.some((c) => c.sum) ? `<tr class="ey-sumrow"><th scope="row" colspan="${Math.max(1, w.cols.findIndex((c) => c.sum))}">${X('المجموع', 'Total')}</th>${w.cols.map((c, i) => (c.sum ? `<td><output data-ey-gsum="${i}"></output></td>` : (i >= w.cols.findIndex((x) => x.sum) ? '<td></td>' : ''))).join('')}</tr>` : '';
    return `<div class="ey-scroll"><table class="ey-tbl ey-grid" data-base="${esc(w.base)}"><caption>${esc(T(w.cap))}</caption><thead><tr>${head}</tr></thead><tbody>${body}${sums}</tbody></table></div>
      ${n < w.max ? `<button type="button" class="ey-btn" data-act="eyx-addrow" data-base="${esc(w.base)}" data-n="${n}">${X('+ إضافة صف', '+ Add a row')}</button>` : ''}`;
  }
  const addBtn = (base, n, max, txt) => (n < max ? `<button type="button" class="ey-btn" data-act="eyx-addrow" data-base="${esc(base)}" data-n="${n}">${txt}</button>` : '');
  /* ---------- content blocks ---------- */
  const tbl = (b) => `<div class="ey-scroll"><table class="ey-tbl ey-tbl-g">${b.cap ? `<caption>${esc(T(b.cap))}</caption>` : ''}<thead><tr>${b.head.map((h) => `<th scope="col">${esc(T(h))}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(T(r[0]))}</th>${r.slice(1).map((c) => `<td>${esc(T(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const example = (b) => `<article class="ey-ex"><h4>${esc(T(b.name))}</h4><p>${esc(T(b.story))}</p><table class="ey-tbl ey-tbl-kv"><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(T(r[0]))}</th><td>${r[1].length > 1 ? `<ul class="ey-list">${li(r[1])}</ul>` : esc(T(r[1][0]))}</td></tr>`).join('')}</tbody></table></article>`;
  const cell = (c) => {
    const o = c && typeof c === 'object' && !Array.isArray(c) && 'c' in c ? c : { c };
    const v = o.c; const inner = v && v.l ? `<ul class="ey-list">${v.l.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : esc(v);
    return { html: inner, rs: o.rs };
  };
  const etbl = (b) => { const d = b.d[lang()]; return `<div class="ey-ex">${b.name ? `<h4>${esc(T(b.name))}</h4>` : ''}<div class="ey-scroll"><table class="ey-tbl ey-tbl-g"><thead><tr>${d.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map((r) => `<tr>${r.map((c, i) => { const x = cell(c); return `<${i === 0 ? 'th scope="row"' : 'td'}${x.rs > 1 ? ` rowspan="${x.rs}"` : ''}>${x.html}</${i === 0 ? 'th' : 'td'}>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`; };
  const flow = (b) => `<div class="ey-ex"><h4>${esc(T(b.name))}</h4><ol class="ey-flow">${b[lang()].map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>`;
  function renderBlock(b) {
    if (b.only && b.only !== lang()) return '';
    switch (b.t) {
      case 'h2': return `<h3 class="ey-h2">${esc(T(b.title))}</h3>`;
      case 'p': return `<p>${esc(T(b.x))}</p>`;
      case 'ul': return `<div class="ey-blk">${b.head ? `<p>${esc(T(b.head))}</p>` : ''}<ul class="ey-list">${li(b.items)}</ul></div>`;
      case 'note': return `<div class="ey-keynote"><p>${esc(T(b.x))}</p></div>`;
      case 'appnote': return `<p class="ey-appnote">${appTag()} ${esc(T(b.x))}</p>`;
      case 'sum': return `<section class="ey-summary" aria-label="${esc(X('الخلاصة', 'Summary'))}"><h3>${X('الخلاصة', 'Summary')}</h3>${b.lead ? `<p>${esc(T(b.lead))}</p>` : ''}<ul class="ey-list">${li(b.items)}</ul></section>`;
      case 'h3': return `<h4 class="ey-h3">${esc(T(b.title))}</h4>`;
      case 'h4': return `<h5 class="ey-h4">${esc(T(b.title))}</h5>`;
      case 'etbl': return etbl(b);
      case 'flow': return flow(b);
      case 'tbl': return tbl(b);
      case 'ex': return example(b);
      case 'act': return renderActivity(b.n);
      default: return '';
    }
  }

  /* ---- Phase 8: backup / restore / erase of the learner's own entries (local only; nothing is sent anywhere) ---- */
  const FILE_ERR = {
    'invalid-json': ['الملف ليس بصيغة JSON صحيحة.', 'The file is not valid JSON.'],
    'not-eyb-backup': ['هذا الملف ليس نسخة احتياطية لوحدة «وسّع عملك (EYB)».', 'This file is not an Expand Your Business (EYB) backup.'],
    'unsupported-version': ['إصدار النسخة الاحتياطية غير مدعوم.', 'This backup version is not supported.'],
    'invalid-structure': ['بنية الملف غير صالحة أو تحتوي قيماً غير مسموحة.', 'The file structure is invalid or contains values that are not allowed.'],
    'too-large': ['الملف كبير جداً (الحد 2 ميغابايت).', 'The file is too large (limit 2 MB).']
  };
  const dmsg = { text: '', ok: true };
  const sayData = (text, ok) => { dmsg.text = text; dmsg.ok = ok; const m = root && root.querySelector('#eyDataMsg'); if (m) { m.textContent = text; m.className = 'ey-msg ' + (ok ? 'ok' : 'bad'); } };
  function dataPanel() {
    return `<section class="ey-panel ey-data" aria-labelledby="eyDataH"><h3 id="eyDataH">${X('بياناتي (نسخ احتياطي واستعادة ومسح)', 'My data (backup, restore and erase)')}</h3>
      <p class="ey-small">${X('تُحفظ إجاباتك على هذا الجهاز فقط ولا تُرسل إلى أي جهة. يمكنك حفظ نسخة احتياطية بصيغة JSON، أو استعادتها لاحقاً (مثلاً على جهاز آخر)، أو مسح بيانات هذه الوحدة. لا تتأثر الوحدات الأخرى.', 'Your answers are saved on this device only and are never sent anywhere. You can save a JSON backup, restore it later (for example on another device), or erase this module’s data. Other modules are not affected.')}</p>
      <div class="ey-actions"><button type="button" class="ey-btn" data-act="eyx-export">${X('تصدير نسخة احتياطية', 'Export backup')}</button>
        <button type="button" class="ey-btn" data-act="eyx-import">${X('استعادة من نسخة احتياطية', 'Restore from backup')}</button>
        <button type="button" class="ey-btn ey-danger" data-act="eyx-erase">${X('مسح بيانات هذه الوحدة', 'Erase this module’s data')}</button></div>
      <p id="eyDataMsg" class="ey-msg ${dmsg.ok ? 'ok' : 'bad'}" role="status" aria-live="polite">${esc(dmsg.text)}</p></section>`;
  }
  function doExport() {
    if (!store.hasData()) return sayData(X('لا توجد بيانات مُدخلة بعد، فلا شيء لحفظه.', 'You have not entered any data yet, so there is nothing to back up.'), false);
    const blob = new Blob([store.exportJson()], { type: 'application/json' }); const l = document.createElement('a');
    l.href = URL.createObjectURL(blob); l.download = 'siyb-eyb-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 1000);
    sayData(X('تم تصدير النسخة الاحتياطية.', 'Backup exported.'), true);
  }
  function doErase() {
    if (!window.confirm(X('سيُمسح كل ما أدخلته في وحدة «وسّع عملك (EYB)» على هذا الجهاز (إجاباتك وتمارينك) ولا يمكن التراجع. لن تتأثر الوحدات الأخرى. هل تريد المتابعة؟', 'Everything you entered in the Expand Your Business (EYB) module on this device (your answers and exercises) will be erased and this cannot be undone. Other modules are not affected. Do you want to continue?'))) return;
    const word = X('مسح', 'ERASE');
    const typed = window.prompt(X('للتأكيد النهائي اكتب الكلمة: ', 'For final confirmation type the word: ') + word, '');
    if (typed === null || typed.trim().toLowerCase() !== word.toLowerCase()) return sayData(X('لم يتم المسح: لم تُكتب كلمة التأكيد.', 'Nothing erased: the confirmation word was not typed.'), false);
    store.reset(); ui.openAct = null; dmsg.text = X('تم مسح بيانات هذه الوحدة.', 'This module’s data was erased.'); dmsg.ok = true; currentId = 'home'; open('home');
  }
  /* The file picker is created only when "Restore" is pressed, so no page contains an extra input. */
  function pickBackup() {
    const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'application/json,.json'; fi.hidden = true; fi.setAttribute('aria-label', X('اختر ملف النسخة الاحتياطية', 'Choose the backup file'));
    fi.addEventListener('change', () => { const f = fi.files && fi.files[0]; fi.remove(); if (f) doImport(f); });
    document.body.appendChild(fi); fi.click();
  }
  function doImport(file) {
    const r = new FileReader();
    r.onload = () => {
      const res = store.parseBackup(String(r.result));
      if (!res.ok) { const e = FILE_ERR[res.error]; return sayData(e ? X(e[0], e[1]) : X('تعذر الاستيراد.', 'Import failed.'), false); }
      if (store.hasData()) {
        const when = res.exportedAt ? new Date(res.exportedAt).toLocaleString(lang() === 'en' ? 'en-GB' : 'ar-IQ') : X('غير معروف', 'unknown');
        if (!window.confirm(X('تحذير: سيحل محتوى النسخة الاحتياطية (بتاريخ ' + when + ') محل بياناتك الحالية في هذه الوحدة. تُحفظ نسخة أمان من بياناتك الحالية على الجهاز قبل الاستبدال. هل تريد المتابعة؟', 'Warning: the backup (dated ' + when + ') will replace your current data in this module. A safety copy of your current data is kept on this device before replacing. Do you want to continue?'))) return;
      }
      if (store.applyBackup(res)) { ui.openAct = null; dmsg.text = X('تم استيراد النسخة الاحتياطية.', 'Backup imported.'); dmsg.ok = true; currentId = 'home'; open('home'); } else sayData(X('تعذر الاستيراد.', 'Import failed.'), false);
    };
    r.onerror = () => sayData(X('تعذرت قراءة الملف.', 'The file could not be read.'), false);
    r.readAsText(file);
  }

  /* ---------- Phase 2 widgets: financial ratios, strengths/weaknesses checklist, attractiveness matrix ---------- */
  const RATIO_IN = [['ebit', B2('الربح التشغيلي قبل الفوائد والضريبة', 'Operating profit before interest and tax')], ['assets', B2('إجمالي الأصول', 'Total assets')], ['np', B2('صافي الربح', 'Net profit')], ['sales', B2('إجمالي المبيعات', 'Gross sales')], ['pat', B2('الربح بعد الضريبة', 'Profit after taxes')], ['equity', B2('متوسط حقوق الملكية', 'Average total equity')], ['debt', B2('إجمالي الديون', 'Total debt')], ['ca', B2('الأصول المتداولة', 'Current assets')], ['cl', B2('الالتزامات المتداولة', 'Current liabilities')]];
  function B2(ar, en) { return { ar, en }; }
  function wRatios(w) {
    const ins = RATIO_IN.map((r) => `<tr><th scope="row"><label for="eyf-${w.base}-${r[0]}">${esc(T(r[1]))}</label></th><td><input type="text" inputmode="decimal" class="ey-input" translate="no" data-user-text data-ey-num data-ey-path="${w.base}.${r[0]}" id="eyf-${w.base}-${r[0]}" value="${esc(val(w.base + '.' + r[0]))}"></td></tr>`).join('');
    const out = [['roa', B2('العائد على الأصول %', 'Return on assets %')], ['npm', B2('هامش صافي الربح %', 'Net profit margin %')], ['roe', B2('العائد على حقوق الملكية %', 'Return on equity %')], ['da', B2('نسبة الدين إلى الأصول', 'Debt to asset ratio')], ['cr', B2('نسبة التداول', 'Current ratio')]]
      .map((r) => `<tr><th scope="row">${esc(T(r[1]))}</th><td><output data-ey-ratio="${r[0]}" data-base="${w.base}"></output></td><td><span data-ey-ratio-note="${r[0]}"></span></td></tr>`).join('');
    return `<div class="ey-scroll"><table class="ey-tbl ey-tbl-kv"><caption>${X('مدخلاتك (من قائمة الدخل والميزانية)', 'Your figures (from the income statement and balance sheet)')}</caption><tbody>${ins}</tbody></table></div>
      <div class="ey-scroll"><table class="ey-tbl ey-tbl-kv" aria-live="polite"><caption>${X('النتائج (تُحسب تلقائياً ولا تُحفظ)', 'Results (calculated automatically, not saved)')}</caption><tbody>${out}</tbody></table></div>`;
  }
  function calcRatios() {
    root.querySelectorAll('[data-ey-ratio]').forEach((o) => {
      const g = (k) => num(store.get(o.dataset.base + '.' + k, ''));
      const div = (a, b) => (b ? a / b : null); const k = o.dataset.eyRatio; let v = null; let note = '';
      if (k === 'roa') { v = div(g('ebit') * 100, g('assets')); note = v === null ? '' : X('قارنها بتكلفة رأس المال في السوق المحلي: إن كانت أقل فركّز على الكفاءة التشغيلية لا على النمو.', 'Compare with the cost of capital in the local market: if lower, focus on operating efficiency, not growth.'); }
      if (k === 'npm') { v = div(g('np') * 100, g('sales')); note = v === null ? '' : X('فوق 10% عادي، لكنه يختلف كثيراً بين القطاعات.', 'Above 10% is normal but it varies a lot between industries.'); }
      if (k === 'roe') { v = div(g('pat') * 100, g('equity')); note = v === null ? '' : X('يجب أن يفوق كثيراً الفائدة الخالية من المخاطر، وكلما زادت المخاطرة ارتفع العائد المطلوب.', 'Should be well above the risk-free interest rate; the riskier the business, the higher it should be.'); }
      if (k === 'da') { v = div(g('debt'), g('assets')); note = v === null ? '' : (v > 0.5 ? X('أكبر من 0.5: المشروع مثقل بالديون وقدرته على الاقتراض محدودة.', 'Above 0.5: heavily indebted, limited room to raise more funds.') : X('منخفض نسبياً: يوجد مجال للاقتراض لتمويل جزء من الاستثمار.', 'Relatively low: some room to borrow to finance part of the investment.')); }
      if (k === 'cr') { v = div(g('ca'), g('cl')); note = v === null ? '' : (v < 1 ? X('أقل من 1: خطر سيولة (إفلاس تقني).', 'Below 1: liquidity risk (technically bankrupt).') : (v > 2 ? X('فوق 2: استخدام غير كفء للأصول.', 'Above 2: assets used inefficiently.') : X('نحو 1.5 يُعدّ صحياً.', 'Around 1.5 is considered healthy.'))); }
      o.textContent = v === null || !Number.isFinite(v) ? '' : fmt(v);
      const n = root.querySelector(`[data-ey-ratio-note="${k}"]`); if (n) n.textContent = o.textContent ? note : '';
    });
  }
  function wAppr(w) {
    const f = (k, lab) => `<tr><th scope="row"><label for="eyf-${w.base}-${k}">${esc(T(lab))}</label></th><td><input type="text" inputmode="decimal" class="ey-input" translate="no" data-user-text data-ey-num data-ey-path="${w.base}.${k}" id="eyf-${w.base}-${k}" value="${esc(val(w.base + '.' + k))}"></td></tr>`;
    const yrs = [1, 2, 3, 4, 5].map((i) => f('cf' + i, B2('صافي التدفق النقدي السنوي، السنة ' + i, 'Net annual cash flow, year ' + i))).join('');
    return `<div class="ey-scroll"><table class="ey-tbl ey-tbl-kv"><caption>${esc(T(w.cap))}</caption><tbody>${f('inv', B2('الاستثمار الأولي', 'Original investment'))}${f('rate', B2('كلفة رأس المال % (سنوياً)', 'Cost of capital % per year'))}${yrs}</tbody></table></div>
      <div class="ey-scroll"><table class="ey-tbl ey-tbl-kv" aria-live="polite"><caption>${X('النتائج (تُحسب تلقائياً ولا تُحفظ)', 'Results (calculated automatically, not saved)')}</caption><tbody><tr><th scope="row">${X('فترة الاسترداد (سنوات)', 'Payback period (years)')}</th><td><output data-ey-appr="pb" data-base="${w.base}"></output></td></tr><tr><th scope="row">${X('صافي القيمة الحالية NPV', 'Net present value (NPV)')}</th><td><output data-ey-appr="npv" data-base="${w.base}"></output></td></tr><tr><th scope="row">${X('القراءة', 'Reading')}</th><td><span data-ey-appr="note" data-base="${w.base}"></span></td></tr></tbody></table></div>`;
  }
  function calcAppr() {
    const seen = new Set();
    root.querySelectorAll('[data-ey-appr="pb"]').forEach((o) => {
      const b = o.dataset.base; if (seen.has(b)) return; seen.add(b);
      const g = (k) => num(store.get(b + '.' + k, '')); const inv = g('inv'); const r = g('rate') / 100;
      const cf = [1, 2, 3, 4, 5].map((i) => g('cf' + i));
      const q = (k) => root.querySelector(`[data-ey-appr="${k}"][data-base="${b}"]`);
      const any = inv || cf.some((x) => x);
      let pb = ''; let npv = ''; let note = '';
      if (any && inv > 0) {
        let cum = 0; let hit = false;
        for (let i = 0; i < 5; i++) { if (cum + cf[i] >= inv && cf[i] > 0) { pb = fmt(i + (inv - cum) / cf[i]); hit = true; break; } cum += cf[i]; }
        if (!hit) pb = X('لا يُسترد خلال 5 سنوات', 'Not recovered within 5 years');
        const v = cf.reduce((s, c, i) => s + c / Math.pow(1 + r, i + 1), 0) - inv; npv = fmt(v);
        note = v > 0 ? X('NPV موجب: الاستثمار يغطي كلفة رأس المال، ويُنفَّذ إن كانت التقديرات واقعية.', 'Positive NPV: covers the cost of capital; implement if the estimates are realistic.') : (v < 0 ? X('NPV سالب: لا تنفّذ الاستثمار بهذه الأرقام.', 'Negative NPV: do not implement the investment on these figures.') : X('NPV صفر: يغطي الكلفة بالكاد، فراجع الافتراضات بحذر.', 'Zero NPV: barely covers the cost; check your assumptions carefully.'));
      }
      o.textContent = pb; q('npv').textContent = npv; q('note').textContent = note;
    });
  }
  function wSw(w) {
    const rows = w.groups.map((g) => `<tr class="ey-grouprow"><th scope="colgroup" colspan="4">${esc(T(g.h))}</th></tr>` + g.items.map((it, i) => { const path = `${w.base}.${g.k}${i}`; return `<tr><th scope="row">${esc(T(it))}</th>${[['up', X('أعلى من المتوسط', 'Above average')], ['avg', X('متوسط', 'Average')], ['down', X('أقل من المتوسط', 'Below average')]].map((o) => `<td>${radio(path, o[0], o[1], 'eyr-' + path)}</td>`).join('')}</tr>`; }).join('')).join('');
    return `<div class="ey-scroll"><table class="ey-tbl ey-grid"><caption>${esc(T(w.cap))}</caption><thead><tr><th scope="col">${X('المجال', 'Area')}</th><th scope="col">+</th><th scope="col">0</th><th scope="col">−</th></tr></thead><tbody>${rows}</tbody></table></div><p class="ey-small">${X('+ أعلى من متوسط منافسيك (كفاءة جوهرية محتملة)، 0 متوسط، − أقل من المتوسط.', '+ above the average of your competitors (possible core competency), 0 average, − below average.')}</p>`;
  }
  const LV = [['hi', B2('عالية', 'High')], ['mid', B2('متوسطة', 'Medium')], ['lo', B2('منخفضة', 'Low')]];
  function wPos(w) {
    let body = '';
    for (let r = 0; r < w.rows; r++) {
      const a = `${w.base}.r${r}.att`; const c = `${w.base}.r${r}.cmp`;
      body += `<tr><td>${cellInput(`${w.base}.r${r}.name`, 'line', T(w.nameLabel) + ' ' + (r + 1))}</td><td>${LV.map((o) => radio(a, o[0], o[1], 'eyr-' + a)).join('')}</td><td>${LV.map((o) => radio(c, o[0], o[1], 'eyr-' + c)).join('')}</td><td><output data-ey-pos="${w.base}.r${r}"></output></td></tr>`;
    }
    return `<div class="ey-scroll"><table class="ey-tbl ey-grid"><caption>${esc(T(w.cap))}</caption><thead><tr><th scope="col">${esc(T(w.nameLabel))}</th><th scope="col">${X('جاذبية القطاع', 'Industry attractiveness')}</th><th scope="col">${X('قدرة مشروعي على المنافسة', 'My ability to compete')}</th><th scope="col">${X('الموقع / التوجّه', 'Position / direction')}</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }
  function calcPos() {
    const M = { 'hi|hi': 'g', 'hi|mid': 'g', 'mid|hi': 'g', 'mid|mid': 's', 'hi|lo': 's', 'lo|hi': 's', 'mid|lo': 'h', 'lo|mid': 'h', 'lo|lo': 'h' };
    root.querySelectorAll('[data-ey-pos]').forEach((o) => {
      const b = o.dataset.eyPos; const k = M[store.get(b + '.att', '') + '|' + store.get(b + '.cmp', '')];
      o.textContent = k === 'g' ? X('استثمر ونمّ', 'Invest / grow') : k === 's' ? X('استثمار انتقائي', 'Selective investment') : k === 'h' ? X('حصاد / تخارج', 'Harvest / divest') : '';
    });
  }


  function wMat(w) {
    const head = `<th scope="col"></th>` + w.cols.map((c) => `<th scope="col">${esc(T(c))}</th>`).join('');
    const body = w.rows.map((r, i) => `<tr><th scope="row">${esc(T(r))}</th>${w.cols.map((c, j) => `<td>${cellInput(`${w.base}.r${i}.c${j}`, 'area', T(r) + ' / ' + T(c))}</td>`).join('')}</tr>`).join('');
    return `<div class="ey-scroll"><table class="ey-tbl ey-grid ey-mat"><caption>${esc(T(w.cap))}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function renderParts(a) {
    return a.parts.map((w) => {
      if (w.w === 'p') return `<p>${esc(T(w.x))}</p>`;
      if (w.w === 'appnote') return `<p class="ey-appnote">${appTag()} ${esc(T(w.x))}</p>`;
      if (w.w === 'ul') return `<ul class="ey-list">${li(w.items)}</ul>`;
      if (w.w === 'area') return `<div class="ey-formrow"><label class="ey-fieldlabel" for="eyf-${w.path.replace(/\./g, '-')}">${esc(T(w.label))}</label>${area(w.path, w.label, w.rows)}</div>`;
      if (w.w === 'line') return `<div class="ey-formrow"><label class="ey-fieldlabel" for="eyf-${w.path.replace(/\./g, '-')}">${esc(T(w.label))}</label><input type="text" class="ey-input" translate="no" data-user-text data-ey-path="${w.path}" id="eyf-${w.path.replace(/\./g, '-')}" value="${esc(val(w.path))}"></div>`;
      if (w.w === 'radio') return `<fieldset class="ey-formrow"><legend class="ey-fieldlabel">${esc(T(w.label))}</legend><div class="ey-radios">${w.opts.filter((o) => !o[2] || o[2] === lang()).map((o) => radio(w.path, o[0], o[1], 'eyr-' + w.path)).join('')}</div></fieldset>`;
      if (w.w === 'h') return `<h4 class="ey-h3">${esc(T(w.x))}</h4>`;
      if (w.w === 'ans') return `<details class="ey-ans"><summary>${X('إظهار المثال', 'Show the example')}</summary><p>${esc(T(w.x))}</p></details>`;
      if (w.w === 'grid') return wGrid(w);
      if (w.w === 'ratios') return wRatios(w);
      if (w.w === 'appr') return wAppr(w);
      if (w.w === 'sw') return wSw(w);
      if (w.w === 'pos') return wPos(w);
      if (w.w === 'mat') return wMat(w);
      return '';
    }).join('');
  }
  function calc() {
    if (!root) return;
    calcRatios(); calcPos(); calcAppr();
    root.querySelectorAll('table.ey-grid').forEach((t) => {
      t.querySelectorAll('[data-ey-gsum]').forEach((o) => { const i = o.dataset.eyGsum; let sum = 0; t.querySelectorAll(`tbody tr:not(.ey-sumrow) td:nth-child(${Number(i) + 1}) [data-ey-num]`).forEach((f) => { sum += num(f.value); }); o.textContent = sum ? fmt(sum) : ''; });
    });
  }
  function renderActivity(n) {
    const a = ACTS()[n]; if (!a) return '';
    return `<details class="ey-act" id="eyAct${n}" data-n="${n}"${ui.openAct === n ? ' open' : ''}><summary><span class="ey-act-tag">${esc(T(a.label))}</span></summary>
      <div class="ey-act-body">${renderParts(a)}<p class="ey-small">${X('تُحفظ إجاباتك على هذا الجهاز فقط.', 'Your entries are saved on this device only.')}</p></div></details>`;
  }


  /* ---------- pages ---------- */
  function renderHome() {
    const cards = D.SECTIONS.map((s) => `<button type="button" class="ey-card" data-act="eyx-go" data-id="${s.id}" aria-label="${esc(secName(s))}">
      <span class="ey-card-top"><span class="ey-card-no">${s.no || s.icon}</span><span class="ey-card-icon" aria-hidden="true">${s.icon}</span></span>
      <span class="ey-card-title">${esc(T(s.title))}</span>
      <span class="ey-card-desc">${esc(s.topics.map(T).slice(0, 3).join(X('، ', ', ')))}…</span>${pill(s)}</button>`).join('');
    return `<h2>${X('وسّع عملك (EYB)', 'Expand Your Business (EYB)')}</h2>
      <p class="ey-lead">${X('تقودك هذه الوحدة خطوة بخطوة إلى استراتيجية نمو لمشروعك القائم عبر أربعة أسئلة: لماذا أنا في العمل؟ ما إمكانات نمو مشروعي؟ كيف أنمّي مشروعي؟ كيف أجعل استراتيجية النمو قابلة للتنفيذ؟', 'This module takes you step by step to a growth strategy for your existing business through four questions: Why am I in business? What is the growth potential of my business? How can I grow my business? How can I make my growth strategy actionable?')}</p>
      ${storageNote()}${prelim()}${edu()}${privacy()}
      <div class="ey-grid">${cards}</div>${dataPanel()}
      <section class="ey-panel" aria-labelledby="eyFoundH"><h3 id="eyFoundH">${X('المحتوى المتاح', 'Available content')}</h3>
        <p class="ey-small">${X('المرحلة 1: عن برنامج EYB والفصل 1 (الرؤية والأهداف ومقاييس الأداء) مع التمارين. النسخ الاحتياطي والاستعادة والمسح في لوحة «بياناتي». بقية الفصول تصل في المراحل التالية.', 'Phase 1: About the EYB programme and Chapter 1 (vision, objectives, performance measures) with the exercises. Backup, restore and erase are in the “My data” panel. The other chapters arrive in later phases.')}
        <button type="button" class="ey-linkbtn" data-welcome-tool="help">${X('المصدر وحقوق النشر: انظر المساعدة', 'Source and copyright: see Help')}</button></p></section>`;
  }

  const pager = (p, n, ar) => `<div class="ey-pager">${p ? `<button type="button" class="ey-btn" data-act="eyx-go" data-id="${p.id}">${ar ? '→ ' : '← '}${esc(T(p.title))}</button>` : '<span></span>'}${n ? `<button type="button" class="ey-btn primary" data-act="eyx-go" data-id="${n.id}">${esc(T(n.title))} ${ar ? '←' : '→'}</button>` : '<span></span>'}</div>`;

  /* ---- Phase 7: compiled growth strategy summary (read-only, built from what the learner entered) ---- */
  const findW = (n, key, v) => { const a = ACTS()[n]; return a ? a.parts.find((w) => w[key] === v) : null; };
  const stat = (v) => `<span class="ey-bpv" translate="no" data-user-text>${esc(v)}</span>`;
  const sumArea = (n, path) => { const v = val(path); const w = findW(n, 'path', path); return v ? `<h4 class="ey-bph4">${esc(T(w.label))}</h4><p class="ey-bptxt">${stat(v)}</p>` : ''; };
  const sumGrid = (n, base) => {
    const w = findW(n, 'base', base); if (!w) return '';
    const cnt = Math.min(w.max, Math.max(w.rows, Number(store.get(base + '.n', 0)) || 0)); const rows = [];
    for (let r = 0; r < cnt; r++) { const cells = w.cols.map((c, i) => val(`${base}.r${r}.c${i}`)); if (cells.some((x) => x.trim())) rows.push(cells); }
    if (!rows.length) return '';
    return `<div class="ey-scroll"><table class="ey-tbl ey-bptbl"><caption>${esc(T(w.cap))}</caption><thead><tr>${w.cols.map((c) => `<th scope="col">${esc(T(c.h))}</th>`).join('')}</tr></thead><tbody>${rows.map((cs) => `<tr>${cs.map((x) => `<td>${stat(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  const sumRadio = (n, path) => { const w = findW(n, 'path', path); const v = val(path); if (!w || !v) return ''; const o = (w.opts || []).find((x) => x[0] === v); return o ? `<h4 class="ey-bph4">${esc(T(w.label))}</h4><p class="ey-bptxt"><strong>${esc(T(o[1]))}</strong></p>` : ''; };
  function renderSummaryDoc() {
    const sec = (no, title, body) => (body ? `<section class="ey-bpsec"><h3 class="ey-bph"><bdi>${no}.</bdi> ${esc(T(title))}</h3>${body}</section>` : '');
    const obj = sumGrid(31, 'activities.e31.obj') || sumGrid(33, 'activities.e33.m') || sumGrid(3, 'activities.e3.meas');
    const init = [1, 2, 3].map((i) => sumGrid(23, 'activities.e23.s' + i)).join('') || (sumGrid(18, 'activities.e18.mkt') + sumGrid(19, 'activities.e19.ops') + sumGrid(20, 'activities.e20.hrm'));
    const parts = [
      sec(1, D.B('رؤية المشروع', 'Business vision'), ['vision', 'purpose', 'values', 'goal'].map((k) => sumArea(1, 'activities.e1.' + k)).join('')),
      sec(2, D.B('الأهداف الاستراتيجية والمقاييس والمستهدفات', 'Strategic objectives, measures and targets'), obj),
      sec(3, D.B('استراتيجية النمو المختارة', 'Selected growth strategy'), sumGrid(17, 'activities.e17.short') + sumArea(30, 'activities.e30.choice')),
      sec(4, D.B('المبادرات وخطة العمل', 'Initiatives and action plan'), init),
      sec(5, D.B('خريطة الاستراتيجية ونظام المتابعة', 'Strategy map and control system'), sumGrid(32, 'activities.e32.map') + sumGrid(34, 'activities.e34.seq') + sumRadio(35, 'activities.e35.system') + sumGrid(35, 'activities.e35.thr') + sumGrid(36, 'activities.e36.card') + sumArea(37, 'activities.e37.when') + sumGrid(37, 'activities.e37.fb'))
    ].join('');
    const empty = parts.trim() ? '' : `<p class="ey-bptxt">${X('لم تُدخل بيانات بعد في التمارين. أكمل التمارين ثم عد إلى هذه الصفحة.', 'You have not entered anything in the exercises yet. Complete the exercises, then come back to this page.')}</p>`;
    return `<div class="ey-bpf">
      <div class="ey-actions ey-noprint"><button type="button" class="ey-btn primary" data-act="eyx-print">🖨 ${X('طباعة / حفظ بصيغة PDF', 'Print / Save as PDF')}</button></div>
      <p class="ey-small ey-noprint">${X('تجمع هذه الصفحة ما أدخلته في تمارين الفصول 1 إلى 6 في ملخص واحد للقراءة والطباعة؛ للتعديل ارجع إلى التمارين نفسها. للحفظ بصيغة PDF اختر «حفظ بصيغة PDF» في نافذة الطباعة. تبقى بياناتك على هذا الجهاز.', 'This page gathers what you entered in the exercises of Chapters 1 to 6 into one summary for reading and printing; to change anything go back to the exercises themselves. To save as PDF choose "Save as PDF" in the print dialog. Your data stays on this device.')}</p>
      <header class="ey-bpcover"><h2>${X('ملخص استراتيجية النمو', 'Growth strategy summary')}</h2>
      <p class="ey-small">${X('أُعدّ بواسطة أدوات ورش SIYB الرقمية — وسّع عملك (EYB). المنهجية: منظمة العمل الدولية (ترجمة عربية أولية غير رسمية).', 'Prepared with the SIYB Digital Workshop Tools — Expand Your Business (EYB). Methodology: International Labour Organization (unofficial preliminary Arabic).')}</p></header>${parts}${empty}</div>`;
  }
  function renderSection(id) {
    const s = byId(id); const ar = lang() === 'ar';
    const i = NAV.findIndex((x) => x.id === id); const p = NAV[i - 1], n = NAV[i + 1];
    if (id === 'sum') return `<div class="ey-actions ey-noprint"><button type="button" class="ey-btn" data-act="eyx-go" data-id="home">${ar ? '→' : '←'} ${X('العودة إلى اللوحة', 'Back to overview')}</button></div><section class="ey-panel"><div class="ey-panel-head"><h2>${esc(secName(s))}</h2>${pill(s)}</div>${renderSummaryDoc()}</section>${pager(p, n, ar)}`;
    const c = s.ready ? CONTENT()[id] : null;
    const body = c ? `<div class="ey-content">${c.blocks.map(renderBlock).join('')}</div>`
      : `<p class="ey-cov"><strong>${X('محتويات الدليل (حسب الفهرس): ', 'Manual contents (per its table of contents): ')}</strong></p><ul class="ey-topics">${s.topics.map((t) => `<li>${esc(T(t))}</li>`).join('')}</ul><div class="ey-placeholder">${X('المحتوى التعليمي والأنشطة لم تُضَف بعد؛ تُنفَّذ في المرحلة ' + s.phase + ' بعد مراجعتك.', 'The learning content and activities have not been added yet; they arrive in phase ' + s.phase + ' after your review.')}</div>`;
    return `<div class="ey-actions"><button type="button" class="ey-btn" data-act="eyx-go" data-id="home">${ar ? '→' : '←'} ${X('العودة إلى اللوحة', 'Back to overview')}</button></div>
      <section class="ey-panel"><div class="ey-panel-head">${s.no ? `<span class="ey-card-no">${s.no}</span>` : ''}<h2>${esc(secName(s))}</h2>${pill(s)}</div>${body}</section>${pager(p, n, ar)}`;
  }
  function render(keepScroll) {
    if (!root) return;
    const s = byId(currentId); const y = window.scrollY;
    root.innerHTML = s.id === 'home' ? renderHome() : renderSection(s.id);
    calc(); setHeading();
    if (window.SIYBRefreshLocaleDigits) window.SIYBRefreshLocaleDigits(root);
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  function open(id) {
    currentId = byId(id).id;
    if (store.hasData()) store.set('lastSection', currentId);   // never creates a record on its own
    ui.openAct = null;
    document.querySelectorAll('[data-nav-item^="eyb-"]').forEach((b) => {
      const a = b.dataset.navItem === 'eyb-' + currentId;
      b.classList.toggle('active', a);
      if (a) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    render(false);
  }
  const touch = () => { store.set('lastSection', currentId); };
  function mount(host) {
    host.innerHTML = '<div class="ey-root" id="eybRoot"></div>';
    root = host.querySelector('#eybRoot');
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b || !root.contains(b)) return;
      if (b.dataset.act === 'eyx-go') open(b.dataset.id);
      else if (b.dataset.act === 'eyx-print') window.print();
      else if (b.dataset.act === 'eyx-export') doExport();
      else if (b.dataset.act === 'eyx-import') pickBackup();
      else if (b.dataset.act === 'eyx-erase') doErase();
      else if (b.dataset.act === 'eyx-addrow') { store.set(b.dataset.base + '.n', Number(b.dataset.n) + 1); touch(); render(true); }
    });
    root.addEventListener('input', (e) => {
      const f = e.target.closest && e.target.closest('[data-ey-path]'); if (!f) return;
      store.set(f.dataset.eyPath, f.value); touch(); calc();
    });
    root.addEventListener('change', (e) => {
      const r = e.target.closest && e.target.closest('[data-ey-radio]'); if (!r || !r.checked) return;
      store.set(r.dataset.eyRadio, r.value); touch(); calc();
    });
    root.addEventListener('toggle', (e) => {
      const d = e.target; if (!d || !d.classList || !d.classList.contains('ey-act')) return;
      const n = Number(d.dataset.n);
      if (d.open) { ui.openAct = n; root.querySelectorAll('details.ey-act').forEach((o) => { if (o !== d && o.open) o.open = false; }); } else if (ui.openAct === n) ui.openAct = null;
    }, true);
    if (!currentId) { const last = store.get('lastSection', 'home'); currentId = NAV.some((s) => s.id === last) ? last : 'home'; }
    buildNav();
    open(currentId);
  }
  window.SIYBEyb = { mount, open, current: () => currentId, refresh: () => { buildNav(); render(true); }, sections: NAV.map((s) => s.id) };
  window.addEventListener('siyb:languagechange', () => {
    if (!root) return;
    if (document.body.classList.contains('mode-eyb')) window.SIYBEyb.refresh(); else buildNav();
  });
})();
