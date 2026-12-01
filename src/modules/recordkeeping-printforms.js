/* IYB Record Keeping – Phase 6: the ten printable blank Record Keeping Forms (manual pp. 77–86) and a printable Action Plan.
   Layout, titles and column headings follow the English manual. Arabic is a PRELIMINARY translation.
   Printing builds a temporary sheet outside the app shell (body.rk-printing) and removes it afterwards; nothing is stored. */
(() => {
  'use strict';
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ui = { sel: 'brb' };

  const th = (ar, en, o) => `<th scope="col"${o && o.cs ? ` colspan="${o.cs}"` : ''}${o && o.rs ? ` rowspan="${o.rs}"` : ''}>${esc(X(ar, en))}</th>`;
  const blanks = (n, cols) => Array.from({ length: n }, () => `<tr>${'<td></td>'.repeat(cols)}</tr>`).join('');
  const unit = () => `<p class="rk-pf-meta">${X('الوحدة: ', '(Unit: ')}<span class="rk-pf-line"></span>${X('', ')')}</p>`;
  const tbl = (head, body, foot) => `<table class="rk-pf-table"><thead>${head}</thead><tbody>${body}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table>`;
  const totRow = (label, cols, span) => `<tr class="tot"><th scope="row" colspan="${span}">${esc(label)}</th>${'<td></td>'.repeat(cols)}</tr>`;
  const std = (a, b, c3, c4, c5, n) => tbl(`<tr>${th('التاريخ', 'Date')}${th('التفاصيل', 'Details')}${th('رقم المستند', 'Voucher No.')}${th(a[0], a[1])}${th(b[0], b[1])}${th(c3[0], c3[1])}</tr>`, blanks(n || 22, 6));

  /* id -> {ar, en, landscape, html()} in the manual's order */
  const FORMS = [
    { id: 'brb', ar: 'السجل الأساسي', en: 'BASIC RECORD BOOK', land: true, html: () => unit() + tbl(
      `<tr><th rowspan="2" scope="col">${X('التاريخ', 'Date')}</th><th rowspan="2" scope="col">${X('التفاصيل', 'Details')}</th><th rowspan="2" scope="col">${X('رقم المستند', 'Voucher No.')}</th><th colspan="3" scope="colgroup">${X('النقد', 'Cash')}</th><th colspan="3" scope="colgroup">${X('المصرف', 'Bank')}</th><th rowspan="2" scope="col">${X('المبيعات', 'Sales')}</th><th rowspan="2" scope="col">${X('تكاليف المواد', 'Material Costs')}</th><th rowspan="2" scope="col">${X('تكاليف العمالة', 'Labour Costs')}</th><th rowspan="2" scope="col">${X('النفقات العامة', 'Overhead Expenses')}</th><th colspan="3" scope="colgroup">${X('ضريبة القيمة المضافة', 'VAT')}</th></tr>
       <tr>${[0, 1].map(() => `${th('وارد', 'IN')}${th('صادر', 'OUT')}${th('الرصيد', 'BALANCE')}`).join('')}${th('وارد', 'IN')}${th('صادر', 'OUT')}${th('الرصيد', 'BALANCE')}</tr>`, blanks(14, 16), totRow(X('المجموع', 'Total'), 13, 3)) },
    { id: 'car', ar: 'سجل حسابات العملاء', en: 'CUSTOMERS’ ACCOUNTS RECORD', html: () => `<div class="rk-pf-fields"><p>${X('الزبون: ', 'Customer: ')}<span class="rk-pf-line wide"></span></p><p>${X('العنوان: ', 'Address: ')}<span class="rk-pf-line wide"></span></p><p>${X('رقم الهاتف: ', 'Tel. number: ')}<span class="rk-pf-line wide"></span></p><p>${X('حدّ الائتمان: ', 'Credit limit: ')}<span class="rk-pf-line"></span> &nbsp; ${X('المهلة: ', 'Time limit: ')}<span class="rk-pf-line"></span></p></div>` + tbl(`<tr>${th('التاريخ', 'Date')}${th('التفاصيل', 'Details')}${th('الكمية', 'Quantity')}${th('البيع بالأجل ($)', 'Credit sales ($)')}${th('المبلغ المدفوع ($)', 'Amount paid ($)')}${th('الرصيد ($)', 'Balance ($)')}${th('التوقيع', 'Signature')}</tr>`, blanks(20, 7)) },
    { id: 'dcsr', ar: 'سجل المبيعات النقدية اليومية', en: 'DAILY CASH SALES RECORD', html: () => `<p class="rk-pf-meta">${X('التاريخ: ', 'Date: ')}<span class="rk-pf-line"></span></p>` + tbl(`<tr><th rowspan="2" scope="col">${X('الصنف (1)', 'Item (1)')}</th><th rowspan="2" colspan="2" scope="col">${X('الكمية المباعة (2)', 'Quantity sold (2)')}</th><th rowspan="2" scope="col">${X('سعر الوحدة ($) (3)', 'Unit price ($) (3)')}</th><th rowspan="2" scope="col">${X('نسبة الضريبة (%)', 'VAT rate (%)')}</th><th colspan="3" scope="colgroup">${X('المبلغ', 'Amount')}</th></tr><tr>${th('المبيعات ($) (5)', 'Sales ($) (5)')}${th('الضريبة ($) (6)', 'VAT ($) (6)')}${th('الإجمالي ($) (7)', 'Total ($) (7)')}</tr>`, blanks(19, 8), totRow(X('المجموع', 'Total'), 3, 5)) },
    { id: 'asset', ar: 'سجل الأصول', en: 'ASSET REGISTER', html: () => `<p class="rk-pf-meta">${X('التاريخ: ', 'Date: ')}<span class="rk-pf-line"></span></p>` + tbl(`<tr>${th('اسم الأصل (1)', 'Name of asset (1)')}${th('الرقم التسلسلي (2)', 'Serial number (2)')}${th('سنة الشراء (3)', 'Year bought (3)')}${th('تكلفة الشراء ($) (4)', 'Cost of purchase ($) (4)')}${th('سنوات الاستخدام (5)', 'Years to be used (5)')}${th('الإهلاك السنوي ($) (6)', 'Depreciation per year ($) (6)')}${th('مجمع الإهلاك ($) (7)', 'Accumulated depreciation ($) (7)')}${th('القيمة المتبقية ($) (8)', 'Remaining value ($) (8)')}</tr>`, blanks(16, 8), totRow(X('المجموع', 'Total'), 5, 3)) },
    { id: 'salary', ar: 'سجل الأجور', en: 'SALARY REGISTER', html: () => {
      const grp = (lbl) => `<tr class="grp"><th scope="colgroup" colspan="5">${esc(lbl)}</th></tr>`;
      const sub = (lbl) => `<tr class="sub"><th scope="rowgroup" colspan="5">${esc(lbl)}</th></tr>`;
      return `<p class="rk-pf-meta">${X('الشهر: ', 'Month: ')}<span class="rk-pf-line"></span> &nbsp; ${X('(الوحدة: ', '(Unit: ')}<span class="rk-pf-line short"></span>)</p>` + tbl(`<tr>${th('الاسم', 'Name')}${th('الأجور', 'Wages')}${th('المزايا', 'Benefits')}${th('التأمين', 'Insurance')}${th('الإجمالي', 'Total')}</tr>`,
        grp(X('عمالة الإنتاج', 'PRODUCTION LABOUR')) + sub(X('عمالة مباشرة', 'Direct Labour')) + blanks(4, 5) + totRow(X('إجمالي تكاليف العمالة المباشرة', 'Total Direct Labour Costs'), 4, 1) +
        sub(X('عمالة غير مباشرة', 'Indirect Labour')) + blanks(4, 5) + totRow(X('إجمالي تكاليف العمالة غير المباشرة', 'Total Indirect Labour Cost'), 4, 1) +
        grp(X('العمالة غير المرتبطة بالإنتاج', 'NON-PRODUCTION LABOUR')) + blanks(4, 5) + totRow(X('إجمالي تكاليف العمالة غير المرتبطة بالإنتاج', 'Total Non-Production Labour Cost'), 4, 1)); } },
    { id: 'inventory', ar: 'سجل المخزون', en: 'INVENTORY RECORD', html: () => unit() + std(['وارد', 'In'], ['صادر', 'Out'], ['الرصيد', 'Balance']) },
    { id: 'dcr', ar: 'سجل التكاليف التفصيلي', en: 'DETAILED COST RECORD', land: true, html: () => unit() + tbl(
      `<tr><th rowspan="2" scope="col">${X('التاريخ', 'Date')}</th><th rowspan="2" scope="col">${X('التفاصيل', 'Details')}</th><th rowspan="2" scope="col">${X('رقم المستند', 'Voucher No.')}</th><th colspan="3" scope="colgroup">${X('تكاليف المواد المباشرة', 'Direct Material Costs')}</th><th colspan="3" scope="colgroup">${X('تكاليف العمالة المباشرة', 'Direct Labour Costs')}</th><th rowspan="2" scope="col">${X('مصروفات التصنيع غير المباشرة', 'Indirect Manufacturing Expenses')}</th><th rowspan="2" scope="col">${X('النفقات العامة', 'Overhead Expenses')}</th></tr>
       <tr>${Array.from({ length: 6 }, () => `<th scope="col">${X('المنتج ........', 'Product ........')}</th>`).join('')}</tr>`, blanks(18, 11)) },
    { id: 'loan', ar: 'سجل القروض', en: 'LOAN RECORD', html: () => unit() + std(['القرض', 'Loan'], ['المبلغ المدفوع', 'Amount paid'], ['الرصيد', 'Balance']) },
    { id: 'creditors', ar: 'سجل الدائنين', en: 'CREDITORS’ RECORD', html: () => unit() + std(['الشراء بالأجل', 'Credit purchase'], ['المبلغ المدفوع', 'Amount paid'], ['الرصيد', 'Balance']) },
    { id: 'tax', ar: 'سجل الضرائب المستحقة', en: 'TAX PAYABLE RECORD', html: () => unit() + std(['الضريبة المستحقة', 'Tax payable'], ['المبلغ المدفوع', 'Amount paid'], ['الرصيد', 'Balance']) }
  ];
  const footer = () => `<p class="rk-pf-credit">${X('المصدر: منظمة العمل الدولية (ILO)، دليل «حسّن مشروعك» – مسك السجلات، رخصة CC BY-SA 3.0 IGO. هذا تكييف لا يحظى بتأييد المنظمة، وترجمته أولية وغير رسمية.', 'Source: International Labour Office (ILO), Improve Your Business – Record Keeping, CC BY-SA 3.0 IGO. This adaptation is not endorsed by the ILO and its translation is not official.')}</p>`;
  const sheet = (f) => `<section class="rk-pf-sheet" aria-label="${esc(X(f.ar, f.en))}"><h2 class="rk-pf-title">${esc(X(f.ar, f.en))}${lang() === 'ar' ? `<span class="rk-pf-en" translate="no" dir="ltr">${esc(f.en)}</span>` : ''}</h2>${f.html()}${footer()}</section>`;

  let area = null; let styleEl = null;
  function cleanup() {
    document.body.classList.remove('rk-printing');
    if (area && area.parentNode) area.parentNode.removeChild(area);
    if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    area = null; styleEl = null;
  }
  function printHtml(html, landscape) {
    cleanup();
    area = document.createElement('div'); area.className = 'rk-printarea'; area.setAttribute('dir', document.documentElement.dir || (lang() === 'en' ? 'ltr' : 'rtl')); area.innerHTML = html;
    document.body.appendChild(area);
    styleEl = document.createElement('style'); styleEl.textContent = '@page{size:A4 ' + (landscape ? 'landscape' : 'portrait') + ';margin:10mm}'; document.head.appendChild(styleEl);
    document.body.classList.add('rk-printing');
    window.addEventListener('afterprint', cleanup, { once: true });
    const mine = area;
    try { window.print(); } finally { setTimeout(() => { if (area === mine) cleanup(); }, 30000); } /* fallback only: afterprint normally cleans up */
  }
  const printForm = (id) => { const f = FORMS.find((x) => x.id === id); if (f) printHtml(sheet(f), !!f.land); };
  const printAll = () => printHtml(FORMS.map(sheet).join(''), false);
  function printPlan(rows) {
    const body = (rows.length ? rows : []).map((r) => `<tr><td>${esc(r.what)}</td><td>${esc(r.how)}</td><td>${esc(r.who)}</td><td>${esc(r.when)}</td></tr>`).join('') + blanks(Math.max(0, 8 - rows.length), 4);
    printHtml(`<section class="rk-pf-sheet"><h2 class="rk-pf-title">${X('خطة لتحسين مسك السجلات', 'Plan to improve your record keeping')}</h2>${tbl(`<tr>${th('ماذا: ما المشكلة؟', 'WHAT is the problem?')}${th('كيف: كيف تحلّ المشكلة؟', 'HOW do you solve the problem?')}${th('من: من سيحلّ المشكلة؟', 'WHO will solve the problem?')}${th('متى: متى ستُحلّ المشكلة؟', 'WHEN will the problem be solved?')}</tr>`, body)}${footer()}</section>`, true);
  }

  /* ---------- the Forms-page panel ---------- */
  function render() {
    const cur = FORMS.find((f) => f.id === ui.sel) || FORMS[0];
    return `<section class="rk-panel rk-printpanel" aria-labelledby="rk-pf-h"><div class="rk-panel-head"><h3 id="rk-pf-h">${X('نماذج فارغة للطباعة (10 نماذج)', 'Printable blank forms (10 forms)')}</h3></div>
      <p class="rk-small">${X('هذه نماذج فارغة بحسب ترتيب الدليل (الصفحات 77–86) لطباعتها وملئها بخط اليد. لا تتضمن بياناتك المحفوظة.', 'These are blank forms in the manual’s order (pages 77–86) to print and fill in by hand. They do not include your saved data.')}</p>
      <div class="rk-actions"><label for="rk-pf-sel">${X('النموذج', 'Form')}</label>
        <select id="rk-pf-sel" class="rk-pr-in" data-pf-sel>${FORMS.map((f, i) => `<option value="${f.id}"${f.id === cur.id ? ' selected' : ''}>${i + 1}. ${esc(X(f.ar, f.en))}</option>`).join('')}</select>
        <button type="button" class="rk-btn primary" data-pf-act="print">${X('طباعة هذا النموذج', 'Print this form')}</button>
        <button type="button" class="rk-btn" data-pf-act="print-all">${X('طباعة النماذج العشرة', 'Print all ten forms')}</button></div>
      <div class="rk-pf-preview" role="region" tabindex="0" aria-label="${esc(X('معاينة النموذج', 'Form preview'))}">${sheet(cur)}</div></section>`;
  }
  function bind(root, ctx) {
    root.addEventListener('change', (e) => { const t = e.target; if (t && t.matches && t.matches('[data-pf-sel]')) { ui.sel = t.value; ctx.refresh('[data-pf-sel]'); } });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pf-act]'); if (!b || !root.contains(b)) return;
      if (b.dataset.pfAct === 'print') printForm(ui.sel); else if (b.dataset.pfAct === 'print-all') printAll();
    });
  }
  window.SIYBRKPrint = { FORMS: FORMS.map((f) => ({ id: f.id, ar: f.ar, en: f.en })), render, bind, printForm, printAll, printPlan, sheetHtml: (id) => { const f = FORMS.find((x) => x.id === id); return f ? sheet(f) : ''; }, ui };
})();
