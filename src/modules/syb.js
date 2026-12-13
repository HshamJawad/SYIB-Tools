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
    const note = `<p class="sy-appnote">${appTag()} ${X('هذه الحقول هي نفسها القسم (1) «وصف فكرة المشروع» من كتيّب خطة المشروع، وتُحفظ معه (انظر قسم «كتيّب خطة المشروع»).', 'These fields are section 1 “Business idea” of the Business Plan booklet and are shared with the “Business Plan booklet” section.')}</p>`;
    const form = a.form.map((f) => {
      const p = 'plan.idea.' + f.id; const lab = f.label;
      const shown = lang() === 'en' ? lab.en : lab.ar;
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
    return `<div class="sy-scroll"><table class="sy-tbl sy-check"><caption>${esc(T(w.cap))}</caption><thead><tr><th scope="col">${(w.heads ? esc(T(w.heads[0])) : X('المسؤولية القانونية', 'Legal responsibility'))}</th><th scope="col">${(w.heads ? esc(T(w.heads[1])) : X('تنطبق عليك (ضع علامة)', 'Applies to you (tick)'))}</th>${w.noinfo ? '' : `<th scope="col">${w.heads && w.heads[2] ? esc(T(w.heads[2])) : X('أين يمكن الحصول على معلومات إضافية؟', 'Where to find more information?')}</th>`}</tr></thead><tbody>${body}</tbody></table></div>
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
  /* ---------- Parts X–XII widgets: financial plans, capital, sources (inputs stored; results display-only) ---------- */
  const NEG = (v) => (v < 0 ? '(' + fmt(-v) + ')' : fmt(v));
  const FM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const mHead = (extra) => `<thead><tr><th scope="col">${X('التفاصيل', 'Details')}</th>${FM.map((k) => `<th scope="col">${k + 1}</th>`).join('')}${extra === false ? '' : `<th scope="col">${X('المجموع', 'Total')}</th>`}</tr></thead>`;
  const mIn = (base, label) => FM.map((k) => `<td>${cellInput(`${base}.m${k}`, 'num', label + ' ' + (k + 1))}</td>`).join('');
  const mOut = (key, tot) => FM.map((k) => `<td>${outf(key + '_' + k)}</td>`).join('') + (tot === false ? '' : `<td>${outf(key + '_t')}</td>`);
  const outf = (k) => `<output data-fin="${k}"></output>`;
  function wFinPlan() {
    let sales = '', cost = '';
    for (let j = 0; j < 4; j++) {
      const nm = X('المنتج ', 'Product ') + (j + 1);
      sales += `<tr class="sy-grouprow"><th scope="rowgroup" colspan="14">${cellInput(`plan.fin.p${j}.name`, 'line', nm)}</th></tr>
        <tr><th scope="row">${X('سعر البيع', 'Sales price')}</th><td colspan="12">${cellInput(`plan.fin.p${j}.price`, 'num', X('سعر البيع ', 'Sales price ') + nm)}</td><td></td></tr>
        <tr><th scope="row">${X('حجم المبيعات', 'Sales volume')}</th>${mIn(`plan.fin.p${j}.sv`, X('حجم المبيعات ', 'Sales volume ') + nm)}<td>${outf('vol' + j + '_t')}</td></tr>
        <tr><th scope="row">${X('قيمة المبيعات', 'Sales value')}</th>${mOut('sv' + j)}</tr>`;
      cost += `<tr class="sy-grouprow"><th scope="rowgroup" colspan="14">${outf('nm' + j)}</th></tr>
        <tr><th scope="row">${X('حجم الإنتاج', 'Production volume')}</th>${mIn(`plan.fin.p${j}.pv`, X('حجم الإنتاج ', 'Production volume ') + nm)}<td>${outf('pvt' + j + '_t')}</td></tr>
        <tr><th scope="row">${X('التكلفة المتغيرة لكل وحدة', 'Variable Cost per item')}</th><td colspan="12">${cellInput(`plan.fin.p${j}.vc`, 'num', X('التكلفة المتغيرة لكل وحدة ', 'Variable Cost per item ') + nm)}</td><td></td></tr>
        <tr><th scope="row">${X('إجمالي التكلفة المتغيرة', 'Total Variable Cost')}</th>${mOut('cv' + j)}</tr>`;
    }
    const t = (key, ar, en, cls) => `<tr class="${cls || 'sy-sumrow'}"><th scope="row">${X(ar, en)}</th>${mOut(key)}</tr>`;
    return `<p class="sy-count"><label class="sy-fieldlabel" for="syf-plan-fin-start">${X('الشهر الأول في الخطة (مثلاً: حزيران)', 'First month of the plan (for example: June)')}</label> ${cellInput('plan.fin.start', 'line', X('الشهر الأول في الخطة', 'First month of the plan')).replace('<input ', '<input id="syf-plan-fin-start" ')}</p>
      <div class="sy-scroll"><table class="sy-tbl sy-fin"><caption>${X('7.1 خطة المبيعات (الأشهر 1–12)', '7.1 Sales Plan (months 1–12)')}</caption>${mHead()}<tbody>${sales}${t('ts', 'إجمالي المبيعات', 'Total sales value')}</tbody></table></div>
      <div class="sy-scroll"><table class="sy-tbl sy-fin"><caption>${X('7.2 خطة التكاليف (الأشهر 1–12)', '7.2 Cost Plan (months 1–12)')}</caption>${mHead()}<tbody>${cost}${t('tv', 'إجمالي التكلفة المتغيرة للمشروع', 'Total Variable Cost of the business')}
        <tr><th scope="row">${X('إجمالي التكلفة الثابتة شهرياً', 'Total Fixed Cost per month')}</th><td colspan="12">${cellInput('plan.fin.fixed', 'num', X('إجمالي التكلفة الثابتة شهرياً', 'Total Fixed Cost per month'))}</td><td>${outf('fx_t')}</td></tr>${t('tc', 'إجمالي التكلفة', 'Total cost')}</tbody></table></div>
      <div class="sy-scroll"><table class="sy-tbl sy-fin"><caption>${X('7.3 خطة الربح (الأشهر 1–12) — تُحسب تلقائياً', '7.3 Profit Plan (months 1–12) — calculated automatically')}</caption>${mHead()}<tbody>${t('ps', 'إجمالي المبيعات (1)', 'Total Sales (1)', '')}${t('pv', 'إجمالي التكلفة المتغيرة (2)', 'Total Variable Cost (2)', '')}${t('gp', 'الربح الإجمالي (3) = (1) − (2)', 'Gross Profit (3) = (1) − (2)')}${t('pf', 'إجمالي التكلفة الثابتة (4)', 'Total Fixed Cost (4)', '')}${t('np', 'صافي الربح (5) = (3) − (4)', 'Net Profit (5) = (3) − (4)')}</tbody></table></div>
      <p class="sy-count" aria-live="polite"><output data-fin="profitmsg"></output></p>`;
  }
  const CASHROWS = [['cs', B('2. النقد من المبيعات النقدية', '2. Cash from cash sales'), 'in'], ['cr', B('3. النقد من المبيعات الآجلة', '3. Cash from credit sales'), 'in'], ['oi', B('4. نقد داخل آخر', '4. Other cash in'), 'in'], ['pg', B('6. شراء البضائع', '6. Purchase of goods'), 'out'], ['pw', B('7. دفع الأجور', '7. Payment of wages'), 'out'], ['pe', B('8. شراء المعدات', '8. Purchase of equipment'), 'out'], ['lr', B('9. سداد القروض', '9. Loan repayment'), 'out'], ['op', B('10. مدفوعات أخرى', '10. Other payments'), 'out']];
  function wCashPlan() {
    const row = (r) => `<tr><th scope="row">${esc(T(r[1]))}</th>${mIn('plan.fin.cash.' + r[0], T(r[1]))}<td>${outf('c' + r[0] + '_t')}</td></tr>`;
    const body = `<tr><th scope="row">${X('1. النقد في بداية الشهر', '1. Cash at the beginning of the month')}</th><td>${cellInput('plan.fin.cash.open', 'num', X('النقد في بداية الشهر الأول', 'Cash at the beginning of month 1'))}</td>${FM.slice(1).map((k) => `<td>${outf('cb_' + k)}</td>`).join('')}<td></td></tr>
      <tr class="sy-grouprow"><th scope="rowgroup" colspan="14">${X('النقد الداخل', 'CASH IN')}</th></tr>${CASHROWS.filter((r) => r[2] === 'in').map(row).join('')}<tr class="sy-sumrow"><th scope="row">${X('5. إجمالي النقد الداخل', '5. Total cash in')}</th>${mOut('ci')}</tr>
      <tr class="sy-grouprow"><th scope="rowgroup" colspan="14">${X('النقد الخارج', 'CASH OUT')}</th></tr>${CASHROWS.filter((r) => r[2] === 'out').map(row).join('')}<tr class="sy-sumrow"><th scope="row">${X('11. إجمالي النقد الخارج', '11. Total cash out')}</th>${mOut('co')}</tr>
      <tr class="sy-sumrow"><th scope="row">${X('12. النقد في نهاية الشهر', '12. Cash at month end')}</th>${mOut('ce', false)}<td></td></tr>`;
    return `<div class="sy-scroll"><table class="sy-tbl sy-fin"><caption>${X('7.4 خطة التدفق النقدي (الأشهر 1–12)', '7.4 Cash Flow Plan (months 1–12)')}</caption>${mHead()}<tbody>${body}</tbody></table></div><p class="sy-count" aria-live="polite"><output data-fin="cashmsg"></output></p>`;
  }
  const CAPROWS = [['inv', B('الاستثمارات', 'INVESTMENTS'), [['bld', B('إنشاء أو شراء مبنى', 'Construction or purchase of a building')], ['conv', B('تحويل أو إعادة بناء مباني المشروع', 'Conversion or reconstruction of business premises')], ['mach', B('الآلات والأدوات', 'Machinery and tools')], ['furn', B('الأثاث والتجهيزات', 'Furniture')]]], ['wc', B('رأس المال العامل', 'WORKING CAPITAL'), [['stock', B('مخزون المواد الخام أو البضائع الجاهزة', 'Stock of raw materials or finished goods')], ['lic', B('الرخص والرسوم', 'Licences and fees')], ['mkt', B('مصاريف التسويق', 'Marketing expenses')], ['sal', B('الرواتب', 'Salaries')], ['rent', B('الإيجار', 'Rent')], ['elec', B('الكهرباء والمياه', 'Electricity and water')], ['cont', B('احتياطي للطوارئ', 'Contingency for emergency')]]]];
  const CAPKEYS = ['bld', 'conv', 'mach', 'furn', 'stock', 'lic', 'mkt', 'sal', 'rent', 'elec', 'cont'];
  function wCapital() {
    let body = '';
    CAPROWS.forEach((g) => {
      body += `<tr class="sy-grouprow"><th scope="rowgroup" colspan="2">${esc(T(g[1]))}</th></tr>` + g[2].map((r) => `<tr><th scope="row">${esc(T(r[1]))}</th><td>${cellInput('plan.cap.' + r[0], 'num', T(r[1]))}</td></tr>`).join('');
      if (g[0] === 'wc') for (let x = 0; x < 2; x++) body += `<tr><th scope="row">${cellInput(`plan.cap.x${x}.name`, 'line', X('بند آخر ', 'Other item ') + (x + 1))}</th><td>${cellInput(`plan.cap.x${x}.v`, 'num', X('مبلغ بند آخر ', 'Other item amount ') + (x + 1))}</td></tr>`;
      body += `<tr class="sy-sumrow"><th scope="row">${g[0] === 'inv' ? X('مجموع الاستثمارات', 'Total investments') : X('مجموع رأس المال العامل', 'Total working capital')}</th><td>${outf('cap_' + g[0])}</td></tr>`;
    });
    return `<div class="sy-formrow sy-pair"><label class="sy-fieldlabel" for="syf-plan-cap-from">${X('للفترة من', 'For the period from')}</label>${cellInput('plan.cap.from', 'line', X('بداية الفترة', 'Start of the period')).replace('<input ', '<input id="syf-plan-cap-from" ')} <label class="sy-fieldlabel" for="syf-plan-cap-to">${X('إلى', 'to')}</label>${cellInput('plan.cap.to', 'line', X('نهاية الفترة', 'End of the period')).replace('<input ', '<input id="syf-plan-cap-to" ')}</div>
      <div class="sy-scroll"><table class="sy-tbl sy-fin sy-tbl-kv"><caption>${X('8. رأس المال اللازم للبدء', '8. Required start-up capital')}</caption><thead><tr><th scope="col">${X('البند', 'Item')}</th><th scope="col">${X('المبلغ', 'Amount')}</th></tr></thead><tbody>${body}<tr class="sy-sumrow"><th scope="row">${X('إجمالي رأس المال اللازم للبدء', 'TOTAL START-UP CAPITAL')}</th><td>${outf('cap_total')}</td></tr></tbody></table></div>
      <p class="sy-count" aria-live="polite">${X('مقترح الاحتياطي (30% من رأس المال العامل الآخر): ', 'Suggested contingency (30% of the other working capital): ')}<output data-fin="cap_hint"></output></p>`;
  }
  const capTotalStore = () => CAPKEYS.reduce((t, k) => t + num(val('plan.cap.' + k)), 0) + num(val('plan.cap.x0.v')) + num(val('plan.cap.x1.v'));
  function wSources() {
    let oth = '';
    for (let i = 0; i < 3; i++) oth += `<tr><th scope="row">${cellInput(`plan.src.o${i}.name`, 'line', X('مصدر آخر ', 'Other source ') + (i + 1))}</th><td>${cellInput(`plan.src.o${i}.amt`, 'num', X('مبلغ مصدر آخر ', 'Other source amount ') + (i + 1))}</td></tr>`;
    return `<div class="sy-scroll"><table class="sy-tbl sy-fin sy-tbl-kv"><caption>${X('9.1 مصادر رأس المال اللازم للبدء', '9.1 Sources of start-up capital')}</caption><thead><tr><th scope="col">${X('البند', 'Item')}</th><th scope="col">${X('المبلغ', 'Amount')}</th></tr></thead><tbody>
      <tr><th scope="row">${X('رأس المال اللازم للبدء (من القسم 8)', 'Required start-up capital (from section 8)')}</th><td>${outf('src_req')}</td></tr>
      <tr class="sy-grouprow"><th scope="rowgroup" colspan="2">${X('مصادر رأس المال', 'Sources of start-up capital')}</th></tr>
      <tr><th scope="row">${X('حقوق الملكية (أموال المالك)', 'Owner’s equity')}</th><td>${cellInput('plan.src.equity', 'num', X('حقوق الملكية', 'Owner’s equity'))}</td></tr>${oth}
      <tr class="sy-sumrow"><th scope="row">${X('المجموع (يجب أن يساوي رأس المال اللازم للبدء)', 'Total (must be the same amount as the required start-up capital)')}</th><td>${outf('src_total')}</td></tr></tbody></table></div>
      <p class="sy-count" aria-live="polite"><output data-fin="src_msg"></output></p>
      <div class="sy-formrow"><label class="sy-fieldlabel" for="syf-plan-src-collateral">${X('الضمانات (عند التقدّم بطلب قرض)', 'Collateral (if applying for a loan)')}</label>${cellInput('plan.src.collateral', 'area', X('الضمانات', 'Collateral')).replace('<textarea ', '<textarea id="syf-plan-src-collateral" ')}</div>`;
  }
  function wRepay() {
    const f = (k, ar, en) => `<div class="sy-formrow"><label class="sy-fieldlabel" for="syf-plan-loan-${k}">${X(ar, en)}</label>${cellInput('plan.loan.' + k, 'line', X(ar, en)).replace('<input ', `<input id="syf-plan-loan-${k}" `)}</div>`;
    let body = '';
    for (let r = 0; r < 12; r++) body += `<tr><th scope="row">${r + 1}</th>${[0, 1, 2, 3, 4, 5].map((c) => `<td>${cellInput(`plan.loan.t.r${r}.c${c}`, c === 0 ? 'line' : 'num', (c === 0 ? X('فترة القسط ', 'Instalment period ') : X('مبلغ ', 'Amount ')) + (r + 1))}</td>`).join('')}</tr>`;
    return `${f('provider', 'جهة الإقراض', 'Loan provider')}${f('amount', 'إجمالي المبلغ المقترض', 'Total amount borrowed')}${f('period', 'مدة القرض', 'Loan period')}${f('inst', 'فترة القسط', 'Instalment period')}${f('rate', 'سعر الفائدة', 'Interest rate')}${f('grace', 'فترة السماح', 'Grace period')}${f('cap1', 'تكلفة رأس المال في السنة الأولى', '1st year capital cost')}${f('ins', 'بوليصة التأمين', 'Insurance policy')}
      <div class="sy-scroll"><table class="sy-tbl sy-fin"><caption>${X('9.2 جدول سداد القرض', '9.2 Loan repayment schedule')}</caption><thead><tr><th scope="col">#</th><th scope="col">${X('فترة القسط', 'Instalment period')}</th><th scope="col">${X('رأس المال المتبقي', 'Outstanding capital')}</th><th scope="col">${X('القسط', 'Instalment')}</th><th scope="col">${X('سداد رأس المال', 'Capital repayment')}</th><th scope="col">${X('الفائدة', 'Interest')}</th><th scope="col">${X('التأمين', 'Insurance')}</th></tr></thead><tbody>${body}<tr class="sy-sumrow"><th scope="row" colspan="3">${X('المجموع', 'Total')}</th>${[2, 3, 4, 5].map((c) => `<td>${outf('ln' + c)}</td>`).join('')}</tr></tbody></table></div>`;
  }
  function wRate(w) {
    const n = 3; let body = '';
    const row = (b, lab) => `<td class="sy-tick"><input type="radio" name="syr-${esc(b)}" data-sy-radio="${esc(b + '.v')}" value="imp"${val(b + '.v') === 'imp' ? ' checked' : ''} aria-label="${esc(X('مهم: ', 'Important: ') + lab)}"></td><td class="sy-tick"><input type="radio" name="syr-${esc(b)}" data-sy-radio="${esc(b + '.v')}" value="not"${val(b + '.v') === 'not' ? ' checked' : ''} aria-label="${esc(X('غير مهم: ', 'Not important: ') + lab)}"></td>`;
    w.items.forEach((it, i) => { const b = `${w.base}.i${i}`; body += `<tr><th scope="row">${esc(T(it))}</th>${row(b, T(it))}</tr>`; });
    for (let x = 0; x < n; x++) { const b = `${w.base}.x${x}`; body += `<tr><th scope="row">${cellInput(b + '.name', 'line', X('عامل آخر ', 'Other factor ') + (x + 1))}</th>${row(b, X('عامل آخر ', 'Other factor ') + (x + 1))}</tr>`; }
    return `<div class="sy-scroll"><table class="sy-tbl sy-check"><caption>${esc(T(w.cap))}</caption><thead><tr><th scope="col">${X('العامل', 'Factor')}</th><th scope="col">${X('مهم', 'Important')}</th><th scope="col">${X('غير مهم', 'Not important')}</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }
  function calcFin() {
    if (!root) return;
    const has = (k) => root.querySelector(`[data-fin="${k}"]`);
    const set = (k, t) => { const o = has(k); if (o) o.textContent = t; };
    if (has('rd_yes')) {
      let y = 0, nn = 0; for (let i = 1; i <= READY_N; i++) { const v = val('activities.a33.q' + i); if (v === 'y') y++; else if (v === 'n') nn++; }
      set('rd_yes', String(y)); set('rd_no', String(nn));
      const band = y === READY_N ? 'well' : (y >= 11 ? 'mid' : 'low');
      root.querySelectorAll('[data-band]').forEach((r) => r.classList.toggle('sy-hit', y + nn > 0 && r.dataset.band === band));
      set('rd_msg', y + nn === 0 ? '' : (y + nn < READY_N ? X('أسئلة بلا إجابة: ', 'Unanswered questions: ') + (READY_N - y - nn) + X(' — إذا لم تكن متأكداً فاختر «لا». ', ' — if you are not sure, tick NO. ') : '') + (y === 23 ? X('ملاحظة: جدول الدليل لا يذكر النتيجة 23؛ عُدّت ضمن الفئة الوسطى (للتحقق).', 'Note: the manual’s table does not list a score of 23; it is treated as the middle band (to be verified).') : ''));
    }
    if (has('src_req')) {
      const req = capTotalStore(), eq = num(val('plan.src.equity')), oth = [0, 1, 2].reduce((t, i) => t + num(val(`plan.src.o${i}.amt`)), 0), tot = eq + oth;
      set('src_req', req ? fmt(req) : ''); set('src_total', tot ? fmt(tot) : '');
      set('src_msg', !req && !tot ? '' : (Math.abs(tot - req) < 0.005 ? X('المصادر تغطي رأس المال اللازم بالكامل.', 'The sources cover the required start-up capital exactly.') : (tot < req ? X('ينقص ', 'Still missing: ') : X('يزيد المبلغ بمقدار ', 'Over the required amount by: ')) + fmt(Math.abs(tot - req))));
    }
    if (has('cap_total')) {
      const g = (k) => dv('plan.cap.' + k); const inv = g('bld') + g('conv') + g('mach') + g('furn'); const oth = g('stock') + g('lic') + g('mkt') + g('sal') + g('rent') + g('elec') + g('x0.v') + g('x1.v'); const wc = oth + g('cont');
      set('cap_inv', inv ? fmt(inv) : ''); set('cap_wc', wc ? fmt(wc) : ''); set('cap_total', inv + wc ? fmt(inv + wc) : ''); set('cap_hint', oth ? fmt(oth * 0.3) : '');
    }
    if (has('ln2') || has('ln3')) [2, 3, 4, 5].forEach((c) => { const t = [...Array(12).keys()].reduce((a, r) => a + dv(`plan.loan.t.r${r}.c${c}`), 0); set('ln' + c, c === 2 ? '' : (t ? fmt(t) : '')); });
    if (has('ts_0')) {
      const P = [0, 1, 2, 3].map((j) => ({ price: dv(`plan.fin.p${j}.price`), vc: dv(`plan.fin.p${j}.vc`), name: root.querySelector(`[data-sy-path="plan.fin.p${j}.name"]`).value }));
      const fixed = dv('plan.fin.fixed'); const tot = { ts: 0, tv: 0, tc: 0, fx: 0 }; const mk = (key, arr, neg) => { arr.forEach((v, k) => set(key + '_' + k, v || v === 0 && neg ? (neg ? NEG(v) : fmt(v)) : '')); const t = arr.reduce((a, b) => a + b, 0); set(key + '_t', t || neg ? (neg ? NEG(t) : fmt(t)) : ''); return t; };
      const ts = FM.map(() => 0), tv = FM.map(() => 0); let any = false;
      P.forEach((p, j) => {
        const sv = FM.map((k) => dv(`plan.fin.p${j}.sv.m${k}`)), pv = FM.map((k) => dv(`plan.fin.p${j}.pv.m${k}`));
        set('vol' + j + '_t', sv.reduce((a, b) => a + b, 0) ? fmt(sv.reduce((a, b) => a + b, 0)) : ''); set('pvt' + j + '_t', pv.reduce((a, b) => a + b, 0) ? fmt(pv.reduce((a, b) => a + b, 0)) : '');
        const val1 = sv.map((v) => v * p.price), cv = pv.map((v) => v * p.vc); mk('sv' + j, val1); mk('cv' + j, cv); set('nm' + j, p.name || (X('المنتج ', 'Product ') + (j + 1)));
        val1.forEach((v, k) => { ts[k] += v; }); cv.forEach((v, k) => { tv[k] += v; }); if (val1.some((v) => v) || cv.some((v) => v)) any = true;
      });
      const fx = FM.map(() => (fixed || 0)); if (fixed) any = true;
      mk('ts', ts); mk('tv', tv); set('fx_t', fixed ? fmt(fixed * 12) : ''); const tc = FM.map((k) => tv[k] + fx[k]); mk('tc', tc);
      const gp = FM.map((k) => ts[k] - tv[k]), np = FM.map((k) => gp[k] - fx[k]);
      if (any) { mk('ps', ts, true); mk('pv', tv, true); mk('gp', gp, true); mk('pf', fx, true); mk('np', np, true); } else ['ps', 'pv', 'gp', 'pf', 'np'].forEach((key) => { FM.forEach((k) => set(key + '_' + k, '')); set(key + '_t', ''); });
      FM.forEach((k) => { const o = has('np_' + k); if (o) o.classList.toggle('sy-neg', np[k] < 0); });
      const neg = np.map((v, k) => (v < 0 ? k + 1 : 0)).filter(Boolean);
      set('profitmsg', !any ? '' : (neg.length ? X('خسارة صافية في الأشهر: ', 'Net loss in months: ') + neg.join(', ') + X(' — راجع الأسعار أو الأحجام أو التكاليف.', ' — review prices, volumes or costs.') : X('صافي الربح موجب في كل الأشهر.', 'Net profit is positive in every month.')));
    }
    if (has('ce_0')) {
      let begin = dv('plan.fin.cash.open'); const negM = []; const sums = {};
      FM.forEach((k) => {
        const g = (r) => dv(`plan.fin.cash.${r}.m${k}`); const ci = g('cs') + g('cr') + g('oi'); const co = g('pg') + g('pw') + g('pe') + g('lr') + g('op'); const end = begin + ci - co;
        if (k > 0) set('cb_' + k, NEG(begin)); set('ci_' + k, ci ? fmt(ci) : ''); set('co_' + k, co ? fmt(co) : ''); set('ce_' + k, NEG(end)); const o = has('ce_' + k); if (o) o.classList.toggle('sy-neg', end < 0); if (end < 0) negM.push(k + 1); begin = end;
        sums.ci = (sums.ci || 0) + ci; sums.co = (sums.co || 0) + co;
      });
      set('ci_t', sums.ci ? fmt(sums.ci) : ''); set('co_t', sums.co ? fmt(sums.co) : '');
      CASHROWS.forEach((r) => { const t = FM.reduce((a, k) => a + dv(`plan.fin.cash.${r[0]}.m${k}`), 0); set('c' + r[0] + '_t', t ? fmt(t) : ''); });
      const any = sums.ci || sums.co || dv('plan.fin.cash.open');
      set('cashmsg', !any ? '' : (negM.length ? X('تحذير: النقد في نهاية الأشهر ', 'Warning: cash at month end is negative in months ') + negM.join(', ') + X(' سالب — سينفد المال. عدّل الخطة (تمويل إضافي أو تأجيل مشتريات).', ' — the business would run out of cash. Adjust the plan (more financing or later purchases).') : X('النقد في نهاية كل شهر موجب.', 'Cash at month end is positive in every month.')));
    }
  }
  /* ---------- Part XIII widgets: readiness checklist (Activity 33) and Action Plan ---------- */
  const READY_N = 24;
  function wReady(w) {
    const rows = w.qs.map((q, i) => { const b = `activities.a33.q${i + 1}`; const nm = 'syq-' + (i + 1);
      return `<tr><th scope="row"><bdi>${i + 1}</bdi>. ${esc(T(q))}</th><td class="sy-tick"><input type="radio" name="${nm}" data-sy-radio="${b}" value="y"${val(b) === 'y' ? ' checked' : ''} aria-label="${esc(X('نعم: ', 'YES: ') + T(q))}"></td><td class="sy-tick"><input type="radio" name="${nm}" data-sy-radio="${b}" value="n"${val(b) === 'n' ? ' checked' : ''} aria-label="${esc(X('لا: ', 'NO: ') + T(q))}"></td></tr>`; }).join('');
    return `<div class="sy-scroll"><table class="sy-tbl sy-check"><caption>${X('قائمة الجاهزية لبدء المشروع', 'Readiness checklist for starting the business')}</caption><thead><tr><th scope="col">${X('السؤال', 'Question')}</th><th scope="col">${X('نعم', 'YES')}</th><th scope="col">${X('لا', 'NO')}</th></tr></thead><tbody>${rows}
      <tr class="sy-sumrow"><th scope="row">${X('عدد إجابات «نعم»', 'Number of “YES” answers')}</th><td colspan="2"><output data-fin="rd_yes"></output></td></tr>
      <tr class="sy-sumrow"><th scope="row">${X('عدد إجابات «لا»', 'Number of “NO” answers')}</th><td colspan="2"><output data-fin="rd_no"></output></td></tr></tbody></table></div>
      <p class="sy-count" aria-live="polite"><output data-fin="rd_msg"></output></p>`;
  }
  const ACTION_KEYS = ['product', 'place', 'process', 'price', 'people', 'promotion', 'physical', 'staff', 'legal', 'costing', 'capital', 'form', 'impact', 'buying', 'financial', 'sources'];
  function wReadyBand() {
    const rows = [['well', '24', X('أنت مستعد جيداً وربما عليك المضي في بدء مشروعك.', 'You are well prepared and should probably go ahead and start your business.')], ['mid', '11–22', X('حلّل أسباب إجابتك بـ«لا» وقرّر ما عليك فعله لتجيب «نعم» عن كل الأسئلة بصدق.', 'Analyze the reasons you answered “NO” and decide what you need to do so that you can honestly answer YES to all questions.')], ['low', '0–10', X('بدء المشروع محفوف بالمخاطر؛ عد إلى بداية خطة المشروع وربما غيّر الفكرة.', 'It would be very risky to start; go back to the beginning of your Business Plan and maybe change your idea.')]];
    return `<div class="sy-scroll"><table class="sy-tbl sy-band"><caption>${X('تفسير النتيجة (انظر الجزء XIII)', 'What your score means (see Part XIII)')}</caption><tbody>${rows.map((r) => `<tr data-band="${r[0]}"><th scope="row"><bdi>${r[1]}</bdi></th><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function wAction(w) {
    const rows = w.heads.map((h, i) => { const b = `plan.action.${ACTION_KEYS[i]}`; const lab = T(h);
      return `<tr><th scope="row">${esc(lab)}</th>${['a', 'c', 'w', 'r'].map((k, ci) => `<td>${cellInput(`${b}.${k}`, ci === 0 ? 'area' : 'line', lab + ': ' + T(w.cols[ci]))}</td>`).join('')}</tr>`; }).join('');
    return `<div class="sy-scroll"><table class="sy-tbl sy-fin sy-action"><caption>${X('الخطة التنفيذية لبدء مشروعك', 'Action Plan for starting your business')}</caption><thead><tr><th scope="col">${X('المجال', 'Heading')}</th>${w.cols.map((c) => `<th scope="col">${esc(T(c))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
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
      if (w.w === 'readyband') return wReadyBand();
      if (w.w === 'ready') return wReady(w);
      if (w.w === 'action') return wAction(w);
      if (w.w === 'finplan') return wFinPlan();
      if (w.w === 'cashplan') return wCashPlan();
      if (w.w === 'capital') return wCapital();
      if (w.w === 'sources') return wSources();
      if (w.w === 'repay') return wRepay();
      if (w.w === 'rate') return wRate(w);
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
    calcCost(); calcFin();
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

  /* ---- Phase 8: backup / restore / erase of the learner's own entries (local only; nothing is sent anywhere) ---- */
  const FILE_ERR = {
    'invalid-json': ['الملف ليس بصيغة JSON صحيحة.', 'The file is not valid JSON.'],
    'not-syb-backup': ['هذا الملف ليس نسخة احتياطية لوحدة «ابدأ مشروعك (SYB)».', 'This file is not a Start Your Business (SYB) backup.'],
    'unsupported-version': ['إصدار النسخة الاحتياطية غير مدعوم.', 'This backup version is not supported.'],
    'invalid-structure': ['بنية الملف غير صالحة أو تحتوي قيماً غير مسموحة.', 'The file structure is invalid or contains values that are not allowed.'],
    'too-large': ['الملف كبير جداً (الحد 2 ميغابايت).', 'The file is too large (limit 2 MB).']
  };
  const dmsg = { text: '', ok: true };
  const sayData = (text, ok) => { dmsg.text = text; dmsg.ok = ok; const m = root && root.querySelector('#syDataMsg'); if (m) { m.textContent = text; m.className = 'sy-msg ' + (ok ? 'ok' : 'bad'); } };
  function dataPanel() {
    return `<section class="sy-panel sy-data" aria-labelledby="syDataH"><h3 id="syDataH">${X('بياناتي (نسخ احتياطي واستعادة ومسح)', 'My data (backup, restore and erase)')}</h3>
      <p class="sy-small">${X('تُحفظ إجاباتك وخطة مشروعك على هذا الجهاز فقط ولا تُرسل إلى أي جهة. يمكنك حفظ نسخة احتياطية بصيغة JSON، أو استعادتها لاحقاً (مثلاً على جهاز آخر)، أو مسح بيانات هذه الوحدة. لا تتأثر الوحدات الأخرى.', 'Your answers and business plan are saved on this device only and are never sent anywhere. You can save a JSON backup, restore it later (for example on another device), or erase this module’s data. Other modules are not affected.')}</p>
      <div class="sy-actions"><button type="button" class="sy-btn" data-act="syx-export">${X('تصدير نسخة احتياطية', 'Export backup')}</button>
        <button type="button" class="sy-btn" data-act="syx-import">${X('استعادة من نسخة احتياطية', 'Restore from backup')}</button>
        <button type="button" class="sy-btn sy-danger" data-act="syx-erase">${X('مسح بيانات هذه الوحدة', 'Erase this module’s data')}</button></div>
      <p id="syDataMsg" class="sy-msg ${dmsg.ok ? 'ok' : 'bad'}" role="status" aria-live="polite">${esc(dmsg.text)}</p></section>`;
  }
  function doExport() {
    if (!store.hasData()) return sayData(X('لا توجد بيانات مُدخلة بعد، فلا شيء لحفظه.', 'You have not entered any data yet, so there is nothing to back up.'), false);
    const blob = new Blob([store.exportJson()], { type: 'application/json' }); const l = document.createElement('a');
    l.href = URL.createObjectURL(blob); l.download = 'siyb-syb-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 1000);
    sayData(X('تم تصدير النسخة الاحتياطية.', 'Backup exported.'), true);
  }
  function doErase() {
    if (!window.confirm(X('سيُمسح كل ما أدخلته في وحدة «ابدأ مشروعك (SYB)» على هذا الجهاز (الإجابات وخطة المشروع والخطة التنفيذية) ولا يمكن التراجع. لن تتأثر الوحدات الأخرى. هل تريد المتابعة؟', 'Everything you entered in the Start Your Business (SYB) module on this device (answers, business plan and action plan) will be erased and this cannot be undone. Other modules are not affected. Do you want to continue?'))) return;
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
  /* ---------- pages ---------- */
  function renderHome() {
    const cards = D.SECTIONS.map((s) => `<button type="button" class="sy-card" data-act="syx-go" data-id="${s.id}" aria-label="${esc(secName(s))}">
      <span class="sy-card-top"><span class="sy-card-no">${s.no || s.icon}</span><span class="sy-card-icon" aria-hidden="true">${s.icon}</span></span>
      <span class="sy-card-title">${esc(T(s.title))}</span>
      <span class="sy-card-desc">${esc(s.topics.map(T).slice(0, 3).join(X('، ', ', ')))}…</span>${pill(s)}</button>`).join('');
    return `<h2>${X('ابدأ مشروعك (SYB)', 'Start Your Business (SYB)')}</h2>
      <p class="sy-lead">${X('تتبع هذه الوحدة تسلسل الدليل: المقدمة ثم ثلاثة عشر قسماً، من تقييم جاهزيتك وفكرة مشروعك إلى الخطة التنفيذية للبدء.', 'This module follows the manual: the Introduction and thirteen parts, from assessing your readiness and your business idea to the Action Plan for starting.')}</p>
      ${storageNote()}${prelim()}${edu()}${privacy()}
      <div class="sy-grid">${cards}</div>${dataPanel()}
      <section class="sy-panel" aria-labelledby="syFoundH"><h3 id="syFoundH">${X('المحتوى المتاح', 'Available content')}</h3>
        <p class="sy-small">${X('المراحل 1–8: المقدمة والأقسام I–XIII مع الأنشطة 1–34، وقسم كتيّب خطة المشروع، وصفحة «خطة المشروع المجمّعة» للطباعة أو الحفظ بصيغة PDF. والنسخ الاحتياطي والاستعادة والمسح في لوحة «بياناتي» أدناه.', 'Phases 1–8: the Introduction and Parts I–XIII with Activities 1–34, the Business Plan booklet section, and the “Compiled Business Plan” page for printing or saving as PDF. Backup, restore and erase are in the “My data” panel below.')}
        <button type="button" class="sy-linkbtn" data-welcome-tool="help">${X('المصدر والترخيص والترجمة: انظر المساعدة', 'Source, licence and translation: see Help')}</button></p></section>`;
  }
  const pager = (p, n, ar) => `<div class="sy-pager">${p ? `<button type="button" class="sy-btn" data-act="syx-go" data-id="${p.id}">${ar ? '→ ' : '← '}${esc(T(p.title))}</button>` : '<span></span>'}${n ? `<button type="button" class="sy-btn primary" data-act="syx-go" data-id="${n.id}">${esc(T(n.title))} ${ar ? '←' : '→'}</button>` : '<span></span>'}</div>`;
  /* ---------- Compiled Business Plan (booklet order) + print / PDF ---------- */
  const BPF = [
    ['0', B('الملخص التنفيذي', 'Executive summary'), 35], ['1', B('فكرة المشروع', 'Business idea'), 4],
    ['2.1', B('بحث السوق', 'Market research'), 6], ['2.2', B('خطة التسويق (المنتج)', 'Marketing Plan (Product)'), 9], ['2.3', B('خطة التسويق (السعر)', 'Marketing Plan (Price)'), 11],
    ['2.4', B('خطة التسويق (المكان)', 'Marketing Plan (Place)'), 12], ['2.5', B('خطة التسويق (الترويج)', 'Marketing Plan (Promotion)'), 13], ['2.6', B('خطة التسويق (الأشخاص)', 'Marketing Plan (People)'), 14],
    ['2.7', B('خطة التسويق (العملية)', 'Marketing Plan (Process)'), 15], ['2.8', B('خطة التسويق (الدليل المادي)', 'Marketing Plan (Physical Evidence)'), 16], ['3', B('تقدير المبيعات', 'Sales estimation'), 17],
    ['4', B('الهيكل التنظيمي والعاملون وتكاليفهم', 'Organization structure; Staff requirements and costs'), 18], ['5.1', B('الشكل القانوني للمشروع', 'Legal form of business'), 19], ['5.2', B('المسؤوليات القانونية والتأمين', 'Legal responsibilities and insurance'), 21],
    ['6', B('احتساب التكلفة', 'Costing'), 25], ['7', B('الخطط المالية: المبيعات والتكاليف والأرباح والتدفق النقدي', 'Financial plans: Sales, Cost, Profit and Cash Flow'), 26], ['7.4', B('خطة التدفق النقدي', 'Cash Flow Plan'), 27],
    ['8', B('رأس المال اللازم للبدء', 'Required start-up capital'), 30], ['9', B('مصادر رأس المال وجدول سداد القرض', 'Sources of start-up capital; Loan repayment schedule'), 32], ['A', B('الخطة التنفيذية', 'Action Plan'), 34]];
  function renderCompiled() {
    const nm = val('plan.exec.name');
    const secs = BPF.map((r) => { const a = ACTS()[r[2]]; if (!a) return '';
      const body = r[2] === 4 ? actA4(a) : renderParts({ parts: a.parts.filter((w) => !(w.w === 'p' || w.w === 'appnote' || w.w === 'ans')) });
      return `<section class="sy-bpsec"><h3 class="sy-bph"><bdi>${r[0] === 'A' ? '' : r[0] + '.'}</bdi> ${esc(T(r[1]))}</h3>${body}</section>`; }).join('');
    return `<div class="sy-bpf">
      <div class="sy-actions sy-noprint"><button type="button" class="sy-btn primary" data-act="syx-print">🖨 ${X('طباعة / حفظ بصيغة PDF', 'Print / Save as PDF')}</button></div>
      <p class="sy-small sy-noprint">${X('تجمع هذه الصفحة ما أدخلته في الأنشطة بترتيب كتيّب خطة المشروع. يمكنك التعديل هنا أو في الأنشطة نفسها. للحفظ بصيغة PDF اختر «حفظ بصيغة PDF» في نافذة الطباعة. تبقى بياناتك على هذا الجهاز.', 'This page gathers what you entered in the activities in the order of the Business Plan booklet. You can edit here or in the activities themselves. To save a PDF choose “Save as PDF” in the print window. Your data stays on this device.')}</p>
      <header class="sy-bpcover"><h2>${X('خطة المشروع', 'Business Plan')}</h2><p class="sy-bpname">${esc(nm || X('(اسم المشروع في الملخص التنفيذي)', '(business name: see Executive summary)'))}</p>
      <p class="sy-small">${X('أُعدّت بواسطة أدوات ورش SIYB الرقمية — ابدأ مشروعك (SYB). المنهجية: منظمة العمل الدولية.', 'Prepared with the SIYB Digital Workshop Tools — Start Your Business (SYB). Methodology: International Labour Organization.')}</p></header>${secs}</div>`;
  }
  function renderSection(id) {
    const s = byId(id); const ar = lang() === 'ar';
    const i = NAV.findIndex((x) => x.id === id); const p = NAV[i - 1], n = NAV[i + 1];
    const c = s.ready ? CONTENT()[id] : null;
    if (id === 'bpf') return `<div class="sy-actions sy-noprint"><button type="button" class="sy-btn" data-act="syx-go" data-id="home">${ar ? '→' : '←'} ${X('العودة إلى اللوحة', 'Back to overview')}</button></div><section class="sy-panel"><div class="sy-panel-head"><h2>${esc(secName(s))}</h2></div>${renderCompiled()}</section>${pager(p, n, ar)}`;
    const meta = s.acts ? `<p class="sy-meta"><strong>${X('الأنشطة: ', 'Activities: ')}</strong><bdi>${s.acts[0] === s.acts[1] ? s.acts[0] : s.acts[0] + '–' + s.acts[1]}</bdi></p>` : '';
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
  window.addEventListener('beforeprint', () => { if (root) root.querySelectorAll('.sy-bpf textarea').forEach((t) => { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }); });
  function mount(host) {
    host.innerHTML = '<div class="sy-root" id="sybRoot"></div>';
    root = host.querySelector('#sybRoot');
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b || !root.contains(b)) return;
      if (b.dataset.act === 'syx-go') open(b.dataset.id);
      else if (b.dataset.act === 'syx-print') { window.print(); }
      else if (b.dataset.act === 'syx-export') doExport();
      else if (b.dataset.act === 'syx-import') pickBackup();
      else if (b.dataset.act === 'syx-erase') doErase();
      else if (b.dataset.act === 'syx-addrow') { store.set(b.dataset.base + '.n', Number(b.dataset.n) + 1); touch(); render(true); }
    });
    root.addEventListener('input', (e) => {
      const f = e.target.closest && e.target.closest('[data-sy-path]'); if (!f) return;
      store.set(f.dataset.syPath, f.value); touch(); calc();
    });
    root.addEventListener('change', (e) => {
      const k = e.target.closest && e.target.closest('[data-sy-check]'); if (k) { store.set(k.dataset.syCheck, k.checked ? '1' : ''); touch(); return; }
      const r = e.target.closest && e.target.closest('[data-sy-radio]'); if (!r || !r.checked) return;
      store.set(r.dataset.syRadio, r.value); touch(); counts(); calc();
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
