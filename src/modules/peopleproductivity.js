/* IYB People and Productivity (mode "peopleproductivity") – Phase 2: Introduction, Parts I–II (Activities 1–7, Assessments 1–2) on top of the Phase 1 shell.
   All parts (Introduction, I–IX and the end matter) are implemented; Phase 8 adds backup/restore/erase. No calculators, graph builders or chart tools.
   Source / licence / translation notices live in Help (one link only). Scoped under .pp-root; all actions use the "ppx-" prefix. Shares nothing with other modules. */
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
  const appTag = () => `<span class="pp-apptag">${X('إرشاد التطبيق', 'Application guidance')}</span>`;

  const prelim = () => `<div class="pp-notice" role="note">${appTag()} ${X('الترجمة العربية في هذه الوحدة <strong>ترجمة أولية</strong> بالعربية الفصحى أعدّها مطوّر الأداة عن النص الإنجليزي الرسمي، وتحتاج إلى مراجعة لغوية ومهنية قبل الاعتماد. النص الإنجليزي هو المرجع الوحيد.', 'The Arabic text in this module is a <strong>preliminary translation</strong> into formal Arabic prepared by the tool developer from the official English manual and needs linguistic and professional review before it is adopted. The English text is the sole authority.')}</div>`;
  const edu = () => `<div class="pp-notice" role="note">${appTag()} ${X('هذه الوحدة أداة تعليمية لإدارة العاملين وتحسين الإنتاجية، ولا تقدّم استشارة قانونية. تختلف قوانين العمل من بلد إلى آخر.', 'This module is an educational tool for managing people and improving productivity. It gives no legal advice. Employment laws differ from country to country.')}</div>`;
  const privacy = () => `<div class="pp-notice" role="note">${appTag()} ${X('تُحفظ إجاباتك على هذا الجهاز فقط. لا تكتب أسماء أشخاص ولا بيانات صحية أو شخصية في حقول الأنشطة.', 'Your entries are kept on this device only. Do not type people’s names or personal or health details into activity fields.')}</div>`;
  const sensitiveNote = () => `<div class="pp-notice pp-privacy" role="note">${appTag()} ${X('تذكير بالخصوصية: تبقى إجابتك على هذا الجهاز فقط. لا تكتب أسماء حقيقية أو معلومات تعرّف بموظفين، ولا معلومات طبية شخصية. أجب بعبارات عامة.', 'Privacy reminder: your answer stays on this device only. Do not enter real names or identifiable employee information, and do not enter personal medical information. Answer in general terms.')}</div>`;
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

  /* ---------- in-memory UI state (never persisted) ---------- */
  const ui = { openAct: null, revealed: {}, msg: {} };
  const CONTENT = () => window.SIYB_PP_CONTENT || {};
  const ACTS = () => (window.SIYB_PP_ACTIVITIES || { A: {} }).A;
  const ASSESS = () => (window.SIYB_PP_ASSESSMENTS || { S: {} }).S;
  const ref = (r) => (r ? `<span class="pp-ref">${X('ص.', 'p.')} <bdi>${esc(r[0])}</bdi> · PDF <bdi>${esc(r[1])}</bdi></span>` : '');
  const nm = (n) => `<bdi translate="no" dir="ltr">${esc(n)}</bdi>`;
  const lines = (x) => esc(T(x)).replace(/\n/g, '<br>');

  function pill(s) {
    return s.ready ? `<span class="pp-status ready">${X('متاح', 'Available')}</span>` : `<span class="pp-status">${esc(later(s))}</span>`;
  }

  function field(path, label, rows, id) {
    const v = store.get('activities.' + path, '');
    return `<label class="pp-field"><textarea class="pp-input" translate="no" data-user-text rows="${rows || 3}" data-pp-field="${esc(path)}" id="${id}" aria-label="${esc(label ? T(label) : X('إجابتك', 'Your answer'))}">${esc(v)}</textarea></label>`;
  }
  const staticTable = (b) => {
    if (b.cls !== 'a2') return '';
    const rows = b.rows; let out = `<thead><tr><th scope="col" colspan="2">${X('المشروع', 'Business')}</th><th scope="col"><bdi translate="no">A</bdi></th><th scope="col"><bdi translate="no">B</bdi></th></tr></thead><tbody>`;
    rows.forEach((r, i) => {
      if (r[0] !== '' && r[1] === '') { out += `<tr><th scope="row" colspan="2">${esc(T(r[0]))}</th><td dir="ltr">${esc(r[2])}</td><td dir="ltr">${esc(r[3])}</td></tr>`; return; }
      let span = 1; if (r[0] !== '') { while (rows[i + span] && rows[i + span][0] === '') span++; }
      out += `<tr>${r[0] !== '' ? `<th scope="rowgroup" rowspan="${span}">${esc(T(r[0]))}</th>` : ''}<th scope="row">${esc(T(r[1]))}</th><td dir="ltr">${esc(r[2])}</td><td dir="ltr">${esc(r[3])}</td></tr>`;
    });
    return `<div class="pp-scroll"><table class="pp-tbl pp-tbl-a2">${out}</tbody></table></div>`;
  };
  const a5head = () => `<thead><tr><th scope="col">${X('المشكلات', 'Problems')}</th><th scope="col">${X('كيف يمكن التحسين؟', 'How to improve?')}</th><th scope="col">${X('مؤشرات الإنتاجية', 'Productivity indicators')}</th></tr></thead>`;
  const cell = (c) => {
    if (c && c.ol) return `<ol class="pp-list">${c.ol.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ol>`;
    if (c && c.ul) return `<ul class="pp-list">${c.ul.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul>`;
    if (typeof c === 'string') return `<bdi dir="ltr">${esc(c)}</bdi>`;
    return esc(T(c)).replace(/\n/g, '<br>');
  };
  const genTable = (b) => `<div class="pp-scroll"><table class="pp-tbl pp-tbl-${b.cls || 'g'}"><thead><tr>${b.head.map((h) => `<th scope="col">${esc(T(h))}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr><th scope="row">${cell(r[0])}</th>${r.slice(1).map((c) => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const kvTable = (b) => `${b.ref ? ref(b.ref) : ''}<table class="pp-tbl pp-tbl-kv">${b.title ? `<caption>${esc(T(b.title))}</caption>` : ''}<tbody>${b.rows.map((r) => `<tr><th scope="row" data-label="">${cell(r[0])}</th><td>${cell(r[1])}</td></tr>`).join('')}</tbody></table>`;
  const treeNode = (n) => `<li><span class="pp-node">${typeof n.name === 'string' ? nm(n.name) : esc(T(n.name))}</span>${n.kids ? `<ul>${n.kids.map(treeNode).join('')}</ul>` : ''}</li>`;
  const treeBlock = (b) => `<figure class="pp-tree">${b.cap ? `<figcaption>${esc(T(b.cap))} ${b.ref ? ref(b.ref) : ''}</figcaption>` : ''}<ul class="pp-tree-root">${treeNode(b.tree)}</ul>${b.note ? `<p class="pp-small">${esc(T(b.note))}</p>` : ''}</figure>`;
  const formBlock = (b) => `<div class="pp-form">${b.items.map((it) => `<div class="pp-formrow"><label class="pp-fieldlabel" for="ppf-${b.id}-${it.k}">${esc(T(it.label))}</label>${field(b.id + '.' + it.k, it.label, it.rows, 'ppf-' + b.id + '-' + it.k)}</div>`).join('')}</div>`;
  function actBlock(b, n) {
    const a = ACTS()[n];
    if (b.t === 'privacy') return sensitiveNote();
    if (b.t === 'p') return `<p>${esc(T(b.x))}</p>`;
    if (b.t === 'ul') return `${b.head ? `<p>${esc(T(b.head))}</p>` : ''}<ul class="pp-list">${b.items.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul>`;
    if (b.t === 'ol') return `${b.head ? `<p>${esc(T(b.head))}</p>` : ''}<ol class="pp-list">${b.items.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ol>`;
    if (b.t === 'field') return `${b.q ? `<p class="pp-q">${esc(T(b.q))}</p>` : ''}${field(b.id, b.q, b.rows, 'ppf-' + b.id.replace(/\./g, '-'))}`;
    if (b.t === 'plan') return `<div class="pp-plan" role="group" aria-label="${esc(X('خطة العمل', 'Action plan'))}">${PLAN_COLS.map((c) => `<div class="pp-plan-col"><label class="pp-fieldlabel" for="ppf-ap-${c[0]}">${esc(X(c[1], c[2]))}</label>${field('ap.' + c[0], X(c[1], c[2]), 6, 'ppf-ap-' + c[0])}</div>`).join('')}</div>`;
    if (b.t === 'appnote') return `<p class="pp-appnote">${appTag()} ${esc(T(b.x))}</p>`;
    if (b.t === 'data6') {
      return `<div class="pp-scroll"><table class="pp-tbl pp-tbl-data"><thead><tr><th scope="col">${X('الأسبوع', 'Week')}</th>${a.weeks.map((_, i) => `<th scope="col">${i + 1}</th>`).join('')}</tr></thead><tbody>
        <tr><th scope="row">${X('عدد الأرغفة لكل كيس دقيق', 'The number of loaves per bag of flour')}</th>${a.weeks.map((v) => `<td>${v}</td>`).join('')}</tr>
        <tr><th scope="row">${X('عدد ساعات تعطل الأفران', 'The number of hours the ovens are idle')}</th>${a.idle.map((v) => `<td>${v}</td>`).join('')}</tr></tbody></table></div>`;
    }
    if (b.t === 'a5') {
      return `<table class="pp-tbl pp-tbl-a5">${a5head()}<tbody>${a.rows5.map((r, i) => `<tr><th scope="row" data-label="${esc(X('المشكلات', 'Problems'))}">${esc(T(r[0]))}</th>
        <td data-label="${esc(X('كيف يمكن التحسين؟', 'How to improve?'))}">${field('a5.r' + (i + 1) + '.how', X('كيف يمكن التحسين؟ – الصف ' + (i + 1), 'How to improve? – row ' + (i + 1)), 3, 'ppf-a5-' + (i + 1) + '-how')}</td>
        <td data-label="${esc(X('مؤشرات الإنتاجية', 'Productivity indicators'))}">${field('a5.r' + (i + 1) + '.ind', X('مؤشرات الإنتاجية – الصف ' + (i + 1), 'Productivity indicators – row ' + (i + 1)), 3, 'ppf-a5-' + (i + 1) + '-ind')}</td></tr>`).join('')}</tbody></table>`;
    }
    if (b.t === 'form') return formBlock(b);
    if (b.t === 'tree') return treeBlock(b);
    if (b.t === 'kv') return kvTable(b);
    if (b.t === 'table') return b.cls === 'a2' ? staticTable(b) : genTable(b);
    if (b.t === 'a5ans') {
      return `<table class="pp-tbl pp-tbl-a5ans">${a5head()}<tbody>${a.rows5.map((r) => `<tr><th scope="row" data-label="${esc(X('المشكلات', 'Problems'))}">${esc(T(r[0]))}</th>
        <td data-label="${esc(X('كيف يمكن التحسين؟', 'How to improve?'))}"><ul class="pp-list">${r[1].map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul></td>
        <td data-label="${esc(X('مؤشرات الإنتاجية', 'Productivity indicators'))}"><ul class="pp-list">${r[2].map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul></td></tr>`).join('')}</tbody></table>`;
    }
    return '';
  }
  /* ---- Phase 7: print / PDF of the three source-based templates only (job description, employment agreement, Action Plan) ---- */
  const PLAN_COLS = [['what', 'ما المشكلة؟ (WHAT)', 'WHAT is the problem?'], ['how', 'كيف تحلها؟ (HOW)', 'HOW do you solve the problem?'], ['who', 'من سيحلها؟ (WHO)', 'WHO will solve the problem?'], ['when', 'متى ستُحل؟ (WHEN)', 'WHEN will the problem be solved?']];
  const PRINT_TPL = { 13: 'jd', 15: 'ea', 107: 'ap' };
  const PRINT_TITLE = { jd: ['الوصف الوظيفي', 'JOB DESCRIPTION'], ea: ['اتفاق العمل', 'EMPLOYMENT AGREEMENT'], ap: ['خطة العمل', 'Action plan'] };
  const val = (path) => String(store.get('activities.' + path, '') || '');
  const printVal = (v) => `<td class="pp-print-val" translate="no" data-user-text dir="auto">${esc(v)}</td>`;
  function printHtml(tpl) {
    const title = X(PRINT_TITLE[tpl][0], PRINT_TITLE[tpl][1]);
    const note = X('وثيقة أعدّها المتعلم باستخدام «أدوات ورشة SIYB الرقمية». ليست نموذجاً رسمياً من منظمة العمل الدولية ولا شهادة.', 'Prepared by the learner with the SIYB Digital Workshop Tools. This is not an official ILO form or certificate.');
    let table;
    if (tpl === 'ap') {
      table = `<table class="pp-print-tbl pp-print-plan"><thead><tr>${PLAN_COLS.map((c) => `<th scope="col">${esc(X(c[1], c[2]))}</th>`).join('')}</tr></thead><tbody><tr>${PLAN_COLS.map((c) => printVal(val('ap.' + c[0]))).join('')}</tr></tbody></table>`;
    } else {
      const n = tpl === 'jd' ? 13 : 15; const form = ACTS()[n].blocks.find((b) => b.t === 'form');
      table = `<table class="pp-print-tbl"><tbody>${form.items.map((it) => `<tr><th scope="row">${esc(T(it.label))}</th>${printVal(val('a' + n + '.' + it.k))}</tr>`).join('')}</tbody></table>`;
    }
    return `<h1 class="pp-print-title">${esc(title)}</h1>${table}<p class="pp-print-note">${esc(note)}</p>`;
  }
  function printTemplate(tpl, opts) {
    if (!PRINT_TITLE[tpl]) return false;
    clearPrint();
    const d = document.createElement('div'); d.id = 'ppPrint'; d.className = 'pp-printdoc'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = printHtml(tpl);
    document.body.appendChild(d); document.body.classList.add('pp-printing');
    if (opts && opts.noDialog) return true;
    try { window.print(); } finally { clearPrint(); }
    return true;
  }
  function clearPrint() { const d = document.getElementById('ppPrint'); if (d) d.remove(); document.body.classList.remove('pp-printing'); }
  window.addEventListener('afterprint', clearPrint);
  const printBtn = (n) => PRINT_TPL[n] ? `<p class="pp-actions"><button type="button" class="pp-btn" data-act="ppx-print" data-tpl="${PRINT_TPL[n]}">${X('طباعة / حفظ بصيغة PDF', 'Print / save as PDF')}</button></p>` : '';

  function renderActivity(n) {
    const a = ACTS()[n]; if (!a) return '';
    const isOpen = ui.openAct === n; const shown = !!ui.revealed['act' + n];
    const ans = a.answer ? `<div class="pp-ansbox">${shown
      ? `<div class="pp-answer" role="region" aria-label="${esc(a.label ? X('الإجابة المطبوعة: ', 'Printed answer: ') + T(a.label) : X('الإجابة المطبوعة للنشاط ' + n, 'Printed answer for Activity ' + n))}"><p class="pp-anshead"><strong>${X('الإجابات (كما في الدليل)', 'Answers (as printed in the manual)')}</strong> ${ref(a.answerRef)}</p>${a.answer.map((b) => actBlock(b, n)).join('')}<button type="button" class="pp-btn" data-act="ppx-ans" data-n="${n}">${X('إخفاء الإجابة', 'Hide the answer')}</button></div>`
      : `<button type="button" class="pp-btn" data-act="ppx-ans" data-n="${n}">${X('عرض الإجابة المطبوعة', 'Show the printed answer')} ${ref(a.answerRef)}</button>`}</div>` : '';
    return `<details class="pp-act" id="ppAct${n}" data-n="${n}"${isOpen ? ' open' : ''}><summary><span class="pp-act-tag">${a.label ? esc(T(a.label)) : `${X('النشاط ', 'Activity ')}<bdi>${n}</bdi>`}</span> ${ref(a.ref)}</summary>
      <div class="pp-act-body">${a.blocks.map((b) => actBlock(b, n)).join('')}${printBtn(n)}<p class="pp-small">${X('تُحفظ إجاباتك على هذا الجهاز فقط.', 'Your entries are saved on this device only.')}</p>${ans}</div></details>`;
  }

  function renderAssessment(n) {
    const a = ASSESS()[n]; if (!a) return '';
    const checked = store.get('assessments.s' + n + '.checked', false) === true;
    const shown = checked || !!ui.revealed['as' + n];
    const msg = ui.msg['as' + n] ? `<p class="pp-warnmsg" role="alert">${esc(ui.msg['as' + n])}</p>` : '';
    const qs = a.q.map((q, qi) => {
      const sel = store.get('assessments.s' + n + '.q' + qi, null);
      const opts = q.o.map((o, oi) => {
        const isKey = shown && oi === q.key; const isSel = sel === oi;
        const mark = shown ? (isKey ? `<span class="pp-keymark">${X('الإجابة المطبوعة', 'Printed key')}</span>` : '') + (isSel ? `<span class="pp-selmark">${X('اختيارك', 'Your choice')}</span>` : '') : '';
        return `<label class="pp-opt${isKey ? ' key' : ''}${isSel ? ' sel' : ''}"><input type="radio" name="pp-s${n}-q${qi}" value="${'abcd'[oi]}" data-pp-q="${n}:${qi}"${isSel ? ' checked' : ''}${checked ? ' disabled' : ''}><span class="pp-opt-text">${esc(T(o))}</span>${mark}</label>`;
      }).join('');
      let verdict = '';
      if (shown && typeof sel === 'number') verdict = `<p class="pp-verdict ${sel === q.key ? 'ok' : 'no'}">${sel === q.key ? X('يطابق الإجابة المطبوعة.', 'Matches the printed key.') : X('لا يطابق الإجابة المطبوعة.', 'Does not match the printed key.')}</p>`;
      return `<fieldset class="pp-q-set"><legend>${esc(T(q.stem))}</legend>${opts}${verdict}</fieldset>`;
    }).join('');
    const keyLine = shown ? `<p class="pp-small">${X('مفتاح الإجابة في الدليل: ص. ', 'Answer key in the manual: p. ')}<bdi>${a.keyRef[0]}</bdi> (PDF <bdi>${a.keyRef[1]}</bdi>)</p>` : '';
    const btns = shown
      ? `<button type="button" class="pp-btn" data-act="ppx-aretry" data-n="${n}">${X('إعادة المحاولة', 'Try again')}</button>`
      : `<button type="button" class="pp-btn primary" data-act="ppx-acheck" data-n="${n}">${X('تحقق من إجاباتي', 'Check my answers')}</button> <button type="button" class="pp-btn" data-act="ppx-akey" data-n="${n}">${X('عرض مفتاح الإجابة', 'Show the answer key')}</button>`;
    return `<section class="pp-assess" id="ppAssess${n}" aria-labelledby="ppAsH${n}"><div class="pp-panel-head"><h3 id="ppAsH${n}">${X('التقييم ', 'Assessment ')}<bdi>${n}</bdi></h3>${ref(a.ref)}</div>
      <p>${esc(T(a.intro))}</p><p><strong>${esc(T(a.instr))}</strong></p>${qs}${msg}${keyLine}<div class="pp-actions pp-assess-actions">${btns}</div>
      ${shown ? '' : `<p class="pp-small">${X('يبقى مفتاح الإجابة مخفياً حتى تتحقق من إجاباتك أو تطلب عرضه.', 'The answer key stays hidden until you check your answers or ask to see it.')}</p>`}</section>`;
  }

  function renderBlock(b) {
    switch (b.t) {
      case 'h2': return `<h3 class="pp-h2">${b.no ? `<bdi>${esc(b.no)}</bdi> ` : ''}${esc(T(b.title))}</h3>${ref(b.ref)}`;
      case 'p': return `<p>${b.ref ? ref(b.ref) + ' ' : ''}${esc(T(b.x))}</p>`;
      case 'ul': return `<div class="pp-blk">${b.ref ? ref(b.ref) : ''}${b.head ? `<p>${esc(T(b.head))}</p>` : ''}<ul class="pp-list">${b.items.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul></div>`;
      case 'ol': return `<div class="pp-blk">${b.ref ? ref(b.ref) : ''}${b.head ? `<p>${esc(T(b.head))}</p>` : ''}${b.note ? `<p class="pp-small">${esc(T(b.note))}</p>` : ''}<ol class="pp-list">${b.items.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ol></div>`;
      case 'levels': return `<div class="pp-blk pp-levels">${b.ref ? ref(b.ref) : ''}${b.note ? `<p class="pp-small">${esc(T(b.note))}</p>` : ''}<ol class="pp-levels-list">${b.items.map((i) => `<li><strong>${esc(T(i.h))}</strong>${i.ref ? ' ' + ref(i.ref) : ''}<br>${esc(T(i.x))}</li>`).join('')}</ol></div>`;
      case 'sub': return `<h4 class="pp-sub">${b.ref ? ref(b.ref) + ' ' : ''}${esc(T(b.x))}</h4>`;
      case 'quote': return `<blockquote class="pp-quote">${esc(T(b.x))}</blockquote>`;
      case 'privacy': return sensitiveNote();
      case 'note': return `<div class="pp-keynote">${b.ref ? ref(b.ref) : ''}<p>${lines(b.x)}</p></div>`;
      case 'sum': return `<section class="pp-summary" aria-label="${esc(X('الملخص', 'Summary'))}"><h3>${X('الملخص', 'Summary')}</h3>${ref(b.ref)}${b.lead ? `<p>${esc(T(b.lead))}</p>` : ''}<ul class="pp-list">${b.items.map((i) => `<li>${lines(i)}</li>`).join('')}</ul></section>`;
      case 'io': {
        const ar = lang() === 'ar'; const arrow = `<span class="pp-io-arrow${ar ? ' rtl' : ''}" aria-hidden="true">${ar ? '←' : '→'}</span>`;
        return `<figure class="pp-io" aria-label="${esc(X('مخطط المدخلات والمخرجات', 'Input and output diagram'))}"><div class="pp-io-box"><strong>${esc(T(b.input))}</strong><ul>${b.items.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul></div>${arrow}<div class="pp-io-box biz"><strong>${esc(T(b.biz))}</strong></div>${arrow}<div class="pp-io-box"><strong>${esc(T(b.output))}</strong><p>${esc(T(b.outText))}</p></div></figure>`;
      }
      case 'cases': return `<div class="pp-cases"><p class="pp-small">${esc(T(b.note))}</p><div class="pp-case-grid">${b.items.map((c) => `<article class="pp-case">${c.name ? `<h4>${nm(c.name)}</h4>` : ''}${c.cap ? `<p class="pp-cap">${esc(T(c.cap))}</p>` : ''}${c.bubbles.map((x) => `<p class="pp-bubble">“${esc(T(x))}”</p>`).join('')}</article>`).join('')}</div></div>`;
      case 'ind': return `<article class="pp-ind"><h4>${nm(b.name)} ${ref(b.ref)}</h4>${b.groups.map((g) => `<p class="pp-indhead">${esc(T(g.head))}</p><ul class="pp-list">${g.items.map((i) => `<li>${esc(T(i))}</li>`).join('')}</ul>`).join('')}</article>`;
      case 'tree': return treeBlock(b);
      case 'kv': return kvTable(b);
      case 'gloss': return `<div class="pp-scroll"><table class="pp-tbl pp-tbl-gloss"><thead><tr><th scope="col">${X('الكلمة', 'Word')}</th><th scope="col">${X('معنى الكلمة', 'The word means')}</th><th scope="col">${X('المزيد في الصفحة', 'More on page')}</th></tr></thead><tbody>${b.items.map((i) => `<tr><th scope="row" data-label="${esc(X('الكلمة', 'Word'))}">${esc(T(i.w))}</th><td data-label="${esc(X('معنى الكلمة', 'The word means'))}">${esc(T(i.m))}</td><td data-label="${esc(X('المزيد في الصفحة', 'More on page'))}"><bdi dir="ltr">${esc(i.p)}</bdi></td></tr>`).join('')}</tbody></table></div>`;
      case 'act': return renderActivity(b.n);
      case 'assess': return renderAssessment(b.n);
      default: return '';
    }
  }

  /* ---- Phase 8: backup / restore / erase of the learner's own entries (local only; nothing is sent anywhere) ---- */
  const FILE_ERR = {
    'invalid-json': ['الملف ليس بصيغة JSON صحيحة.', 'The file is not valid JSON.'],
    'not-pp-backup': ['هذا الملف ليس نسخة احتياطية لوحدة «العاملون والإنتاجية».', 'This file is not a People and Productivity backup.'],
    'unsupported-version': ['إصدار النسخة الاحتياطية غير مدعوم.', 'This backup version is not supported.'],
    'invalid-structure': ['بنية الملف غير صالحة أو تحتوي قيماً غير مسموحة.', 'The file structure is invalid or contains values that are not allowed.'],
    'too-large': ['الملف كبير جداً (الحد 2 ميغابايت).', 'The file is too large (limit 2 MB).']
  };
  const dmsg = { text: '', ok: true };
  const sayData = (text, ok) => { dmsg.text = text; dmsg.ok = ok; const m = root && root.querySelector('#ppDataMsg'); if (m) { m.textContent = text; m.className = 'pp-msg ' + (ok ? 'ok' : 'bad'); } };
  function dataPanel() {
    return `<section class="pp-panel pp-data" aria-labelledby="ppDataH"><h3 id="ppDataH">${X('بياناتي (نسخ احتياطي واستعادة ومسح)', 'My data (backup, restore and erase)')}</h3>
      <p class="pp-small">${X('تُحفظ إجاباتك على هذا الجهاز فقط ولا تُرسل إلى أي جهة. يمكنك حفظ نسخة احتياطية بصيغة JSON، أو استعادتها لاحقاً، أو مسح بيانات هذه الوحدة. لا تتأثر الوحدات الأخرى.', 'Your entries are saved on this device only and are never sent anywhere. You can save a JSON backup, restore it later, or erase this module’s data. Other modules are not affected.')}</p>
      <div class="pp-actions"><button type="button" class="pp-btn" data-act="ppx-export">${X('تصدير نسخة احتياطية', 'Export backup')}</button>
        <button type="button" class="pp-btn" data-act="ppx-import">${X('استعادة من نسخة احتياطية', 'Restore from backup')}</button>
        <button type="button" class="pp-btn pp-danger" data-act="ppx-erase">${X('مسح بيانات هذه الوحدة', 'Erase this module’s data')}</button></div>
      <p id="ppDataMsg" class="pp-msg ${dmsg.ok ? 'ok' : 'bad'}" role="status" aria-live="polite">${esc(dmsg.text)}</p></section>`;
  }
  function doExport() {
    if (!store.hasData()) return sayData(X('لا توجد بيانات مُدخلة بعد، فلا شيء لحفظه.', 'You have not entered any data yet, so there is nothing to back up.'), false);
    const blob = new Blob([store.exportJson()], { type: 'application/json' }); const l = document.createElement('a');
    l.href = URL.createObjectURL(blob); l.download = 'siyb-iyb-peopleproductivity-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 1000);
    sayData(X('تم تصدير النسخة الاحتياطية.', 'Backup exported.'), true);
  }
  function doErase() {
    if (!window.confirm(X('سيُمسح كل ما أدخلته في وحدة «العاملون والإنتاجية» على هذا الجهاز (الإجابات ونتائج التقييمات وخطة العمل) ولا يمكن التراجع. لن تتأثر الوحدات الأخرى. هل تريد المتابعة؟', 'Everything you entered in the People and Productivity module on this device (answers, assessment choices and the Action Plan) will be erased and this cannot be undone. Other modules are not affected. Do you want to continue?'))) return;
    const word = X('مسح', 'ERASE');
    const typed = window.prompt(X('للتأكيد النهائي اكتب الكلمة: ', 'For final confirmation type the word: ') + word, '');
    if (typed === null || typed.trim().toLowerCase() !== word.toLowerCase()) return sayData(X('لم يتم المسح: لم تُكتب كلمة التأكيد.', 'Nothing erased: the confirmation word was not typed.'), false);
    store.reset(); ui.revealed = {}; ui.msg = {}; ui.openAct = null; dmsg.text = X('تم مسح بيانات هذه الوحدة.', 'This module’s data was erased.'); dmsg.ok = true; currentId = 'home'; buildNav(); render(true);
  }
  /* The file picker is created only when "Restore" is pressed, so the overview page itself contains no inputs. */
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
        if (!window.confirm(X('تحذير: سيحل محتوى النسخة الاحتياطية (بتاريخ ' + when + ') محل بياناتك الحالية في هذه الوحدة. تُحفظ نسخة أمان من بياناتك الحالية على الجهاز قبل الاستبدال. هل تريد المتابعة؟', 'Warning: the backup (dated ' + when + ') will replace your current data in this module. A safety copy of your current data is kept on this device before replacing. Do you want to continue?'))) return sayData(X('لم يتم الاستيراد؛ بقيت بياناتك كما هي.', 'Nothing imported; your data was left as it is.'), false);
      }
      if (store.applyBackup(res)) { ui.revealed = {}; ui.msg = {}; ui.openAct = null; dmsg.text = X('تم استيراد النسخة الاحتياطية.', 'Backup imported.'); dmsg.ok = true; currentId = 'home'; buildNav(); render(true); } else sayData(X('تعذر الاستيراد.', 'Import failed.'), false);
    };
    r.onerror = () => sayData(X('تعذرت قراءة الملف.', 'The file could not be read.'), false);
    r.readAsText(file);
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
      ${dataPanel()}
      <section class="pp-panel" aria-labelledby="ppFoundH"><h3 id="ppFoundH">${X('المحتوى المتاح', 'Available content')}</h3>
        <p class="pp-small">${X('المقدمة والأجزاء الأول إلى التاسع ومواد الختام متاحة كاملة: الأنشطة 1–53 والتقييمات 1–9 وستة تمارين «هل تستطيع المساعدة؟» وخطة العمل والمفردات.', 'The Introduction, Parts I–IX and the end matter are fully available: Activities 1–53, Assessments 1–9, six Can You Help? cases, the Action Plan and the glossary.')}
        <button type="button" class="pp-linkbtn" data-welcome-tool="help">${X('المصدر والترخيص والترجمة: انظر المساعدة', 'Source, licence and translation: see Help')}</button></p></section>`;
  }

  const pager = (p, n, ar) => `<div class="pp-pager">${p ? `<button type="button" class="pp-btn" data-act="ppx-go" data-id="${p.id}">${ar ? '→ ' : '← '}${esc(T(p.title))}</button>` : '<span></span>'}${n ? `<button type="button" class="pp-btn primary" data-act="ppx-go" data-id="${n.id}">${esc(T(n.title))} ${ar ? '←' : '→'}</button>` : '<span></span>'}</div>`;
  function renderSection(id) {
    const s = byId(id); const ar = lang() === 'ar';
    const i = NAV.findIndex((x) => x.id === id); const p = NAV[i - 1], n = NAV[i + 1];
    const c = s.ready ? CONTENT()[id] : null;
    const meta = s.acts ? `<p class="pp-meta"><strong>${X('الأنشطة: ', 'Activities: ')}</strong><bdi>${s.acts[0]}–${s.acts[1]}</bdi> · <strong>${X('التقييم: ', 'Assessment: ')}</strong><bdi>${esc(s.assessment)}</bdi></p>` : '';
    let body;
    if (c) body = `${meta}<div class="pp-content">${c.blocks.map(renderBlock).join('')}</div>`;
    else body = `<p class="pp-cov"><strong>${X('محتويات الدليل (حسب الفهرس): ', 'Manual contents (per its table of contents): ')}</strong></p>
      <ul class="pp-topics">${s.topics.map((t) => `<li>${esc(T(t))}</li>`).join('')}</ul>${meta}
      <div class="pp-placeholder">${X('المحتوى التعليمي والأنشطة والتقييمات والقوالب لم تُضَف بعد؛ تُنفَّذ في المرحلة ' + s.phase + ' بعد مراجعتك.', 'The learning content, activities, assessments and templates are not included yet; they are implemented in phase ' + s.phase + ' after your review.')}</div>`;
    return `<div class="pp-actions"><button type="button" class="pp-btn" data-act="ppx-go" data-id="home">${ar ? '→' : '←'} ${X('العودة إلى اللوحة', 'Back to overview')}</button></div>
      <section class="pp-panel"><div class="pp-panel-head">${s.no ? `<span class="pp-card-no">${s.no}</span>` : ''}<h2>${esc((s.no ? X('الجزء ', 'Part ') + s.no + ': ' : '') + T(s.title))}</h2>${pill(s)}</div>${body}</section>
      ${pager(p, n, ar)}`;
  }

  function render(keepScroll) {
    if (!root) return;
    const s = byId(currentId); const y = window.scrollY;
    root.innerHTML = s.id === 'home' ? renderHome() : renderSection(s.id);
    setHeading();
    if (window.SIYBRefreshLocaleDigits) window.SIYBRefreshLocaleDigits(root);
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }
  function open(id) {
    currentId = byId(id).id;
    if (store.hasData()) store.set('lastSection', currentId);   // never creates a record on its own
    ui.openAct = null;
    document.querySelectorAll('[data-nav-item^="peopleproductivity-"]').forEach((b) => {
      const a = b.dataset.navItem === 'peopleproductivity-' + currentId;
      b.classList.toggle('active', a);
      if (a) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    render(false);
  }
  const touch = () => { store.set('lastSection', currentId); };
  function onAction(b) {
    const a = b.dataset.act; const n = Number(b.dataset.n);
    if (a === 'ppx-go') return open(b.dataset.id);
    if (a === 'ppx-print') return printTemplate(b.dataset.tpl);
    if (a === 'ppx-export') return doExport();
    if (a === 'ppx-erase') return doErase();
    if (a === 'ppx-import') return pickBackup();
    if (a === 'ppx-ans') { ui.revealed['act' + n] = !ui.revealed['act' + n]; ui.openAct = n; return render(true); }
    if (a === 'ppx-akey') { ui.revealed['as' + n] = true; ui.msg['as' + n] = ''; return render(true); }
    if (a === 'ppx-acheck') {
      const S = ASSESS()[n]; const all = S.q.every((_, qi) => typeof store.get('assessments.s' + n + '.q' + qi, null) === 'number');
      if (!all) { ui.msg['as' + n] = X('أجب عن جميع الأسئلة أولاً، أو اختر عرض مفتاح الإجابة.', 'Answer all the questions first, or choose to show the answer key.'); return render(true); }
      ui.msg['as' + n] = ''; store.set('assessments.s' + n + '.checked', true); touch(); return render(true);
    }
    if (a === 'ppx-aretry') {
      const S = ASSESS()[n]; S.q.forEach((_, qi) => store.set('assessments.s' + n + '.q' + qi, null));
      store.set('assessments.s' + n + '.checked', false); ui.revealed['as' + n] = false; ui.msg['as' + n] = ''; touch(); return render(true);
    }
  }
  function mount(host) {
    host.innerHTML = '<div class="pp-root" id="ppRoot"></div>';
    root = host.querySelector('#ppRoot');
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b || !root.contains(b)) return;
      onAction(b);
    });
    root.addEventListener('input', (e) => {
      const f = e.target.closest && e.target.closest('[data-pp-field]'); if (!f) return;
      store.set('activities.' + f.dataset.ppField, f.value); touch();
    });
    root.addEventListener('change', (e) => {
      const r = e.target.closest && e.target.closest('[data-pp-q]'); if (!r) return;
      const [n, qi] = r.dataset.ppQ.split(':'); store.set('assessments.s' + n + '.q' + qi, 'abcd'.indexOf(r.value)); touch();
    });
    root.addEventListener('toggle', (e) => {
      const d = e.target; if (!d || !d.classList || !d.classList.contains('pp-act')) return;
      const n = Number(d.dataset.n);
      if (d.open) { ui.openAct = n; root.querySelectorAll('details.pp-act').forEach((o) => { if (o !== d && o.open) o.open = false; }); } else if (ui.openAct === n) ui.openAct = null;
    }, true);
    if (!currentId) { const last = store.get('lastSection', 'home'); currentId = NAV.some((s) => s.id === last) ? last : 'home'; }
    buildNav();
    open(currentId);
  }
  window.SIYBPeopleProductivity = { printTemplate, mount, open, current: () => currentId, refresh: () => { buildNav(); render(true); }, sections: NAV.map((s) => s.id) };
  window.addEventListener('siyb:languagechange', () => {
    if (!root) return;
    if (document.body.classList.contains('mode-peopleproductivity')) window.SIYBPeopleProductivity.refresh(); else buildNav();
  });
})();
