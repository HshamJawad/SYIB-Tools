/* IYB People and Productivity (mode "peopleproductivity") – Phase 1: module foundation, navigation shell and bilingual landing page.
   Section views show only the manual's table-of-contents structure and a "later phase" note. NO learning content, activities,
   assessments, templates or calculations yet (Phase 2+). Scoped under .pp-root; all actions use the "ppx-" prefix (never the add/remove action names used by Planning). Shares nothing with other modules. */
(() => {
  'use strict';
  const D = window.SIYB_PP_DATA;
  const store = window.SIYBPeopleProductivityStore;
  const $ = (id) => document.getElementById(id);
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (o && typeof o === 'object' ? (o[lang()] ?? '') : (o ?? ''));
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const NAV = [{ id: 'home', icon: '▥', no: '', title: D.B('لوحة العاملين والإنتاجية', 'People and Productivity overview') }].concat(D.SECTIONS);
  const byId = (id) => NAV.find((s) => s.id === id) || NAV[0];
  let root = null; let currentId = null;

  const later = (s) => X('المحتوى في المرحلة ' + s.phase + ' من التطوير', 'Content arrives in development phase ' + s.phase);
  const pill = (s) => `<span class="pp-status">${esc(later(s))}</span>`;
  const appTag = () => `<span class="pp-apptag">${X('إرشاد التطبيق', 'Application guidance')}</span>`;

  const creditLine = () => `<p class="pp-small pp-credit-line" role="note">${X('المصدر: منظمة العمل الدولية (ILO)، رخصة CC BY-SA 3.0 IGO. هذا تكييف لا يحظى بتأييد المنظمة، وترجمته غير رسمية. ', 'Source: International Labour Office (ILO), CC BY-SA 3.0 IGO. This adaptation is not endorsed by the ILO and its translation is not official. ')}<button type="button" class="pp-linkbtn" data-welcome-tool="help">${X('التفاصيل في المساعدة ← المصدر والترخيص', 'Details in Help → Source and licence')}</button></p>`;
  const credit = () => `<section class="pp-panel pp-credit" aria-labelledby="ppCreditH"><h3 id="ppCreditH">${X('المصدر والترخيص', 'Source and licence')}</h3>
    <p>${X('المصدر: منظمة العمل الدولية (ILO)، «حسّن مشروعك (IYB): العاملون والإنتاجية»، 2015، ويُوزَّع بموجب رخصة CC BY-SA 3.0 IGO. تُنسب الأفكار والمنهجية إلى المنظمة، وتسري رخصة المشاركة بالمثل على أي تكييف للمحتوى المرخّص.', 'Source: International Labour Office (ILO), “Improve Your Business (IYB): People and Productivity”, 2015, distributed under the CC BY-SA 3.0 IGO licence. The ideas and methodology are credited to the ILO; the ShareAlike requirement applies to any adaptation of the licensed content.')}</p>
    <p>${X('هذا تكييف لعمل أصلي أصدره مكتب العمل الدولي (ILO). المسؤولية عن الآراء الواردة في هذا التكييف تقع على عاتق مؤلفيه وحدهم، ولا يحظى بتأييد منظمة العمل الدولية.', 'This is an adaptation of an original work by the International Labour Office (ILO). Responsibility for the views and opinions expressed in the adaptation rests solely with the author or authors of the adaptation and are not endorsed by the ILO.')}</p>
    <p>${X('هذه الترجمة لم يُعدّها مكتب العمل الدولي (ILO) ولا تُعدّ ترجمة رسمية له، والمنظمة غير مسؤولة عن محتوى هذه الترجمة أو دقتها.', 'This translation was not created by the International Labour Office (ILO) and should not be considered an official ILO translation. The ILO is not responsible for the content or accuracy of this translation.')}</p>
    <p>${X('بحسب شروط الترخيص، لا يجوز للتكييفات التي لا تؤيدها وحدة المنشآت الصغيرة والمتوسطة (SME Unit) في المنظمة استخدام اسم برنامج SIYB وشعاره. لذلك لا تستخدم هذه الوحدة شعار SIYB ولا شعار المنظمة، ويبقى عنوانها «العاملون والإنتاجية».', 'Under the licence terms, adaptations not endorsed by the SME Unit of the ILO cannot use the SIYB brand name and logo. This module therefore uses neither the SIYB logo nor the ILO emblem, and its title remains “People and Productivity”.')}</p>
    <p class="pp-small">${X('لا يعني ذلك أي تأييد رسمي من المنظمة.', 'Nothing here implies official endorsement.')}</p></section>`;
  const prelim = () => `<div class="pp-notice" role="note">${appTag()} ${X('الترجمة العربية في هذه الوحدة <strong>ترجمة أولية</strong> بالعربية الفصحى أعدّها مطوّر الأداة عن النص الإنجليزي الرسمي، وتحتاج إلى مراجعة لغوية ومهنية قبل الاعتماد. النص الإنجليزي هو المرجع الوحيد.', 'The Arabic text in this module is a <strong>preliminary translation</strong> into formal Arabic prepared by the tool developer from the official English manual and needs linguistic and professional review before it is adopted. The English text is the sole authority.')}</div>`;
  const edu = () => `<div class="pp-notice" role="note">${appTag()} ${X('هذه الوحدة أداة تعليمية لإدارة العاملين وتحسين الإنتاجية، ولا تقدّم استشارة قانونية. تختلف قوانين العمل من بلد إلى آخر.', 'This module is an educational tool for managing people and improving productivity. It gives no legal advice. Employment laws differ from country to country.')}</div>`;
  const privacy = () => `<div class="pp-notice" role="note">${appTag()} ${X('تُحفظ إجاباتك على هذا الجهاز فقط. لا تكتب أسماء أشخاص ولا بيانات صحية أو شخصية في حقول الأنشطة.', 'Your entries are kept on this device only. Do not type people’s names or personal or health details into activity fields.')}</div>`;
  const storageNote = () => (store.status().available ? '' : `<div class="pp-notice warn" role="alert">${X('تعذّر الحفظ الدائم على هذا الجهاز؛ تُحفظ بياناتك في الذاكرة المؤقتة لهذه الجلسة فقط.', 'Persistent storage is unavailable on this device; your data is kept in temporary memory for this session only.')}</div>`);

  function buildNav() {
    const nav = document.querySelector('[data-nav-group="peopleproductivity"]'); if (!nav) return;
    const act = document.body.classList.contains('mode-peopleproductivity');
    nav.innerHTML = NAV.map((s) => {
      const on = act && s.id === currentId;
      return `<button type="button" class="global-nav-item${on ? ' active' : ''}" data-nav-item="peopleproductivity-${s.id}" data-section="${s.id}"${on ? ' aria-current="page"' : ''}><span class="global-nav-icon">${s.icon}</span><span class="global-nav-label">${s.no ? `<bdi class="pp-nav-no">${s.no}</bdi> ` : ''}${esc(T(s.title))}</span><span class="global-nav-current"></span></button>`;
    }).join('');
  }
  function setHeading() {
    const t = $('workspaceTitle'), d = $('workspaceDescription'), n = $('workspaceBadgeNumber'), l = $('workspaceBadgeLabel');
    if (t) t.textContent = X('العاملون والإنتاجية (IYB)', 'People and Productivity (IYB)');
    if (d) d.textContent = X('تسعة أجزاء تبيّن كيف يؤثر العاملون ومكان العمل والعلاقات في إنتاجية مشروعك', 'Nine parts showing how people, the workplace and relationships affect the productivity of your business');
    if (n) n.textContent = 'PP';
    if (l) l.textContent = X('حسّن مشروعك · العاملون والإنتاجية', 'Improve Your Business · People and Productivity');
  }

  function renderHome() {
    const cards = D.SECTIONS.map((s) => `<button type="button" class="pp-card" data-act="ppx-go" data-id="${s.id}" aria-label="${esc((s.no ? s.no + ' · ' : '') + T(s.title))}">
      <span class="pp-card-top"><span class="pp-card-no">${s.no || s.icon}</span><span class="pp-card-icon" aria-hidden="true">${s.icon}</span></span>
      <span class="pp-card-title">${esc(T(s.title))}</span>
      <span class="pp-card-desc">${esc(s.topics.map(T).slice(0, 3).join(X('، ', ', ')))}…</span>
      ${pill(s)}</button>`).join('');
    return `<h2>${X('العاملون والإنتاجية — حسّن مشروعك (IYB)', 'People and Productivity — Improve Your Business (IYB)')}</h2>
      <p class="pp-lead">${X('تتبع هذه الوحدة تسلسل الدليل: المقدمة، ثم تسعة أجزاء، ثم مواد الختام (هل تستطيع المساعدة؟ وخطة العمل والإجابات والمفردات).', 'This module follows the manual’s sequence: the introduction, nine parts, then the end matter (Can You Help?, Action Plan, Answers and Useful business words).')} ${appTag()}</p>
      ${storageNote()}${prelim()}${edu()}${privacy()}
      <div class="pp-grid">${cards}</div>
      <section class="pp-panel" aria-labelledby="ppFoundH"><h3 id="ppFoundH">${X('حالة التطوير', 'Development status')}</h3>
        <p class="pp-small">${X('هذه هي المرحلة الأولى: هيكل الوحدة والتنقل والمصدر والترخيص فقط. المحتوى التعليمي والأنشطة (53) والتقييمات (9) والقوالب تُضاف في المراحل التالية بعد مراجعتك.', 'This is the first phase: the module structure, navigation and the source and licence only. The learning content, the 53 activities, the 9 assessments and the templates are added in later phases after your review.')}</p></section>
      ${credit()}`;
  }

  const pager = (p, n, ar) => `<div class="pp-pager">${p ? `<button type="button" class="pp-btn" data-act="ppx-go" data-id="${p.id}">${ar ? '→ ' : '← '}${esc(T(p.title))}</button>` : '<span></span>'}${n ? `<button type="button" class="pp-btn primary" data-act="ppx-go" data-id="${n.id}">${esc(T(n.title))} ${ar ? '←' : '→'}</button>` : '<span></span>'}</div>`;
  function renderSection(id) {
    const s = byId(id); const ar = lang() === 'ar';
    const i = NAV.findIndex((x) => x.id === id); const p = NAV[i - 1], n = NAV[i + 1];
    const meta = s.acts ? `<p class="pp-meta"><strong>${X('الأنشطة: ', 'Activities: ')}</strong><bdi>${s.acts[0]}–${s.acts[1]}</bdi> · <strong>${X('التقييم: ', 'Assessment: ')}</strong><bdi>${esc(s.assessment)}</bdi></p>` : '';
    const body = `<p class="pp-cov"><strong>${X('محتويات الدليل (حسب الفهرس): ', 'Manual contents (per its table of contents): ')}</strong></p>
      <ul class="pp-topics">${s.topics.map((t) => `<li>${esc(T(t))}</li>`).join('')}</ul>${meta}
      <div class="pp-placeholder">${X('المحتوى التعليمي والأنشطة والتقييمات والقوالب لم تُضَف بعد؛ تُنفَّذ في المرحلة ' + s.phase + ' بعد مراجعتك.', 'The learning content, activities, assessments and templates are not included yet; they are implemented in phase ' + s.phase + ' after your review.')}</div>`;
    return `<div class="pp-actions"><button type="button" class="pp-btn" data-act="ppx-go" data-id="home">${ar ? '→' : '←'} ${X('العودة إلى اللوحة', 'Back to overview')}</button></div>
      <section class="pp-panel"><div class="pp-panel-head">${s.no ? `<span class="pp-card-no">${s.no}</span>` : ''}<h2>${esc((s.no ? X('الجزء ', 'Part ') + s.no + ': ' : '') + T(s.title))}</h2>${pill(s)}</div>${body}</section>
      ${creditLine()}${pager(p, n, ar)}`;
  }

  function render(keepScroll) {
    if (!root) return;
    const s = byId(currentId); const y = window.scrollY;
    store.flush();
    root.innerHTML = s.id === 'home' ? renderHome() : renderSection(s.id);
    setHeading();
    if (window.SIYBRefreshLocaleDigits) window.SIYBRefreshLocaleDigits(root);
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }
  function open(id) {
    currentId = byId(id).id;
    store.set('lastSection', currentId);
    document.querySelectorAll('[data-nav-item^="peopleproductivity-"]').forEach((b) => {
      const a = b.dataset.navItem === 'peopleproductivity-' + currentId;
      b.classList.toggle('active', a);
      if (a) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    render(false);
  }
  function mount(host) {
    host.innerHTML = '<div class="pp-root" id="ppRoot"></div>';
    root = host.querySelector('#ppRoot');
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b || !root.contains(b)) return;
      if (b.dataset.act === 'ppx-go') open(b.dataset.id);
    });
    if (!currentId) { const last = store.get('lastSection', 'home'); currentId = NAV.some((s) => s.id === last) ? last : 'home'; }
    buildNav();
    open(currentId);
  }
  window.SIYBPeopleProductivity = { mount, open, current: () => currentId, refresh: () => { buildNav(); render(true); }, sections: NAV.map((s) => s.id) };
  window.addEventListener('siyb:languagechange', () => {
    if (!root) return;
    if (document.body.classList.contains('mode-peopleproductivity')) window.SIYBPeopleProductivity.refresh(); else buildNav();
  });
})();
