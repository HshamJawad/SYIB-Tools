/* IYB Record Keeping – Phase 7: Data & Report (backup, import, erase, learner report/PDF).
   - Everything stays on this device in the module's own key; nothing is sent anywhere.
   - Backup = JSON of the learner-entered groups only (activities, assessments, forms, books, analysis, practice).
   - Import validates first, asks for confirmation when data exists, and keeps a safety copy (<key>.beforeImport).
   - Erase needs a confirmation and a typed word, and affects only this module.
   - The report is a learner's own record: not a certificate, not endorsed by the ILO. Arabic is a PRELIMINARY translation. Scoped under .rk-root. */
(() => {
  'use strict';
  const store = window.SIYBRecordKeepingStore;
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (o && typeof o === 'object' ? (o[lang()] ?? '') : (o ?? ''));
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isObj = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const get = (p, d) => store.get(p, d);
  const loc = () => (lang() === 'en' ? 'en-GB' : 'ar-IQ');
  const ui = { msg: '', ok: true };

  const FILE_ERR = {
    'invalid-json': { ar: 'الملف ليس بصيغة JSON صحيحة.', en: 'The file is not valid JSON.' },
    'not-recordkeeping-backup': { ar: 'هذا الملف ليس نسخة احتياطية لوحدة مسك السجلات.', en: 'This file is not a Record Keeping module backup.' },
    'unsupported-version': { ar: 'إصدار النسخة الاحتياطية غير مدعوم.', en: 'This backup version is not supported.' },
    'invalid-structure': { ar: 'بنية الملف غير صالحة أو تالفة؛ لم يُغيَّر شيء.', en: 'The file structure is invalid or damaged; nothing was changed.' },
    'too-large': { ar: 'الملف كبير جداً.', en: 'The file is too large.' }
  };

  /* ---------- report model (pure reads of the learner's own data) ---------- */
  const nKeys = (o) => (isObj(o) ? Object.keys(o).length : 0);
  function model() {
    const K = window.SIYBRKContent; const A = window.SIYBRKAssess; const B = window.SIYBRKBooks;
    const parts = ['p1', 'p2', 'p3'].map((id) => { const pr = K.progress(id); const a = pr.assessment ? A.status(pr.assessment) : null;
      return { id, activities: pr.activities, answered: pr.answered, assessment: pr.assessment, submitted: !!(a && a.submitted), score: a && a.submitted ? a.score : null, total: a ? a.total : null, attempts: a ? a.attempts : 0 }; });
    const forms = [
      { k: 'brb', t: { ar: 'السجل الأساسي', en: 'Basic Record Book' }, n: nKeys((get('forms.brb', {}) || {}).rows) },
      { k: 'car', t: { ar: 'سجل حسابات العملاء', en: 'Customers’ Accounts Record' }, n: nKeys((get('forms.car', {}) || {}).customers) },
      { k: 'dcsr', t: { ar: 'سجل المبيعات النقدية اليومية', en: 'Daily Cash Sales Record' }, n: nKeys((get('forms.dcsr', {}) || {}).days) }
    ];
    const books = Object.keys(B.SPECS).map((k) => { const sp = B.SPECS[k]; const o = get('books.' + (sp.id || k), {}); return { k, t: sp.t, n: nKeys(isObj(o) ? o.rows : null) }; });
    const an = get('analysis', {}); const analysis = isObj(an) && Object.keys(an).length > 0;
    const P = window.SIYBRKPractice;
    const plan = P.planRows().filter((r) => ['what', 'how', 'who', 'when'].some((k) => String(r[k] || '').trim() !== ''));
    const att = (id) => { const o = get('practice.' + id, {}); return isObj(o) && Object.keys(o).some((k) => k !== 'checked' && k !== 'revealed'); };
    return { parts, forms, books, analysis, plan, laundry: att('laundry'), yusuf: att('yusuf') };
  }
  function reportHtml() {
    const m = model(); const date = new Date().toLocaleDateString(loc());
    const row = (a, b) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`;
    const yn = (v) => (v ? X('نعم', 'Yes') : X('لا', 'No'));
    const pName = { p1: X('الجزء الأول', 'Part I'), p2: X('الجزء الثاني', 'Part II'), p3: X('الجزء الثالث', 'Part III') };
    return `<div class="rk-report"><h2>${X('تقرير المتعلم — حسّن مشروعك (IYB): مسك السجلات', 'Learner report — Improve Your Business (IYB): Record Keeping')}</h2>
      <p>${X('تاريخ التقرير: ', 'Report date: ')}${esc(date)}</p>
      <p><strong>${X('تنبيه: ', 'Notice: ')}</strong>${X('هذا سجل ذاتي لمتعلم أعدّته أداة رقمية. وهو ليس شهادة ولا يدل على إتمام معتمد من منظمة العمل الدولية، ولا يُعدّ استشارة محاسبية أو ضريبية. الأرقام المعروضة هي ما أدخله المتعلم فقط.', 'This is a learner’s self-record produced by a digital tool. It is not a certificate, does not show completion recognised by the International Labour Organization, and is not accounting or tax advice. The figures shown are only what the learner entered.')}</p>
      <h3>${X('ملخص التقدم', 'Progress summary')}</h3>
      <table><thead><tr><th>${X('جزء الدليل', 'Manual part')}</th><th>${X('الأنشطة المجاب عنها', 'Activities answered')}</th><th>${X('التقييم (مراجعة ذاتية وفق مفتاح الدليل)', 'Assessment (self-check against the manual’s key)')}</th></tr></thead><tbody>
      ${m.parts.map((p) => `<tr><td>${esc(pName[p.id])}</td><td>${p.answered} / ${p.activities}</td><td>${p.submitted ? p.score + ' / ' + p.total : esc(X('لم يُسلَّم', 'Not submitted'))}</td></tr>`).join('')}</tbody></table>
      <h3>${X('سجلات المتعلم', 'Learner’s records')}</h3>
      <table><thead><tr><th>${X('السجل', 'Record')}</th><th>${X('عدد القيود', 'Number of entries')}</th></tr></thead><tbody>
      ${m.forms.concat(m.books).map((f) => row(T(f.t), String(f.n))).join('')}</tbody></table>
      <p>${X('أُدخلت بيانات في ورقة تحليل الأعمال (الأرباح والخسائر والضريبة والميزانية العمومية): ', 'Data entered in the business analysis (profit and loss, tax, balance sheet): ')}${esc(yn(m.analysis))}</p>
      <h3>${X('التمارين العملية في نهاية الدليل', 'End-of-manual practice')}</h3>
      <ul><li>${X('هل تستطيع المساعدة؟ Reliable Laundry — بدأ المتعلم: ', 'Can You Help? Reliable Laundry — started: ')}${esc(yn(m.laundry))}</li><li>${X('هل تستطيع المساعدة؟ Yusuf Solar Distributors — بدأ المتعلم: ', 'Can You Help? Yusuf Solar Distributors — started: ')}${esc(yn(m.yusuf))}</li></ul>
      <h3>${X('خطة العمل', 'Action Plan')}</h3>
      ${m.plan.length ? `<table><thead><tr><th>${X('ماذا: ما المشكلة؟', 'WHAT is the problem?')}</th><th>${X('كيف: كيف تحلّ المشكلة؟', 'HOW do you solve the problem?')}</th><th>${X('من: من سيحلّ المشكلة؟', 'WHO will solve the problem?')}</th><th>${X('متى: متى ستُحلّ المشكلة؟', 'WHEN will the problem be solved?')}</th></tr></thead><tbody>${m.plan.map((r) => `<tr><td>${esc(r.what || '')}</td><td>${esc(r.how || '')}</td><td>${esc(r.who || '')}</td><td>${esc(r.when || '')}</td></tr>`).join('')}</tbody></table>` : `<p>${X('لم تُكتب خطة عمل بعد.', 'No Action Plan has been written yet.')}</p>`}
      <h3>${X('المصدر', 'Source')}</h3><p>${X('مبني على دليل «حسّن مشروعك – مسك السجلات»، منظمة العمل الدولية (2015)، CC BY-SA 3.0 IGO. تعديل وترجمة غير رسميين لا تؤيدهما منظمة العمل الدولية؛ الترجمة العربية أولية.', 'Based on “Improve Your Business – Record Keeping”, International Labour Office (2015), CC BY-SA 3.0 IGO. Unofficial adaptation and translation, not endorsed by the ILO; the Arabic is a preliminary translation.')}</p></div>`;
  }

  /* ---------- page ---------- */
  function render() {
    const st = store.status();
    const saved = st.available ? (st.lastSaved ? `${X('آخر حفظ: ', 'Last saved: ')}${esc(new Date(st.lastSaved).toLocaleString(loc()))}` : X('لم يُحفظ شيء بعد. يبدأ الحفظ تلقائياً عند أول إدخال.', 'Nothing saved yet. Saving starts automatically with your first entry.'))
      : X('تعذّر الوصول إلى التخزين في هذا المتصفح؛ تُحفظ بياناتك في الذاكرة المؤقتة فقط حتى تغلق الصفحة. صدّر نسخة احتياطية.', 'Storage is not available in this browser; your data is kept in temporary memory only until you close the page. Export a backup.');
    return `<section class="rk-panel rk-datapanel" aria-labelledby="rk-data-h"><div class="rk-panel-head"><h3 id="rk-data-h">${X('بياناتك', 'Your data')}</h3></div>
      <p>${X('تُحفظ إدخالاتك وتقدمك تلقائياً على هذا الجهاز فقط (في هذا المتصفح)، ولا تُرسَل إلى أي خادم، وهي منفصلة عن بيانات الوحدات الأخرى. صدّر نسخة احتياطية للاحتفاظ بها أو لنقلها إلى جهاز آخر.', 'Your entries and progress are saved automatically on this device only (in this browser). They are not sent to any server and are separate from the other modules’ data. Export a backup to keep a copy or move it to another device.')}</p>
      <p class="rk-small">${X('مفتاح التخزين المعزول لهذه الوحدة: ', 'This module’s isolated storage key: ')}<code dir="ltr">${esc(store.KEY)}</code></p>
      <p class="rk-small" role="status">${saved}</p>
      <div class="rk-actions"><button type="button" class="rk-btn primary" data-rk-data="export">${X('تصدير نسخة احتياطية JSON', 'Export JSON backup')}</button>
        <button type="button" class="rk-btn" data-rk-data="import">${X('استيراد نسخة احتياطية', 'Import a backup')}</button>
        <button type="button" class="rk-btn danger" data-rk-data="erase">${X('مسح بيانات هذه الوحدة', 'Erase this module’s data')}</button></div>
      <input type="file" accept="application/json,.json" data-rk-file="import" hidden aria-label="${esc(X('ملف النسخة الاحتياطية', 'Backup file'))}">
      <div class="rk-msg ${ui.ok ? 'ok' : 'bad'}" data-rk-o="msg" role="status" aria-live="polite">${esc(ui.msg)}</div></section>
      <section class="rk-panel rk-reportpanel" aria-labelledby="rk-rep-h"><div class="rk-panel-head"><h3 id="rk-rep-h">${X('تقرير المتعلم', 'Learner report')}</h3></div>
      <div class="rk-actions"><button type="button" class="rk-btn primary" data-rk-data="pdf">${X('حفظ التقرير بصيغة PDF', 'Save report as PDF')}</button></div>
      ${reportHtml()}</section>`;
  }
  function say(root, text, ok) { ui.msg = text; ui.ok = ok; const m = root.querySelector('[data-rk-o="msg"]'); if (m) { m.textContent = text; m.className = 'rk-msg ' + (ok ? 'ok' : 'bad'); } }

  function bind(root, ctx) {
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rk-data]'); if (!b || !root.contains(b)) return;
      const a = b.dataset.rkData;
      if (a === 'export') {
        const blob = new Blob([store.exportJson()], { type: 'application/json' }); const l = document.createElement('a');
        l.href = URL.createObjectURL(blob); l.download = 'siyb-iyb-recordkeeping-backup-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 1000);
        say(root, X('تم تصدير النسخة الاحتياطية.', 'Backup exported.'), true);
      } else if (a === 'import') { const f = root.querySelector('[data-rk-file="import"]'); if (f) { f.value = ''; f.click(); } }
      else if (a === 'erase') {
        if (!window.confirm(X('سيُمسح كل ما أدخلته في وحدة مسك السجلات على هذا الجهاز ولا يمكن التراجع. هل تريد المتابعة؟ (بيانات الوحدات الأخرى لن تتأثر)', 'Everything you entered in the Record Keeping module on this device will be erased and this cannot be undone. Continue? (Other modules’ data is not affected)'))) return;
        const word = X('مسح', 'ERASE');
        const typed = window.prompt(X('للتأكيد النهائي اكتب الكلمة: ', 'For final confirmation type the word: ') + word, '');
        if (typed === null || typed.trim().toLowerCase() !== word.toLowerCase()) { say(root, X('لم يتم المسح: لم تُكتب كلمة التأكيد.', 'Nothing erased: the confirmation word was not typed.'), false); return; }
        store.reset(); ui.msg = X('تم مسح بيانات هذه الوحدة.', 'This module’s data was erased.'); ui.ok = true; ctx.reset();
      } else if (a === 'pdf') {
        const el = root.querySelector('.rk-report');
        if (!el || !window.SIYBReportPdf) { say(root, X('تعذر إنشاء ملف PDF.', 'The PDF could not be created.'), false); return; }
        window.SIYBReportPdf.save({ root: el, title: X('تقرير المتعلم — حسّن مشروعك (IYB): مسك السجلات', 'Learner report — Improve Your Business (IYB): Record Keeping'), filename: 'IYB-RecordKeeping-report-' + new Date().toISOString().slice(0, 10) + '.pdf', lang: lang() });
      }
    });
    root.addEventListener('change', (e) => {
      const input = e.target; if (!input.matches || !input.matches('[data-rk-file="import"]')) return;
      const f = input.files && input.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const res = store.parseBackup(String(r.result));
        if (!res.ok) { say(root, T(FILE_ERR[res.error]) || X('تعذر الاستيراد.', 'Import failed.'), false); return; }
        if (store.hasData()) {
          const when = res.exportedAt ? new Date(res.exportedAt).toLocaleString(loc()) : X('غير معروف', 'unknown');
          if (!window.confirm(X('تحذير: سيحل محتوى النسخة الاحتياطية (بتاريخ ' + when + ') محل بيانات مسك السجلات الحالية على هذا الجهاز. تُحفظ نسخة أمان من بياناتك الحالية على الجهاز قبل الاستبدال. هل تريد المتابعة؟', 'Warning: the backup (dated ' + when + ') will replace the current Record Keeping data on this device. A safety copy of your current data is kept on this device before replacing. Continue?'))) { say(root, X('تم إلغاء الاستيراد؛ لم يتغير شيء.', 'Import cancelled; nothing changed.'), false); return; }
        }
        if (store.applyBackup(res)) { ui.msg = X('تم استيراد النسخة الاحتياطية.', 'Backup imported.'); ui.ok = true; ctx.reset(); } else say(root, X('تعذر الاستيراد.', 'Import failed.'), false);
      };
      r.onerror = () => say(root, X('تعذرت قراءة الملف.', 'The file could not be read.'), false);
      r.readAsText(f);
    });
  }
  window.SIYBRKData = { render, bind, reportHtml, model, ui };
})();
