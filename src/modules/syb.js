/* SYB (mode "syb") – Start Your Business: shell, overview, section rendering and Activities 1–4 (Phase 1).
   Introduction and Parts I–III are implemented; later parts are listed with their contents and arrive in later phases.
   Source / licence / translation notices live in Help (one link only). Scoped under .sy-root; all actions use the "syx-" prefix.
   Shares nothing with other modules (own store key siyb.syb.v1). */
(() => {
  'use strict';
  const D = window.SIYB_SYB_DATA;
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
  function renderActivity(n) {
    const a = ACTS()[n]; if (!a) return '';
    const body = n === 1 ? actA1(a) : n === 2 ? actA2(a) : n === 3 ? actA3(a) : actA4(a);
    return `<details class="sy-act" id="syAct${n}" data-n="${n}"${ui.openAct === n ? ' open' : ''}><summary><span class="sy-act-tag">${esc(T(a.label))}</span></summary>
      <div class="sy-act-body">${body}<p class="sy-small">${X('تُحفظ إجاباتك على هذا الجهاز فقط.', 'Your entries are saved on this device only.')}</p></div></details>`;
  }

  /* ---------- content blocks ---------- */
  const tbl = (b) => `<div class="sy-scroll"><table class="sy-tbl sy-tbl-g">${b.cap ? `<caption>${esc(T(b.cap))}</caption>` : ''}<thead><tr>${b.head.map((h) => `<th scope="col">${esc(T(h))}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(T(r[0]))}</th>${r.slice(1).map((c) => `<td>${esc(T(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const example = (b) => `<article class="sy-ex"><h4>${esc(T(b.name))}</h4><p>${esc(T(b.story))}</p><table class="sy-tbl sy-tbl-kv"><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(T(r[0]))}</th><td>${r[1].length > 1 ? `<ul class="sy-list">${li(r[1])}</ul>` : esc(T(r[1][0]))}</td></tr>`).join('')}</tbody></table></article>`;
  function renderBlock(b) {
    switch (b.t) {
      case 'h2': return `<h3 class="sy-h2">${esc(T(b.title))}</h3>`;
      case 'p': return `<p>${esc(T(b.x))}</p>`;
      case 'ul': return `<div class="sy-blk">${b.head ? `<p>${esc(T(b.head))}</p>` : ''}<ul class="sy-list">${li(b.items)}</ul></div>`;
      case 'note': return `<div class="sy-keynote"><p>${esc(T(b.x))}</p></div>`;
      case 'appnote': return `<p class="sy-appnote">${appTag()} ${esc(T(b.x))}</p>`;
      case 'sum': return `<section class="sy-summary" aria-label="${esc(X('الخلاصة', 'Summary'))}"><h3>${X('الخلاصة', 'Summary')}</h3>${b.lead ? `<p>${esc(T(b.lead))}</p>` : ''}<ul class="sy-list">${li(b.items)}</ul></section>`;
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
        <p class="sy-small">${X('المرحلة 1: المقدمة والأقسام I–III مع الأنشطة 1–4. باقي الأقسام وكتيّب خطة المشروع في المراحل التالية.', 'Phase 1: the Introduction and Parts I–III with Activities 1–4. The remaining parts and the Business Plan booklet follow in later phases.')}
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
    counts(); setHeading();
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
    });
    root.addEventListener('input', (e) => {
      const f = e.target.closest && e.target.closest('[data-sy-path]'); if (!f) return;
      store.set(f.dataset.syPath, f.value); touch();
    });
    root.addEventListener('change', (e) => {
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
