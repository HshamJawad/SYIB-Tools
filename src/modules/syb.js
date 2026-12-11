/* SYB (mode "syb") – Start Your Business: shell, overview, section rendering and Activities 1–4 (Phases 1–4).
   Introduction and Parts I–IX are implemented; later parts are listed with their contents and arrive in later phases.
   Source / licence / translation notices live in Help (one link only). Scoped under .sy-root; all actions use the "syx-" prefix.
   Shares nothing with other modules (own store key siyb.syb.v1). */
(() => {
  'use strict';
  const D = window.SIYB_SYB_DATA;
  const B = D.B;
  const store = window.SIYBSybStore;
  const $ = (id) => document.getElementById(id);
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (o && typeof o === 'object' ? (o[lang()] ?? '') : (o ?? ''));
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NAV = [{ id: 'home', icon: '▥', no: '', title: D.B('لوحة ابدأ مشروعك', 'Start Your Business overview') }].concat(D.SECTIONS);
  const byId = (id) => NAV.find((s) => s.id === id) || NAV[0];
  let root = null; let currentId = null;
  const CONTENT = () => window.SIYB_SYB_CONTENT || {};
  const ACTS = () => (window.SIYB_SYB_ACTIVITIES || { A: {} }).A;
  const ui = { openAct: null };
  const secName = (s) => (s.no ? X('القسم ', 'Part ') + s.no + ': ' : '') + T(s.title);
  const later = (s) => X('المحتوى في المرحلة ' + s.phase + ' من التطوير', 'Content arrives in development phase ' + s.phase);
  const appTag = () => `<span class="sy-apptag">${X('إرشاد التطبيق', 'Application guidance')}</span>`;
  const notice = (txt, cls) => `<div class="sy-notice${cls ? ' ' + cls : ''}" role="note">${appTag()} ${txt}</div>`;
  const prelim = () => notice(X('يتبع ترتيب الأقسام في هذه الوحدة <strong>الدليل الإنجليزي (2015)</strong> وترقيمه (13 قسماً). والنص العربي مأخوذ من <strong>الإصدار العربي الرسمي</strong> (مكتب منظمة العمل الدولية الإقليمي للدول العربية، 2020) حيث يطابق المحتوى، وما لا مقابل له فيه فهو <strong>ترجمة أولية</strong> عن الإنجليزية. انظر «المساعدة» للمصدر والترخيص.', 'This module follows the <strong>English manual (2015)</strong> and its numbering (13 parts). The Arabic text is taken from the <strong>official Arabic edition</strong> (ILO Regional Office for Arab States, 2020) where the content corresponds; anything with no match there is a <strong>preliminary translation</strong> from the English. See Help for the source and licence.'));
  const edu = () => notice(X('هذه الوحدة أداة تعليمية لتخطيط المشروع، ولا تقدّم استشارة مالية أو قانونية.', 'This module is a learning tool for business planning; it does not give financial or legal advice.'));
  const privacy = () => notice(X('تُحفظ إجاباتك على هذا الجهاز فقط ولا تُرسل إلى أي جهة. لا تكتب بيانات شخصية حساسة في الحقول.', 'Your entries are saved on this device only and are never sent anywhere. Do not type sensitive personal data in the fields.'));
  const storageNote = () => (store.status().available ? '' : `<div class="sy-notice warn" role="alert">${X('تعذّر الحفظ الدائم على هذا الجهاز؛ تُحفظ بياناتك في الذاكرة المؤقتة لهذه الجلسة فقط.', 'Permanent saving is unavailable on this device; your entries are kept in memory for this session only.')}</div>`);

  function buildNav() {
    const nav = document.querySelector('[data-nav-group="syb"]'); if (!nav) return;
    const act = document.body.classList.contains('mode-syb');
    nav.innerHTML = NAV.map((s) => {
      const on = act && s.id === currentId;
      return `<button type="button" class="global-nav-item${on ? ' active' : ''}" data-nav-item="syb-${s.id}" data-section="${s.id}"${on ? ' aria-current="page"' : ''}><span class="global-nav-icon">${s.icon}</span><span class="global-nav-label">${s.no ? `<bdi>${s.no}</bdi> · ` : ''}${esc(T(s.title))}</span></button>`;
    }).join('');
  }
  function setHeading() {
    const t = $('workspaceTitle'), d = $('workspaceDescription'), n = $('workspaceBadgeNumber'), l = $('workspaceBadgeLabel');
    if (t) t.textContent = X('ابدأ مشروعك (SYB)', 'Start Your Business (SYB)');
    if (d) d.textContent = X('ثلاثة عشر قسماً تقودك من تقييم جاهزيتك إلى إعداد خطة المشروع والخطة التنفيذية للبدء', 'Thirteen parts that take you from assessing your readiness to a Business Plan and an Action Plan for starting');
    if (n) n.textContent = 'SYB';
    if (l) l.textContent = X('ابدأ مشروعك · خطة المشروع', 'Start Your Business · Business Plan');
  }

  const pill = (s) => (s.ready ? `<span class="sy-status ready">${X('متاح', 'Available')}</span>` : `<span class="sy-status">${esc(later(s))}</span>`);
  const li = (items) => items.map((i) => `<li>${esc(T(i))}</li>`).join('');
  const val = (path) => String(store.get(path, '') || '');
  const area = (path, label, rows) => `<textarea class="sy-input" translate="no" data-user-text rows="${rows || 3}" data-sy-path="${esc(path)}" id="syf-${esc(path.replace(/\./g, '-'))}" aria-label="${esc(T(label))}">${esc(val(path))}</textarea>`;
  const radio = (path, v, text, name) => `<label><input type="radio" name="${esc(name)}" data-sy-radio="${esc(path)}" value="${esc(v)}"${val(path) === v ? ' checked' : ''}> ${esc(T(text))}</label>`;

  /* ---------- Activities ---------- */
  function actA1(a) {
    let n = 0; const total = a.groups.reduce((s, g) => s + g.items.length, 0);
    const rows = a.groups.map((g) => `<tr class="sy-grouprow"><th scope="colgroup" colspan="3">${esc(T(g.title))}</th></tr>` + g.items.map((f) => {
      n += 1; const p = 'activities.a1.' + f.id;
      return `<tr><th scope="row"><span class="sy-factor-name"><bdi>${n}</bdi>. ${esc(T(f.name))}</span><span class="sy-factor-x">${esc(T(f.x))}</span></th>
        <td class="sy-pick"><input type="radio" name="sya1-${f.id}" data-sy-radio="${p}" value="s"${val(p) === 's' ? ' checked' : ''} aria-label="${esc(T(f.name) + ' — ' + X('مجال قوة', 'area of strength'))}"></td>
        <td class="sy-pick"><input type="radio" name="sya1-${f.id}" data-sy-radio="${p}" value="i"${val(p) === 'i' ? ' checked' : ''} aria-label="${esc(T(f.name) + ' — ' + X('مجال يحتاج إلى تحسين', 'area that needs improvement'))}"></td></tr>`;
    }).join('')).join('');
    return `<p>${esc(T(a.intro))}</p><div class="sy-scroll"><table class="sy-tbl sy-tbl-a1"><thead><tr><th scope="col">${X('العنصر', 'Factor')}</th><th scope="col">${X('مجالات القوة', 'Areas of strength')}</th><th scope="col">${X('مجالات تحتاج إلى تحسين', 'Areas that need improvement')}</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p>${X('احسب عدد مجالات القوة وعدد المجالات التي تحتاج إلى تحسين من العناصر أعلاه.', 'Count the number of areas of strength and the number of areas that need improvement.')}</p>
      <div class="sy-count" aria-live="polite"><span>${X('عدد المجالات التي تشعر فيها أنك قوي', 'Number of areas of strength')}: <output id="syCountS"></output></span><span>${X('عدد المجالات التي تحتاج إلى تحسين', 'Number of areas that need improvement')}: <output id="syCountI"></output></span><span class="sy-small">${X('من', 'of')} <bdi>${total}</bdi></span></div>
      <p class="sy-q">${X('راجع مجالات التقييم أعلاه وقرّر ما هي المجالات الأساسية لنجاح مشروعك والتي تحتاج إلى تحسين أو تنمية. دوّن هذه المجالات فيما يأتي:', 'Look at the assessment areas above and decide which ones that need improvement or growth are critical for your business success. Note them below:')}</p>
      ${area('activities.a1.critical', X('المجالات الأساسية التي تحتاج إلى تحسين وتنمية', 'Critical areas needing improvement and growth'), 4)}`;
  }
  function counts() {
    const a = ACTS()[1]; if (!a) return;
    let s = 0, i = 0;
    a.groups.forEach((g) => g.items.forEach((f) => { const v = val('activities.a1.' + f.id); if (v === 's') s++; else if (v === 'i') i++; }));
    const es = root.querySelector('#syCountS'), ei = root.querySelector('#syCountI');
    if (es) es.textContent = String(s); if (ei) ei.textContent = String(i);
  }
  function actA2(a) {
    return `<div class="sy-plan2" role="group" aria-label="${esc(X('خطة العمل', 'Action plan'))}">${a.rows.map((r) => `<div class="sy-plan2-row">
      <div><label class="sy-fieldlabel" for="syf-activities-a2-${r.id}-left">${esc(T(r.left))}</label>${area('activities.a2.' + r.id + '.left', r.left, 4)}</div>
      <div><label class="sy-fieldlabel" for="syf-activities-a2-${r.id}-right">${esc(T(r.right))}</label>${area('activities.a2.' + r.id + '.right', r.right, 4)}</div></div>`).join('')}</div>
      <p class="sy-q">${esc(T(a.ready))}</p><div class="sy-radios" role="radiogroup" aria-label="${esc(T(a.ready))}">${radio('activities.a2.ready', 'y', D.B('نعم', 'Yes'), 'sya2-ready')}${radio('activities.a2.ready', 'n', D.B('لا', 'No'), 'sya2-ready')}</div>`;
  }
  function actA3(a) {
    return `<p>${esc(T(a.intro))}</p>${a.q.map((q, i) => `<p class="sy-q"><bdi>${i + 1}</bdi>. ${esc(T(q))}</p>${area('activities.a3.q' + (i + 1), q, 3)}`).join('')}`;
  }
  function actA4(a) {
    const note = `<p class="sy-appnote">${appTag()} ${X('هذه الحقول هي نفسها القسم (1) «وصف فكرة المشروع» من كتيّب خطة المشروع، وتُحفظ معه في المراحل اللاحقة. تسميات الحقول في الإنجليزية مشتقة من الدليل (لم يُزوَّد إلا بالكتيّب العربي).', 'These fields are section 1 “Business idea” of the Business Plan booklet and will be shared with it in later phases. The English field labels are derived from the manual (only the Arabic booklet was supplied).')}</p>`;
    const form = a.form.map((f) => {
      const p = 'plan.idea.' + f.id; const lab = f.label;
      const shown = lang() === 'en' ? lab.en.replace(' (derived label)', '') : lab.ar;
      if (f.kind === 'type') return `<fieldset class="sy-formrow"><legend class="sy-fieldlabel">${esc(shown)}</legend><div class="sy-radios">${a.types.map((t) => radio(p, t[0], t[1], 'sya4-type')).join('')}</div></fieldset>`;
      if (f.kind === 'line') return `<div class="sy-formrow"><label class="sy-fieldlabel" for="syf-${p.replace(/\./g, '-')}">${esc(shown)}</label><input type="text" class="sy-input" translate="no" data-user-text data-sy-path="${p}" id="syf-${p.replace(/\./g, '-')}" value="${esc(val(p))}"></div>`;
      return `<div class="sy-formrow"><label class="sy-fieldlabel" for="syf-${p.replace(/\./g, '-')}">${esc(shown)}</label>${area(p, D.B(shown, shown), 3)}</div>`;
    }).join('');
    return `<p>${esc(T(a.intro))}</p>${note}<div class="sy-form">${form}</div>`;
  }

  /* ---------- generic activity widgets (Phase 2+) ---------- */
  const num = (v) => { const t = String(v || '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[٫,]/g, '.').replace(/[^0-9.\-]/g, ''); const n = parseFloat(t); return Number.isFinite(n) ? n : 0; };
  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const cellInput = (path, k, label) => (k === 'area'
    ? `<textarea class="sy-input" translate="no" data-user-text rows="3" data-sy-path="${esc(path)}" aria-label="${esc(label)}">${esc(val(path))}</textarea>`
    : `<input type="text" class="sy-input" translate="no" data-user-text${k === 'num' ? ' inputmode="decimal" data-sy-num' : ''} data-sy-path="${esc(path)}" value="${esc(val(path))}" aria-label="${esc(label)}">`);
  function wGrid(w) {
    const n = Math.min(w.max, Math.max(w.rows, Number(store.get(w.base + '.n', 0)) || 0));
    const head = w.cols.map((c) => `<th scope="col">${esc(T(c.h))}</th>`).join('');
    let body = '';
    for (let r = 0; r < n; r++) body += `<tr>${w.cols.map((c, i) => `<td>${cellInput(`${w.base}.r${r}.c${i}`, c.k, T(c.h) + ' ' + (r + 1))}</td>`).join('')}</tr>`;
    const sums = w.cols.some((c) => c.sum) ? `<tr class="sy-sumrow"><th scope="row" colspan="${Math.max(1, w.cols.findIndex((c) => c.sum))}">${X('المجموع', 'Total')}</th>${w.cols.map((c, i) => (c.sum ? `<td><output data-sy-gsum="${i}"></output></td>` : (i >= w.cols.findIndex((x) => x.sum) ? '<td></td>' : ''))).join('')}</tr>` : '';
    return `<div class="sy-scroll"><table class="sy-tbl sy-grid" data-base="${esc(w.base)}"><caption>${esc(T(w.cap))}</caption><thead><tr>${head}</tr></thead><tbody>${body}${sums}</tbody></table></div>
      ${n < w.max ? `<button type="button" class="sy-btn" data-act="syx-addrow" data-base="${esc(w.base)}" data-n="${n}">${X('+ إضافة صف', '+ Add a row')}</button>` : ''}`;
  }
  function wSales(w) {
    const n = Math.min(w.max, Math.max(w.rows, Number(store.get(w.base + '.n', 0)) || 0));
    const mh = Array.from({ length: w.months }, (_, m) => `<th scope="col"><input type="text" class="sy-input sy-mh" translate="no" data-user-text data-sy-path="${w.base}.m${m}" value="${esc(val(w.base + '.m' + m))}" aria-label="${esc(X('اسم الشهر ', 'Month name ') + (m + 1))}" placeholder="${X('شهر ', 'Month ')}${m + 1}"></th>`).join('');
    let body = '';
    for (let r = 0; r < n; r++) body += `<tr><th scope="row">${cellInput(`${w.base}.r${r}.name`, 'line', X('المنتج ', 'Product ') + (r + 1))}</th>${Array.from({ length: w.months }, (_, m) => `<td>${cellInput(`${w.base}.r${r}.m${m}`, 'num', X('الكمية ', 'Quantity ') + (r + 1) + '/' + (m + 1))}</td>`).join('')}<td><output data-sy-rowtot="${r}"></output></td></tr>`;
    const foot = `<tr class="sy-sumrow"><th scope="row">${X('المجموع', 'Total')}</th>${Array.from({ length: w.months }, (_, m) => `<td><output data-sy-coltot="${m}"></output></td>`).join('')}<td><output data-sy-alltot></output></td></tr>`;
    return `<div class="sy-scroll"><table class="sy-tbl sy-grid sy-sales" data-base="${esc(w.base)}" data-months="${w.months}"><caption>${esc(T(w.cap))}</caption><thead><tr><th scope="col">${X('المنتج', 'Product')}</th>${mh}<th scope="col">${X('المجموع', 'Total')}</th></tr></thead><tbody>${body}${foot}</tbody></table></div>
      ${n < w.max ? `<button type="button" class="sy-btn" data-act="syx-addrow" data-base="${esc(w.base)}" data-n="${n}">${X('+ إضافة منتج', '+ Add a product')}</button>` : ''}
      <div class="sy-formrow"><label class="sy-fieldlabel" for="syf-market-total">${X('إجمالي مبيعات السوق في الفترة نفسها (ب)', 'Total sales in the market for the same period (B)')}</label>${cellInput(w.base + '.market', 'num', X('إجمالي مبيعات السوق', 'Total market sales')).replace('<input ', '<input id="syf-market-total" ')}</div>
      <p class="sy-count" aria-live="polite"><span>${X('مجموع حجم المبيعات (أ)', 'Total sales volume (A)')}: <output data-sy-a></output></span><span>${X('الحصة السوقية (أ ÷ ب)', 'Market share (A ÷ B)')}: <output data-sy-share></output></span></p>`;
  }
  function wCheck(w) {
    let body = '';
    w.groups.forEach((g, gi) => {
      body += `<tr class="sy-grouprow"><th scope="rowgroup" colspan="${w.noinfo ? 2 : 3}">${esc(T(g.h))}</th></tr>`;
      g.items.forEach((it, ii) => {
        const b = `${w.base}.g${gi}.i${ii}`; const lab = T(it);
        body += `<tr><th scope="row">${esc(lab)}</th><td class="sy-tick"><input type="checkbox" data-sy-check="${esc(b + '.on')}"${val(b + '.on') === '1' ? ' checked' : ''} aria-label="${esc((w.tick ? T(w.tick) : X('ينطبق عليّ', 'Applies to me')) + ': ' + lab)}"></td>${w.noinfo ? '' : `<td>${cellInput(b + '.info', 'line', X('أين يمكن الحصول على معلومات إضافية؟ ', 'Where to find more information? ') + lab)}</td>`}</tr>`;
      });
    });
    const n = Math.min(w.max, Math.max(w.rows, Number(store.get(w.base + '.n', 0)) || 0));
    for (let r = 0; r < n; r++) { const b = `${w.base}.x${r}`; body += `<tr><th scope="row">${cellInput(b + '.name', 'line', X('بند إضافي ', 'Extra item ') + (r + 1))}</th><td class="sy-tick"><input type="checkbox" data-sy-check="${esc(b + '.on')}"${val(b + '.on') === '1' ? ' checked' : ''} aria-label="${esc(X('ينطبق عليّ', 'Applies to me'))}"></td><td>${cellInput(b + '.info', 'line', X('معلومات إضافية', 'More information'))}</td></tr>`; }
    return `<div class="sy-scroll"><table class="sy-tbl sy-check"><caption>${esc(T(w.cap))}</caption><thead><tr><th scope="col">${(w.heads ? esc(T(w.heads[0])) : X('المسؤولية القانونية', 'Legal responsibility'))}</th><th scope="col">${(w.heads ? esc(T(w.heads[1])) : X('تنطبق عليك (ضع علامة)', 'Applies to you (tick)'))}</th>${w.noinfo ? '' : `<th scope="col">${X('أين يمكن الحصول على معلومات إضافية؟', 'Where to find more information?')}</th>`}</tr></thead><tbody>${body}</tbody></table></div>
      ${n < w.max ? `<button type="button" class="sy-btn" data-act="syx-addrow" data-base="${esc(w.base)}" data-n="${n}">${X('+ إضافة بند', '+ Add an item')}</button>` : ''}`;
  }
  /* ---------- Part IX costing widgets (display-only results, never stored) ---------- */
  const dv = (p) => { const e = root && root.querySelector(`[data-sy-path="${p}"]`); return e ? num(e.value) : num(val(p)); };
  const nOf = (base, def, max) => Math.min(max, Math.max(def, Number(store.get(base + '.n', 0)) || 0));
  const outc = (k) => `<output data-cost="${k}"></output>`;
  const addBtn = (base, n, max, txt) => (n < max ? `<button type="button" class="sy-btn" data-act="syx-addrow" data-base="${esc(base)}" data-n="${n}">${txt}</button>` : '');
  const FIXED = [B('الإيجار', 'Rent'), B('الكهرباء والمياه بما فيها مياه الصرف', 'Electricity and water including waste water'), B('التراخيص', 'Licences'), B('التأمين', 'Insurance'), B('الأجور والرواتب', 'Labour'), B('المواد الاستهلاكية بما فيها إعادة التدوير والتخلص', 'Consumables including recycling and disposal'), B('الاندثار (انظر نموذج الاندثار)', 'Depreciation (see Depreciation Form)'), B('النقل', 'Transport'), B('الإصلاحات والصيانة', 'Repairs'), B('تكاليف التسويق (الترويج)', 'Marketing (promotion) costs')];
  function wCostFixed() {
    let body = FIXED.map((f, i) => (i === 6 ? `<tr><th scope="row">${esc(T(f))}</th><td>${outc('depm')}</td></tr>` : `<tr><th scope="row">${esc(T(f))}</th><td>${cellInput(`plan.cost.fixed.k${i}`, 'num', T(f))}</td></tr>`)).join('');
    for (let x = 0; x < 2; x++) body += `<tr><th scope="row">${cellInput(`plan.cost.fixed.x${x}.name`, 'line', X('بند آخر ', 'Other item ') + (x + 1))}</th><td>${cellInput(`plan.cost.fixed.x${x}.v`, 'num', X('تكلفة بند آخر ', 'Other item cost ') + (x + 1))}</td></tr>`;
    return `<div class="sy-scroll"><table class="sy-tbl sy-cost" data-cost-tbl="fixed"><caption>${X('6.3 نموذج التكاليف الثابتة', '6.3 Fixed Cost Form')}</caption><thead><tr><th scope="col">${X('التفاصيل', 'Details')}</th><th scope="col">${X('التكلفة الشهرية', 'Cost per month')}</th></tr></thead><tbody>${body}<tr class="sy-sumrow"><th scope="row">${X('إجمالي التكاليف الثابتة شهرياً', 'Total Fixed Cost per month')}</th><td>${outc('fixedTotal')}</td></tr></tbody></table></div>`;
  }
  function wCostDep() {
    const base = 'plan.cost.dep'; const n = nOf(base, 3, 10); let body = '';
    for (let r = 0; r < n; r++) body += `<tr data-i="${r}"><td>${cellInput(`${base}.r${r}.c0`, 'line', X('المعدات ', 'Equipment ') + (r + 1))}</td><td>${cellInput(`${base}.r${r}.c1`, 'num', X('تكلفة الشراء ', 'Cost of purchase ') + (r + 1))}</td><td>${cellInput(`${base}.r${r}.c2`, 'num', X('العمر التشغيلي بالسنوات ', 'Life in years ') + (r + 1))}</td><td>${outc('dy' + r)}</td></tr>`;
    return `<div class="sy-scroll"><table class="sy-tbl sy-cost" data-cost-tbl="dep" data-base="${base}"><caption>${X('6.4 نموذج الاندثار', '6.4 Depreciation Form')}</caption><thead><tr><th scope="col">${X('المعدات', 'Equipment')}</th><th scope="col">${X('تكلفة الشراء المقدّرة', 'Estimated cost of purchase')}</th><th scope="col">${X('العمر التشغيلي (سنوات)', 'Estimated life (years)')}</th><th scope="col">${X('الاندثار السنوي', 'Depreciation per year')}</th></tr></thead><tbody>${body}<tr class="sy-sumrow"><th scope="row">${X('المجموع', 'Total')}</th><td>${outc('depCost')}</td><td></td><td>${outc('depYear')}</td></tr><tr class="sy-sumrow"><th scope="row" colspan="3">${X('الاندثار الشهري', 'Depreciation per month')}</th><td>${outc('depMonth')}</td></tr></tbody></table></div>${addBtn(base, n, 10, X('+ إضافة معدات', '+ Add equipment'))}`;
  }
  function wCostMfg() {
    let h = '';
    for (let j = 0; j < 4; j++) {
      const base = `plan.cost.mfg.p${j}`; const n = nOf(base, 4, 8); let body = '';
      for (let r = 0; r < n; r++) body += `<tr data-i="${r}"><td>${cellInput(`${base}.r${r}.c0`, 'line', X('المدخل ', 'Input ') + (r + 1))}</td><td>${cellInput(`${base}.r${r}.c1`, 'num', X('تكلفة الشراء ', 'Cost of purchase ') + (r + 1))}</td><td>${cellInput(`${base}.r${r}.c2`, 'num', X('الكمية المقدّرة لكل وحدة ', 'Quantity per item ') + (r + 1))}</td><td>${outc(`m${j}r${r}`)}</td></tr>`;
      h += `<section class="sy-costblock" data-cost-tbl="mfg" data-j="${j}" data-base="${base}"><div class="sy-formrow"><label class="sy-fieldlabel" for="syf-${base.replace(/\./g, '-')}-name">${X('المنتج ', 'Product ')}${j + 1}</label>${cellInput(base + '.name', 'line', X('اسم المنتج ', 'Product name ') + (j + 1)).replace('<input ', `<input id="syf-${base.replace(/\./g, '-')}-name" `)}</div>
        <div class="sy-scroll"><table class="sy-tbl sy-cost"><caption>${X('6.1 نموذج تكلفة المنتج: 1. التكلفة المتغيرة لكل وحدة', '6.1 Product Costing Form: 1. Variable Cost per item')} – ${j + 1}</caption><thead><tr><th scope="col">${X('المدخل', 'Input')}</th><th scope="col">${X('تكلفة الشراء', 'Cost of purchase')}</th><th scope="col">${X('الكمية المقدّرة لكل وحدة', 'Estimated quantity per item')}</th><th scope="col">${X('التكلفة المقدّرة لكل وحدة', 'Estimated cost per item')}</th></tr></thead><tbody>${body}<tr class="sy-sumrow"><th scope="row" colspan="3">${X('التكلفة المتغيرة المقدّرة لكل وحدة (1)', 'Estimated Variable Cost per item (1)')}</th><td>${outc('m' + j + 'v')}</td></tr></tbody></table></div>${addBtn(base, n, 8, X('+ إضافة مدخل', '+ Add an input'))}
        <div class="sy-formrow"><label class="sy-fieldlabel" for="syf-${base.replace(/\./g, '-')}-q">${X('الكمية المنتجة شهرياً', 'Quantity produced per month')}</label>${cellInput(base + '.q', 'num', X('الكمية المنتجة شهرياً ', 'Quantity per month ') + (j + 1)).replace('<input ', `<input id="syf-${base.replace(/\./g, '-')}-q" `)}</div>
        <table class="sy-tbl sy-tbl-kv sy-cost"><tbody><tr><th scope="row">${X('إجمالي التكلفة الثابتة شهرياً (2)', 'Estimated total Fixed Cost per month (2)')}</th><td>${outc('m' + j + 'f')}</td></tr><tr><th scope="row">${X('إجمالي التكلفة المتغيرة للمشروع شهرياً (3)', 'Estimated total Variable Cost of the business per month (3)')}</th><td>${outc('m' + j + 'b')}</td></tr><tr><th scope="row">${X('الثابتة إلى المتغيرة (4) = (2) ÷ (3)', 'Fixed Cost per Variable Cost (4) = (2)/(3)')}</th><td>${outc('m' + j + 'r')}</td></tr><tr><th scope="row">${X('التكلفة الثابتة المقدّرة لكل وحدة (5) = (4) × (1)', 'Estimated Fixed Cost per item (5) = (4) x (1)')}</th><td>${outc('m' + j + 'x')}</td></tr><tr class="sy-sumrow"><th scope="row">${X('إجمالي التكلفة لكل وحدة (6) = (1) + (5)', 'TOTAL COST PER ITEM (6) = (1) + (5)')}</th><td>${outc('m' + j + 't')}</td></tr></tbody></table></section>`;
    }
    const rows = [0, 1, 2, 3].map((j) => `<tr><th scope="row">${outc('m' + j + 'n')}</th><td>${outc('m' + j + 'q')}</td><td>${outc('m' + j + 'v2')}</td><td>${outc('m' + j + 'tv')}</td></tr>`).join('');
    return `${h}<div class="sy-scroll"><table class="sy-tbl sy-cost" data-cost-tbl="mfgsum"><caption>${X('6.5 إجمالي التكلفة المتغيرة شهرياً', '6.5 Total Variable Cost per month')}</caption><thead><tr><th scope="col">${X('المنتجات', 'Products')}</th><th scope="col">${X('الكمية المنتجة شهرياً', 'Quantity produced per month')}</th><th scope="col">${X('التكلفة المتغيرة لكل وحدة', 'Variable Cost per item')}</th><th scope="col">${X('إجمالي التكلفة المتغيرة شهرياً', 'Total Variable Cost per month')}</th></tr></thead><tbody>${rows}<tr class="sy-sumrow"><th scope="row" colspan="3">${X('إجمالي التكلفة المتغيرة شهرياً', 'Total Variable Cost per month')}</th><td>${outc('mvTotal')}</td></tr></tbody></table></div>`;
  }
  function wCostRetail() {
    const base = 'plan.cost.retail'; const n = nOf(base, 4, 12); let body = '', body2 = '';
    for (let r = 0; r < n; r++) {
      body += `<tr data-i="${r}"><td>${cellInput(`${base}.r${r}.c0`, 'line', X('المنتج ', 'Product ') + (r + 1))}</td><td>${cellInput(`${base}.r${r}.c1`, 'num', X('عدد الوحدات المباعة شهرياً ', 'Items sold per month ') + (r + 1))}</td><td>${cellInput(`${base}.r${r}.c2`, 'num', X('سعر الشراء لكل وحدة ', 'Purchase price per item ') + (r + 1))}</td><td>${outc('rt' + r)}</td></tr>`;
      body2 += `<tr><th scope="row">${outc('rn' + r)}</th><td>${outc('rv' + r)}</td><td>${outc('rf' + r)}</td><td>${outc('rtot' + r)}</td></tr>`;
    }
    return `<div class="sy-scroll"><table class="sy-tbl sy-cost" data-cost-tbl="retail" data-base="${base}"><caption>${X('6.6 نموذج المشتريات الشهرية', '6.6 Monthly Purchase Form')}</caption><thead><tr><th scope="col">${X('المنتج', 'Product')}</th><th scope="col">${X('عدد الوحدات المباعة شهرياً', 'Estimated number of items sold per month')}</th><th scope="col">${X('التكلفة المتغيرة لكل وحدة (سعر الشراء)', 'Variable Cost per item (purchase price)')}</th><th scope="col">${X('إجمالي التكلفة المتغيرة شهرياً', 'Total Variable Cost per month')}</th></tr></thead><tbody>${body}<tr class="sy-sumrow"><th scope="row" colspan="3">${X('إجمالي التكلفة المتغيرة شهرياً (3)', 'Total Variable Cost per month (3)')}</th><td>${outc('rvTotal')}</td></tr></tbody></table></div>${addBtn(base, n, 12, X('+ إضافة منتج', '+ Add a product'))}
      <p class="sy-count" aria-live="polite"><span>${X('التكاليف الثابتة شهرياً (2)', 'Total Fixed Cost per month (2)')}: ${outc('rfix')}</span><span>${X('نسبة التكلفة الثابتة (4) = (2) ÷ (3) × 100', 'Fixed Cost Charge (4) = (2)/(3) x 100')}: ${outc('rcharge')}</span></p>
      <div class="sy-scroll"><table class="sy-tbl sy-cost"><caption>${X('6.2 نموذج تكلفة المنتج (لتجار التجزئة والجملة)', '6.2 Product Costing Form (for retailers and wholesalers)')}</caption><thead><tr><th scope="col">${X('المنتج', 'Product')}</th><th scope="col">${X('التكلفة المتغيرة لكل وحدة (1)', 'Variable Cost per item (1)')}</th><th scope="col">${X('التكلفة الثابتة لكل وحدة (5) = (1) × (4)', 'Fixed Cost per item (5) = (1) x (4)')}</th><th scope="col">${X('إجمالي التكلفة لكل وحدة (6) = (1) + (5)', 'Total cost per item (6) = (1) + (5)')}</th></tr></thead><tbody>${body2}</tbody></table></div>`;
  }
  function calcCost() {
    if (!root || !root.querySelector('[data-cost]')) return;
    const set = (k, t) => { const o = root.querySelector(`[data-cost="${k}"]`); if (o) o.textContent = t; };
    const f = (v) => (v || v === 0 ? fmt(v) : '');
    const dep = root.querySelector('[data-cost-tbl="dep"]');
    let dCost = 0, dYear = 0;
    if (dep) dep.querySelectorAll('tbody tr[data-i]').forEach((tr) => { const i = tr.dataset.i, c = dv(`plan.cost.dep.r${i}.c1`), l = dv(`plan.cost.dep.r${i}.c2`); const y = l > 0 ? c / l : 0; dCost += c; dYear += y; set('dy' + i, y ? f(y) : ''); });
    const depM = dYear / 12; set('depCost', dCost ? f(dCost) : ''); set('depYear', dYear ? f(dYear) : ''); set('depMonth', dYear ? f(depM) : ''); set('depm', depM ? f(depM) : '');
    let fixed = depM; FIXED.forEach((_, i) => { if (i !== 6) fixed += dv(`plan.cost.fixed.k${i}`); }); fixed += dv('plan.cost.fixed.x0.v') + dv('plan.cost.fixed.x1.v');
    set('fixedTotal', fixed ? f(fixed) : '');
    const blocks = [...root.querySelectorAll('section[data-cost-tbl="mfg"]')];
    if (blocks.length) {
      const P = blocks.map((b) => { const base = b.dataset.base; let v = 0; b.querySelectorAll('tbody tr[data-i]').forEach((tr) => { const i = tr.dataset.i, c = dv(`${base}.r${i}.c1`) * dv(`${base}.r${i}.c2`); v += c; set(`m${b.dataset.j}r${i}`, c ? f(c) : ''); }); return { j: b.dataset.j, v, q: dv(base + '.q'), name: root.querySelector(`[data-sy-path="${base}.name"]`).value }; });
      const tv = P.reduce((t, p) => t + p.q * p.v, 0);
      P.forEach((p) => {
        set(`m${p.j}v`, p.v ? f(p.v) : ''); set(`m${p.j}f`, fixed ? f(fixed) : ''); set(`m${p.j}b`, tv ? f(tv) : '');
        const ratio = tv > 0 ? fixed / tv : null; set(`m${p.j}r`, ratio === null ? '' : (Math.round(ratio * 100) / 100 || ratio.toFixed(3)).toString());
        const fx = ratio === null || !p.v ? null : p.v * ratio; set(`m${p.j}x`, fx === null ? '' : f(fx)); set(`m${p.j}t`, fx === null ? '' : f(p.v + fx));
        set(`m${p.j}n`, p.name || (X('المنتج ', 'Product ') + (Number(p.j) + 1))); set(`m${p.j}q`, p.q ? f(p.q) : ''); set(`m${p.j}v2`, p.v ? f(p.v) : ''); set(`m${p.j}tv`, p.q * p.v ? f(p.q * p.v) : '');
      });
      set('mvTotal', tv ? f(tv) : '');
    }
    const rt = root.querySelector('[data-cost-tbl="retail"]');
    if (rt) {
      const rows = [...rt.querySelectorAll('tbody tr[data-i]')].map((tr) => { const i = tr.dataset.i; const q = dv(`plan.cost.retail.r${i}.c1`), p = dv(`plan.cost.retail.r${i}.c2`); return { i, q, p, name: root.querySelector(`[data-sy-path="plan.cost.retail.r${i}.c0"]`).value }; });
      const tv = rows.reduce((t, r) => t + r.q * r.p, 0); const charge = tv > 0 ? (fixed / tv) * 100 : null;
      set('rvTotal', tv ? f(tv) : ''); set('rfix', fixed ? f(fixed) : ''); set('rcharge', charge === null ? '' : (Math.round(charge * 10) / 10) + '%');
      rows.forEach((r) => { set('rt' + r.i, r.q * r.p ? f(r.q * r.p) : ''); const fx = charge === null || !r.p ? null : (r.p * charge) / 100; set('rn' + r.i, r.name); set('rv' + r.i, r.p ? f(r.p) : ''); set('rf' + r.i, fx === null ? '' : f(fx)); set('rtot' + r.i, fx === null ? '' : f(r.p + fx)); });
    }
  }
  function renderParts(a) {
    return a.parts.map((w) => {
      if (w.w === 'p') return `<p>${esc(T(w.x))}</p>`;
      if (w.w === 'appnote') return `<p class="sy-appnote">${appTag()} ${esc(T(w.x))}</p>`;
      if (w.w === 'ul') return `<ul class="sy-list">${li(w.items)}</ul>`;
      if (w.w === 'area') return `<div class="sy-formrow"><label class="sy-fieldlabel" for="syf-${w.path.replace(/\./g, '-')}">${esc(T(w.label))}</label>${area(w.path, w.label, w.rows)}</div>`;
      if (w.w === 'line') return `<div class="sy-formrow"><label class="sy-fieldlabel" for="syf-${w.path.replace(/\./g, '-')}">${esc(T(w.label))}</label><input type="text" class="sy-input" translate="no" data-user-text data-sy-path="${w.path}" id="syf-${w.path.replace(/\./g, '-')}" value="${esc(val(w.path))}"></div>`;
      if (w.w === 'radio') return `<fieldset class="sy-formrow"><legend class="sy-fieldlabel">${esc(T(w.label))}</legend><div class="sy-radios">${w.opts.filter((o) => !o[2] || o[2] === lang()).map((o) => radio(w.path, o[0], o[1], 'syr-' + w.path)).join('')}</div></fieldset>`;
      if (w.w === 'h') return `<h4 class="sy-h3">${esc(T(w.x))}</h4>`;
      if (w.w === 'ans') return `<details class="sy-ans"><summary>${X('إظهار الإجابة المقترحة', 'Show the suggested answer')}</summary><p>${esc(T(w.x))}</p></details>`;
      if (w.w === 'costfixed') return wCostFixed();
      if (w.w === 'costdep') return wCostDep();
      if (w.w === 'costmfg') return wCostMfg();
      if (w.w === 'costretail') return wCostRetail();
      if (w.w === 'check') return wCheck(w);
      if (w.w === 'grid') return wGrid(w);
      if (w.w === 'sales') return wSales(w);
      return '';
    }).join('');
  }
  function calc() {
    if (!root) return;
    calcCost();
    root.querySelectorAll('table.sy-grid').forEach((t) => {
      if (t.classList.contains('sy-sales')) {
        const rows = [...t.querySelectorAll('tbody tr')].filter((r) => !r.classList.contains('sy-sumrow'));
        const months = Number(t.dataset.months); const col = Array(months).fill(0); let all = 0;
        rows.forEach((r, ri) => { let rt = 0; for (let m = 0; m < months; m++) { const v = num(r.querySelector(`[data-sy-path$=".r${ri}.m${m}"]`).value); col[m] += v; rt += v; } all += rt; const o = r.querySelector('[data-sy-rowtot]'); if (o) o.textContent = rt ? fmt(rt) : ''; });
        col.forEach((v, m) => { const o = t.querySelector(`[data-sy-coltot="${m}"]`); if (o) o.textContent = v ? fmt(v) : ''; });
        const ao = t.querySelector('[data-sy-alltot]'); if (ao) ao.textContent = all ? fmt(all) : '';
        const A = root.querySelector('[data-sy-a]'), S = root.querySelector('[data-sy-share]'); const mk = num(val(t.dataset.base + '.market'));
        if (A) A.textContent = all ? fmt(all) : ''; if (S) S.textContent = all && mk ? fmt((all / mk) * 100) + '%' : '';
      } else {
        t.querySelectorAll('[data-sy-gsum]').forEach((o) => { const i = o.dataset.sySum || o.dataset.syGsum; let sum = 0; t.querySelectorAll(`tbody tr:not(.sy-sumrow) td:nth-child(${Number(i) + 1}) [data-sy-num]`).forEach((f) => { sum += num(f.value); }); o.textContent = sum ? fmt(sum) : ''; });
      }
    });
  }
  function renderActivity(n) {
    const a = ACTS()[n]; if (!a) return '';
    const body = a.parts ? renderParts(a) : n === 1 ? actA1(a) : n === 2 ? actA2(a) : n === 3 ? actA3(a) : actA4(a);
    return `<details class="sy-act" id="syAct${n}" data-n="${n}"${ui.openAct === n ? ' open' : ''}><summary><span class="sy-act-tag">${esc(T(a.label))}</span></summary>
      <div class="sy-act-body">${body}<p class="sy-small">${X('تُحفظ إجاباتك على هذا الجهاز فقط.', 'Your entries are saved on this device only.')}</p></div></details>`;
  }

  /* ---------- content blocks ---------- */
  const tbl = (b) => `<div class="sy-scroll"><table class="sy-tbl sy-tbl-g">${b.cap ? `<caption>${esc(T(b.cap))}</caption>` : ''}<thead><tr>${b.head.map((h) => `<th scope="col">${esc(T(h))}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(T(r[0]))}</th>${r.slice(1).map((c) => `<td>${esc(T(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const example = (b) => `<article class="sy-ex"><h4>${esc(T(b.name))}</h4><p>${esc(T(b.story))}</p><table class="sy-tbl sy-tbl-kv"><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(T(r[0]))}</th><td>${r[1].length > 1 ? `<ul class="sy-list">${li(r[1])}</ul>` : esc(T(r[1][0]))}</td></tr>`).join('')}</tbody></table></article>`;
  const cell = (c) => {
    const o = c && typeof c === 'object' && !Array.isArray(c) && 'c' in c ? c : { c };
    const v = o.c; const inner = v && v.l ? `<ul class="sy-list">${v.l.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : esc(v);
    return { html: inner, rs: o.rs };
  };
  const etbl = (b) => { const d = b.d[lang()]; return `<div class="sy-ex">${b.name ? `<h4>${esc(T(b.name))}</h4>` : ''}<div class="sy-scroll"><table class="sy-tbl sy-tbl-g"><thead><tr>${d.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map((r) => `<tr>${r.map((c, i) => { const x = cell(c); return `<${i === 0 ? 'th scope="row"' : 'td'}${x.rs > 1 ? ` rowspan="${x.rs}"` : ''}>${x.html}</${i === 0 ? 'th' : 'td'}>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`; };
  const flow = (b) => `<div class="sy-ex"><h4>${esc(T(b.name))}</h4><ol class="sy-flow">${b[lang()].map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>`;
  function renderBlock(b) {
    if (b.only && b.only !== lang()) return '';
    switch (b.t) {
      case 'h2': return `<h3 class="sy-h2">${esc(T(b.title))}</h3>`;
      case 'p': return `<p>${esc(T(b.x))}</p>`;
      case 'ul': return `<div class="sy-blk">${b.head ? `<p>${esc(T(b.head))}</p>` : ''}<ul class="sy-list">${li(b.items)}</ul></div>`;
      case 'note': return `<div class="sy-keynote"><p>${esc(T(b.x))}</p></div>`;
      case 'appnote': return `<p class="sy-appnote">${appTag()} ${esc(T(b.x))}</p>`;
      case 'sum': return `<section class="sy-summary" aria-label="${esc(X('الخلاصة', 'Summary'))}"><h3>${X('الخلاصة', 'Summary')}</h3>${b.lead ? `<p>${esc(T(b.lead))}</p>` : ''}<ul class="sy-list">${li(b.items)}</ul></section>`;
      case 'h3': return `<h4 class="sy-h3">${esc(T(b.title))}</h4>`;
      case 'etbl': return etbl(b);
      case 'flow': return flow(b);
      case 'tbl': return tbl(b);
      case 'ex': return example(b);
      case 'act': return renderActivity(b.n);
      default: return '';
    }
  }

  /* ---------- pages ---------- */
  function renderHome() {
    const cards = D.SECTIONS.map((s) => `<button type="button" class="sy-card" data-act="syx-go" data-id="${s.id}" aria-label="${esc(secName(s))}">
      <span class="sy-card-top"><span class="sy-card-no">${s.no || s.icon}</span><span class="sy-card-icon" aria-hidden="true">${s.icon}</span></span>
      <span class="sy-card-title">${esc(T(s.title))}</span>
      <span class="sy-card-desc">${esc(s.topics.map(T).slice(0, 3).join(X('، ', ', ')))}…</span>${pill(s)}</button>`).join('');
    return `<h2>${X('ابدأ مشروعك (SYB)', 'Start Your Business (SYB)')}</h2>
      <p class="sy-lead">${X('تتبع هذه الوحدة تسلسل الدليل: المقدمة ثم ثلاثة عشر قسماً، من تقييم جاهزيتك وفكرة مشروعك إلى الخطة التنفيذية للبدء.', 'This module follows the manual: the Introduction and thirteen parts, from assessing your readiness and your business idea to the Action Plan for starting.')}</p>
      ${storageNote()}${prelim()}${edu()}${privacy()}
      <div class="sy-grid">${cards}</div>
      <section class="sy-panel" aria-labelledby="syFoundH"><h3 id="syFoundH">${X('المحتوى المتاح', 'Available content')}</h3>
        <p class="sy-small">${X('المراحل 1–4: المقدمة والأقسام I–IX مع الأنشطة 1–25. باقي الأقسام وكتيّب خطة المشروع في المراحل التالية.', 'Phases 1–4: the Introduction and Parts I–IX with Activities 1–25. The remaining parts and the Business Plan booklet follow in later phases.')}
        <button type="button" class="sy-linkbtn" data-welcome-tool="help">${X('المصدر والترخيص والترجمة: انظر المساعدة', 'Source, licence and translation: see Help')}</button></p></section>`;
  }
  const pager = (p, n, ar) => `<div class="sy-pager">${p ? `<button type="button" class="sy-btn" data-act="syx-go" data-id="${p.id}">${ar ? '→ ' : '← '}${esc(T(p.title))}</button>` : '<span></span>'}${n ? `<button type="button" class="sy-btn primary" data-act="syx-go" data-id="${n.id}">${esc(T(n.title))} ${ar ? '←' : '→'}</button>` : '<span></span>'}</div>`;
  function renderSection(id) {
    const s = byId(id); const ar = lang() === 'ar';
    const i = NAV.findIndex((x) => x.id === id); const p = NAV[i - 1], n = NAV[i + 1];
    const c = s.ready ? CONTENT()[id] : null;
    const meta = s.acts ? `<p class="sy-meta"><strong>${X('الأنشطة: ', 'Activities: ')}</strong><bdi>${s.acts[0]}–${s.acts[1]}</bdi></p>` : '';
    const body = c ? `${meta}<div class="sy-content">${c.blocks.map(renderBlock).join('')}</div>`
      : `<p class="sy-cov"><strong>${X('محتويات الدليل (حسب الفهرس): ', 'Manual contents (per its table of contents): ')}</strong></p><ul class="sy-topics">${s.topics.map((t) => `<li>${esc(T(t))}</li>`).join('')}</ul>${meta}<div class="sy-placeholder">${X('المحتوى التعليمي والأنشطة لم تُضَف بعد؛ تُنفَّذ في المرحلة ' + s.phase + ' بعد مراجعتك.', 'The learning content and activities have not been added yet; they arrive in phase ' + s.phase + ' after your review.')}</div>`;
    return `<div class="sy-actions"><button type="button" class="sy-btn" data-act="syx-go" data-id="home">${ar ? '→' : '←'} ${X('العودة إلى اللوحة', 'Back to overview')}</button></div>
      <section class="sy-panel"><div class="sy-panel-head">${s.no ? `<span class="sy-card-no">${s.no}</span>` : ''}<h2>${esc(secName(s))}</h2>${pill(s)}</div>${body}</section>${pager(p, n, ar)}`;
  }
  function render(keepScroll) {
    if (!root) return;
    const s = byId(currentId); const y = window.scrollY;
    root.innerHTML = s.id === 'home' ? renderHome() : renderSection(s.id);
    counts(); calc(); setHeading();
    if (window.SIYBRefreshLocaleDigits) window.SIYBRefreshLocaleDigits(root);
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }
  function open(id) {
    currentId = byId(id).id;
    if (store.hasData()) store.set('lastSection', currentId);   // never creates a record on its own
    ui.openAct = null;
    document.querySelectorAll('[data-nav-item^="syb-"]').forEach((b) => {
      const a = b.dataset.navItem === 'syb-' + currentId;
      b.classList.toggle('active', a);
      if (a) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    render(false);
  }
  const touch = () => { store.set('lastSection', currentId); };
  function mount(host) {
    host.innerHTML = '<div class="sy-root" id="sybRoot"></div>';
    root = host.querySelector('#sybRoot');
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b || !root.contains(b)) return;
      if (b.dataset.act === 'syx-go') open(b.dataset.id);
      else if (b.dataset.act === 'syx-addrow') { store.set(b.dataset.base + '.n', Number(b.dataset.n) + 1); touch(); render(true); }
    });
    root.addEventListener('input', (e) => {
      const f = e.target.closest && e.target.closest('[data-sy-path]'); if (!f) return;
      store.set(f.dataset.syPath, f.value); touch(); calc();
    });
    root.addEventListener('change', (e) => {
      const k = e.target.closest && e.target.closest('[data-sy-check]'); if (k) { store.set(k.dataset.syCheck, k.checked ? '1' : ''); touch(); return; }
      const r = e.target.closest && e.target.closest('[data-sy-radio]'); if (!r || !r.checked) return;
      store.set(r.dataset.syRadio, r.value); touch(); counts();
    });
    root.addEventListener('toggle', (e) => {
      const d = e.target; if (!d || !d.classList || !d.classList.contains('sy-act')) return;
      const n = Number(d.dataset.n);
      if (d.open) { ui.openAct = n; root.querySelectorAll('details.sy-act').forEach((o) => { if (o !== d && o.open) o.open = false; }); } else if (ui.openAct === n) ui.openAct = null;
    }, true);
    if (!currentId) { const last = store.get('lastSection', 'home'); currentId = NAV.some((s) => s.id === last) ? last : 'home'; }
    buildNav();
    open(currentId);
  }
  window.SIYBSyb = { mount, open, current: () => currentId, refresh: () => { buildNav(); render(true); }, sections: NAV.map((s) => s.id) };
  window.addEventListener('siyb:languagechange', () => {
    if (!root) return;
    if (document.body.classList.contains('mode-syb')) window.SIYBSyb.refresh(); else buildNav();
  });
})();
