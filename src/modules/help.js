/* SIYB Tools - Help (mode "help"): a sidebar entry that collects shared information cards.
   Card 1: Source and licence (one place instead of repeating it on every tab). Future cards: add an entry to CARDS.
   Stores nothing (no localStorage, no learner data). Scoped under .hp-root; shares no code with other modules. */
(() => {
  'use strict';
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (o && typeof o === 'object' ? (o[lang()] ?? '') : (o ?? ''));
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const B = (ar, en) => ({ ar, en });
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LICENCE_URL = 'https://creativecommons.org/licenses/by-sa/3.0/igo/';

  /* Modules built on ILO manuals (names as in each module's own attribution). */
  const SOURCES = [
    { mod: B('توليد فكرة مشروعك (GYB)', 'Generate Your Business Idea (GYB)'), work: 'Generate Your Business Idea (GYB)', year: '2015' },
    { mod: B('التسويق (IYB)', 'Marketing (IYB)'), work: 'Improve Your Business (IYB) – Marketing', year: '2015' },
    { mod: B('التخطيط لمشروعك (IYB)', 'Planning for Your Business (IYB)'), work: 'Improve Your Business (IYB): Planning for Your Business', year: '2015' },
    { mod: B('مسك السجلات (IYB)', 'Record Keeping (IYB)'), work: 'Improve Your Business (IYB): Record Keeping', year: '2015' },
    { mod: B('العاملون والإنتاجية (IYB)', 'People and Productivity (IYB)'), work: 'Improve Your Business (IYB): People and Productivity', year: '2015' },
    { mod: B('ابدأ مشروعك (SYB)', 'Start Your Business (SYB)'), work: 'Start Your Business (SYB)', year: '2015' }
  ];

  const sourcesCard = () => `<section class="hp-card" aria-labelledby="hpSrcH"><h3 id="hpSrcH">${X('المصدر والترخيص', 'Source and licence')}</h3>
    <p>${X('تستند وحدات هذه الأداة إلى أدلة منظمة العمل الدولية (ILO) في سلسلة «ابدأ وحسّن مشروعك». المصدر: <bdi translate="no" lang="en">International Labour Office (ILO)</bdi>، ويُوزَّع النص الأصلي بموجب رخصة المشاع الإبداعي «نسب المصنف – الترخيص بالمثل 3.0 IGO» (CC BY-SA 3.0 IGO). تُنسب الأفكار والمنهجية إلى المنظمة، وتسري رخصة المشاركة بالمثل على أي تكييف للمحتوى المرخّص.', 'The modules of this tool are based on International Labour Office (ILO) manuals of the Start and Improve Your Business series. Source: International Labour Office (ILO). The original text is distributed under the Creative Commons Attribution-ShareAlike 3.0 IGO licence (CC BY-SA 3.0 IGO). The ideas and methodology are credited to the ILO; the ShareAlike requirement applies to any adaptation of the licensed content.')}</p>
    <p><a href="${LICENCE_URL}" target="_blank" rel="noopener noreferrer" dir="ltr">${LICENCE_URL}</a></p>
    <h4>${X('الأعمال الأصلية', 'Original works')}</h4>
    <div class="hp-tablewrap" role="region" tabindex="0" aria-label="${esc(X('الأعمال الأصلية', 'Original works'))}"><table class="hp-table"><caption class="hp-sr">${X('الوحدات والأعمال الأصلية', 'Modules and original works')}</caption><thead><tr><th scope="col">${X('الوحدة', 'Module')}</th><th scope="col">${X('العمل الأصلي', 'Original work')}</th><th scope="col">${X('السنة', 'Year')}</th></tr></thead><tbody>${SOURCES.map((s) => `<tr><th scope="row">${esc(T(s.mod))}</th><td dir="ltr" lang="en" translate="no">${esc(s.work)}, ILO</td><td><bdi>${s.year}</bdi></td></tr>`).join('')}</tbody></table></div>
    <h4>${X('التكييف والترجمة', 'Adaptation and translation')}</h4>
    <p class="hp-quote" dir="ltr" lang="en" translate="no">This is an adaptation of an original work by the International Labour Office (ILO). Responsibility for the views and opinions expressed in the adaptation rests solely with the author or authors of the adaptation and are not endorsed by the ILO.</p>
    <p class="hp-quote" dir="ltr" lang="en" translate="no">This translation was not created by the International Labour Office (ILO) and should not be considered an official ILO translation. The ILO is not responsible for the content or accuracy of this translation.</p>
    ${lang() === 'ar' ? `<p>${X('هذا تكييف لعمل أصلي أصدره مكتب العمل الدولي (ILO). المسؤولية عن الآراء الواردة في هذا التكييف تقع على عاتق مؤلفيه وحدهم، ولا يحظى بتأييد منظمة العمل الدولية.', '')}</p><p>${X('هذه الترجمة لم يُعدّها مكتب العمل الدولي (ILO) ولا تُعدّ ترجمة رسمية له، والمنظمة غير مسؤولة عن محتوى هذه الترجمة أو دقتها.', '')}</p><p>${X('النصوص العربية في هذه الأداة ترجمة أولية أعدّها مطوّر الأداة عن النصوص الإنجليزية الرسمية، وتحتاج إلى مراجعة لغوية ومهنية قبل الاعتماد.', '')}</p>` : ''}
    <h4>${X('النص العربي لوحدة SYB', 'Arabic text of the SYB module')}</h4>
    <p>${X('يستند النص العربي لوحدة «ابدأ مشروعك (SYB)» إلى الإصدار العربي الرسمي: <bdi translate="no" lang="en">Start Your Business (SYB) Training Manual – Arabic edition, ILO Regional Office for Arab States, Beirut, 2020</bdi> (رخصة CC BY-SA 3.0 IGO). ما لا مقابل له في الإصدار العربي (لأن ترتيب الأقسام يختلف عن الدليل الإنجليزي 2015) ترجمة أولية أجريت في هذه الأداة، ولم تصدر عن منظمة العمل الدولية.', 'The Arabic text of the Start Your Business (SYB) module is based on the official Arabic edition: Start Your Business (SYB) Training Manual – Arabic edition, ILO Regional Office for Arab States, Beirut, 2020 (CC BY-SA 3.0 IGO). Content with no counterpart in that edition (its section order differs from the English manual of 2015) is a preliminary translation made in this tool and was not created by the ILO.')}</p>
    <h4>${X('وحدة وسّع عملك (EYB)', 'Expand Your Business (EYB) module')}</h4>
    <p>${X('تستند هذه الوحدة إلى <bdi translate="no" lang="en">Expand Your Business: A training manual</bdi> (منظمة العمل الدولية، 2012؛ نُشر أول مرة 2007). حقوق الدليل © منظمة العمل الدولية 2012، وهو <strong>غير مرخّص برخصة المشاع الإبداعي</strong> التي تسري على الأدلة الأخرى أعلاه؛ تسمح المنظمة بنقل مقتطفات قصيرة مع ذكر المصدر، وطلبات الاستنساخ والترجمة تُوجَّه إلى منشورات المنظمة (<bdi dir="ltr">pubdroit@ilo.org</bdi>). ما تعرضه الوحدة <strong>ملخّص تعليمي موجز بصياغة خاصة بالتطبيق</strong> مع تمارين، وليس نسخة من الدليل. النص العربي <strong>ترجمة أولية غير رسمية</strong> لم تراجعها المنظمة. للاطلاع على الدليل الكامل ارجع إلى منشورات المنظمة.', 'This module is based on <bdi translate="no" lang="en">Expand Your Business: A training manual</bdi> (International Labour Organization, 2012; first published 2007). The manual is © International Labour Organization 2012 and is <strong>not under the Creative Commons licence</strong> that applies to the other manuals above; the ILO allows short excerpts to be reproduced with the source indicated, and requests for reproduction or translation go to ILO Publications (<bdi dir="ltr">pubdroit@ilo.org</bdi>). What the module shows is a <strong>condensed learning summary worded for this application</strong>, with exercises; it is not a copy of the manual. The Arabic text is an <strong>unofficial preliminary translation</strong> not reviewed by the ILO. For the full manual refer to ILO Publications.')}</p>
    <h4>${X('الشعارات والعلامة التجارية', 'Logos and brand')}</h4>
    <p>${X('لا يُستخدم شعار منظمة العمل الدولية ولا شعار SIYB في هذه الأداة، ولا يعني ذلك أي تأييد رسمي. التكييفات التي لا تحظى بتأييد وحدة المنشآت الصغيرة والمتوسطة في المنظمة لا يجوز أن تستخدم اسم SIYB التجاري وشعاره.', 'The ILO emblem and the SIYB logo are not used in this tool, and nothing here implies official endorsement. Adaptations not endorsed by the SME Unit of the ILO cannot use the SIYB brand name and logo.')}</p></section>`;

  /* To add a card later: append { id, icon, title, desc, render } here; the sidebar sub-menu and page are built from this list. */
  const CARDS = [{ id: 'sources', icon: '§', title: B('المصدر والترخيص', 'Source and licence'), desc: B('مصدر المحتوى والترخيص وإخلاءات المسؤولية', 'Content source, licence and disclaimers'), render: sourcesCard }];
  const NAV = CARDS;
  const byId = (id) => NAV.find((c) => c.id === id) || NAV[0];
  let root = null; let currentId = null;

  function buildNav() {
    const nav = document.querySelector('[data-nav-group="help"]'); if (!nav) return;
    const act = document.body.classList.contains('mode-help');
    nav.innerHTML = NAV.map((c) => { const on = act && c.id === currentId;
      return `<button type="button" class="global-nav-item${on ? ' active' : ''}" data-nav-item="help-${c.id}" data-section="${c.id}"${on ? ' aria-current="page"' : ''}><span class="global-nav-icon">${c.icon}</span><span class="global-nav-label">${esc(T(c.title))}</span><span class="global-nav-current"></span></button>`; }).join('');
  }
  function setHeading() {
    const t = document.getElementById('workspaceTitle'), d = document.getElementById('workspaceDescription'), n = document.getElementById('workspaceBadgeNumber'), l = document.getElementById('workspaceBadgeLabel');
    if (t) t.textContent = X('المساعدة', 'Help');
    if (d) d.textContent = X('معلومات مشتركة عن الأداة: المصدر والترخيص وغيرها', 'Shared information about the tool: source and licence and more');
    if (n) n.textContent = '?';
    if (l) l.textContent = X('المساعدة', 'Help');
  }
  function render() {
    if (!root) return; const c = byId(currentId);
    root.innerHTML = `<h2 class="hp-sr">${esc(T(c.title))}</h2>${c.render()}`;
    setHeading();
    if (window.SIYBRefreshLocaleDigits) window.SIYBRefreshLocaleDigits(root);
  }
  function open(id) { currentId = byId(id).id; buildNav(); render(); window.scrollTo(0, 0); }
  function mount(host) {
    host.innerHTML = '<div class="hp-root" id="helpRoot"></div>'; root = host.querySelector('#helpRoot');
    if (!currentId) currentId = NAV[0].id; buildNav(); open(currentId);
  }
  window.SIYBHelp = { mount, open, current: () => currentId, refresh: () => { buildNav(); render(); }, sections: NAV.map((c) => c.id) };
  window.addEventListener('siyb:languagechange', () => { if (!root) return; if (document.body.classList.contains('mode-help')) window.SIYBHelp.refresh(); else buildNav(); });
})();
