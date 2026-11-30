/* IYB Record Keeping - Phase 5: "Use Records to Improve Your Business" (manual Part III, pp.49-59) as interactive, educational statements.
   Cash check (p.49-50), Debtors (p.51), Profit and Loss Statement with Gross / Net Profit (pp.51-54), Tax Payable (p.55), Balance Sheet in ten steps (pp.56-58).
   Only formulas the manual states are used:
     Gross Profit = Sales - Material Costs - Labour Costs;  Net Profit = Gross Profit - Overhead Expenses;
     Income tax payable = Net Profit x tax rate (rate typed by the learner - NO rate is assumed);  Net Income = Net Profit - tax;
     VAT payable = final balance of the VAT column;  Balance Sheet steps 1-10 (assets, liabilities, Net worth = Total assets - Total liabilities).
   Every figure shows where it comes from. Arabic is a PRELIMINARY translation. Stored (learner input only) under analysis.* in the module's own key.
   Scoped under .rk-root. */
(() => {
  'use strict';
  const store = window.SIYBRecordKeepingStore; const F = window.SIYBRKForms; if (!store || !F || !F.h) return;
  const { get, num, isObj, c100, esc, X, T, B, norm } = F.h;
  const { fmt, parseMoney, parseDate, brb, compute, cols, car } = F;
  const BK = () => window.SIYBRKBooks;

  /* ---------- pure engines (cents) ---------- */
  const MONTHS = [['all', B('كل القيود', 'All entries')], ['jan', B('كانون الثاني (1)', 'January (1)')], ['feb', B('شباط (2)', 'February (2)')], ['mar', B('آذار (3)', 'March (3)')], ['apr', B('نيسان (4)', 'April (4)')], ['may', B('أيار (5)', 'May (5)')], ['jun', B('حزيران (6)', 'June (6)')], ['jul', B('تموز (7)', 'July (7)')], ['aug', B('آب (8)', 'August (8)')], ['sep', B('أيلول (9)', 'September (9)')], ['oct', B('تشرين الأول (10)', 'October (10)')], ['nov', B('تشرين الثاني (11)', 'November (11)')], ['dec', B('كانون الأول (12)', 'December (12)')]];
  const monthIndex = (k) => Math.max(0, MONTHS.findIndex((m) => m[0] === k));
  function monthOf(date) { const t = norm(date); let m = /^(\d{1,2})\/(\d{1,2})/.exec(t); if (m) return +m[2]; m = /^\d{4}-(\d{2})-\d{2}$/.exec(t); return m ? +m[1] : 0; }
  /** Column totals of the Basic Record Book for the chosen month (0 = all entries). */
  function plTotals(rows, vatReg, month) {
    const t = { sales: 0, mat: 0, lab: 0, ovh: 0 }; let n = 0;
    rows.forEach((r) => { if (month && monthOf(r.date) !== month) return; const c = cols(r, vatReg); t.sales += c.sales; t.mat += c.mat; t.lab += c.lab; t.ovh += c.ovh; n++; });
    return { t, n, all: rows.length };
  }
  const plCalc = (v) => { const gross = v.sales - v.mat - v.lab; return { gross, net: gross - v.ovh }; };
  /** rateH = tax rate in hundredths of a percent (15% = 1500) or null when not entered. */
  function taxCalc(netC, rateH) {
    if (rateH === null || rateH === undefined) return { state: 'norate', tax: 0, income: netC };
    if (netC <= 0) return { state: 'noprofit', tax: 0, income: netC };
    const tax = Math.round(netC * rateH / 10000); return { state: 'ok', tax, income: netC - tax };
  }
  function parseRate(s) { const t = norm(s).replace(/\s|%/g, ''); if (!/^\d{1,3}(\.\d{1,2})?$/.test(t)) return null; const v = Math.round(parseFloat(t) * 100); return v >= 0 && v <= 10000 ? v : null; }
  const cashCalc = (recordedC, countedC) => { const diff = countedC - recordedC; return { diff, state: diff === 0 ? 'same' : diff < 0 ? 'less' : 'more' }; };
  function debtorsCalc(customers) {
    const lines = customers.map((c) => { const lim = c100(c.limit); const status = c.bal < 0 ? 'over-paid' : lim <= 0 ? 'nolimit' : c.bal > lim ? 'over' : c.bal === lim ? 'reached' : 'within'; return { c, lim, bal: c.bal, status, avail: lim > 0 ? Math.max(0, lim - c.bal) : null }; });
    return { lines, total: lines.reduce((s, l) => s + l.bal, 0) };
  }
  const bsCalc = (i) => { const assets = i.cash + i.ar + i.inv + i.prop; const liab = i.ap + i.tax + i.loans; return { assets, liab, net: assets - liab }; };

  /* ---------- state ---------- */
  const ui = { tab: 'cash', err: {}, det: {} };
  const A = (p, d) => get('analysis.' + p, d);
  const ovr = (k) => { const v = A(k, null); return v === null || !Number.isFinite(v) ? null : v; };
  const TABS = [['cash', B('إدارة النقد', 'Manage your cash')], ['debtors', B('إدارة المدينين', 'Manage your debtors')], ['pl', B('قائمة الأرباح والخسائر', 'Profit and Loss Statement')], ['tax', B('الضريبة المستحقة', 'Tax Payable')], ['balance', B('الميزانية العمومية', 'Balance Sheet')]];
  /* learner inputs -> storage path + type */
  const INPUTS = {
    'cash.counted': { type: 'money' }, 'cash.date': { type: 'date' }, 'cash.note': { type: 'note' },
    'pl.period': { type: 'text' }, 'pl.month': { type: 'month' }, 'pl.o.sales': { type: 'money' }, 'pl.o.mat': { type: 'money' }, 'pl.o.lab': { type: 'money' }, 'pl.o.ovh': { type: 'money' },
    'tax.rate': { type: 'rate' }, 'bs.asOf': { type: 'date' }, 'bs.o6': { type: 'money' }, 'bs.o7': { type: 'money' }
  };
  const E = { money: B('أدخل مبلغاً صحيحاً (صفر أو أكثر، رقمان عشريان كحد أقصى).', 'Enter a valid amount (zero or more, at most two decimals).'), date: B('أدخل تاريخاً صحيحاً مثل 10/11 أو 10/11/2026.', 'Enter a valid date such as 10/11 or 10/11/2026.'), rate: B('أدخل نسبة بين 0 و100 (رقمان عشريان كحد أقصى).', 'Enter a rate between 0 and 100 (at most two decimals).') };

  /* ---------- views ---------- */
  const fld = (key, label, val, attrs, hint) => {
    const id = 'rk-an-' + key.replace(/\./g, '-'); const err = ui.err[key];
    return `<div class="rk-fld"><label for="${id}">${label}</label><input id="${id}" data-an-f="${key}" type="text" ${attrs || ''} autocomplete="off" value="${esc(val ?? '')}"${err ? ` aria-invalid="true" aria-describedby="${id}-e"` : ''}>${hint ? `<span class="rk-small">${hint}</span>` : ''}${err ? `<span class="rk-ferr" id="${id}-e" role="alert">${esc(T(err))}</span>` : ''}</div>`;
  };
  const valOf = (v) => (v === null || v === undefined ? '' : String(v));
  const src = (t) => `<span class="rk-src">${t}</span>`;
  const bf = () => { const b = brb(); return { b, c: compute(b.rows, b.openCash, b.openBank, b.vat) }; };

  function viewCash() {
    const { b, c } = bf(); const rawC = A('cash.counted', null); const counted = rawC === null || !Number.isFinite(rawC) ? null : c100(rawC); const res = counted === null ? null : cashCalc(c.cash, counted);
    const msg = !res ? `<p class="rk-small">${X('أدخل المبلغ الذي في صندوق النقد لترى المقارنة.', 'Enter the money in your cash box to see the comparison.')}</p>`
      : res.state === 'same' ? `<p class="rk-ok" role="status">✓ ${X('المبلغ في الصندوق يطابق الرصيد المسجَّل.', 'The money in the cash box agrees with the recorded cash balance.')}</p>`
      : `<p class="rk-warn" role="status">⚠ ${res.state === 'less' ? X('النقد في الصندوق أقل مما ينبغي. الفرق: ', 'There is less cash in the cash box than there should be. Difference: ') : X('النقد في الصندوق أكثر من الرصيد المسجَّل. الفرق: ', 'There is more cash in the cash box than the recorded balance. Difference: ')}<bdi id="rk-cash-diff">${fmt(Math.abs(res.diff))}</bdi></p>
        <p class="rk-small">${X('الخطوات (ص 50): ', 'Steps (p. 50): ')}${X('راجع أولاً كل المبالغ على كل مستند وفي السجل الأساسي، ثم أعد حساب أرصدة النقد، وإن بقي فرق فابحث عن السبب.', 'First check all the amounts on each voucher and in your Basic Record Book, then do the calculation for cash balances again. If there is still a difference, try to find the reason.')}</p>
        ${res.state === 'less' ? `<p class="rk-small"><strong>${X('أسباب ممكنة ذكرها الدليل (ص 50):', 'Possible reasons given in the manual (p. 50):')}</strong></p><ul class="rk-pre"><li>${X('أخطأ صاحب المشروع أو العاملون عند تسجيل المستندات.', 'The owner or employees made a mistake when recording the vouchers.')}</li><li>${X('نسي صاحب المشروع أو العاملون استلام مال من زبون.', 'The owner or employees forgot to get money from a customer.')}</li><li>${X('أُعطي زبون أو مورّد أو غيرهما باقٍ زائد.', 'Too much change was given to a customer, supplier or someone else.')}</li><li>${X('سرق شخص مالاً من صندوق النقد.', 'Someone stole money from the cash box.')}</li></ul>` : ''}`;
    return `<h4>${X('إدارة نقدك (ص 49–50)', 'Manage your cash (pp. 49–50)')}</h4>
      <p class="rk-small">${X('في نهاية اليوم قارن الرقم في آخر خلية من عمود «رصيد النقد» في السجل الأساسي بالمال الموجود فعلاً في صندوق النقد.', 'At the end of the day, compare the amount in the last cell of the “Cash balance” column with the money you have in your cash box.')}</p>
      <ul class="rk-pre"><li>${X('رصيد النقد المسجَّل: ', 'Recorded cash balance: ')}<strong><bdi id="rk-cash-rec">${fmt(c.cash, true)}</bdi></strong> ${src(X('المصدر: السجل الأساسي — الرصيد المنقول + النقد الوارد − النقد الصادر (' + b.rows.length + ' قيداً)', 'Source: Basic Record Book — brought-forward balance + Cash in − Cash out (' + b.rows.length + ' entries)'))}</li></ul>
      <div class="rk-frow">${fld('cash.counted', X('المال في صندوق النقد (عدّه الآن)', 'Money in your cash box (count it now)'), valOf(rawC), 'inputmode="decimal"')}${fld('cash.date', X('التاريخ (اختياري)', 'Date (optional)'), A('cash.date', ''), 'inputmode="numeric" placeholder="26/10"')}</div>
      <div id="rk-cash-result" role="status" aria-live="polite">${msg}</div>
      <div class="rk-fld"><label for="rk-an-cash-note">${X('ملاحظاتك: ما السبب برأيك؟ (اختياري)', 'Your notes: what do you think the reason is? (optional)')}</label><textarea id="rk-an-cash-note" data-an-f="cash.note" rows="3" maxlength="500">${esc(A('cash.note', ''))}</textarea></div>
      <p class="rk-small">${X('تنبيه: الرصيد المحسوب من القيود المُدخَلة لا يثبت أن النقد الفعلي صحيح؛ العدّ الفعلي للمال هو الذي يكشف الفرق.', 'Note: the balance calculated from the entries does not prove that the real cash is correct; counting the real money is what reveals a difference.')}</p>`;
  }

  const STATUS = { within: B('ضمن الحد', 'Within the limit'), reached: B('بلغ حد الائتمان — لا تمنحه ائتماناً إضافياً حتى يدفع', 'Reached the credit limit — do not extend more credit until he/she pays'), over: B('تجاوز حد الائتمان', 'Over the credit limit'), nolimit: B('لم يُحدَّد حد ائتمان', 'No credit limit entered'), 'over-paid': B('دفع أكثر مما عليه (رصيد سالب)', 'Paid more than owed (negative balance)') };
  function viewDebtors() {
    const d = debtorsCalc(car());
    const rows = d.lines.map((l) => `<tr data-cust="${esc(l.c.id)}"><th scope="row">${esc(l.c.name || '—')}</th><td><bdi>${esc(l.c.tel) || '—'}</bdi></td><td class="rk-num">${l.lim ? fmt(l.lim) : '—'}</td><td class="rk-num"><strong>${fmt(l.bal, true)}</strong></td><td class="rk-num">${l.avail === null ? '—' : fmt(l.avail)}</td><td class="${l.status === 'within' || l.status === 'nolimit' ? '' : 'rk-warn'}">${l.status === 'within' || l.status === 'nolimit' ? '' : '⚠ '}${esc(T(STATUS[l.status]))}</td></tr>`).join('');
    return `<h4>${X('إدارة المدينين (ص 51)', 'Manage your debtors (p. 51)')}</h4>
      <p class="rk-small">${X('يخبرك سجل حسابات العملاء بدقة كم يدين لك كل زبون، ومن يتأخر عادة عن الدفع، ومن بلغ حد ائتمانه فلا تمنحه ائتماناً إضافياً حتى يدفع. راجع السجل وذكّر زبائنك بالدفع في موعده.', 'Your Customers’ Accounts Record tells you exactly how much a customer owes you, which customers often pay their debt on time and which customers have reached their credit limit so that you know not to extend any more credit to them until they make a payment. Review the record and remind your credit customers to pay their accounts on time.')}</p>
      ${d.lines.length ? `<div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('أرصدة الزبائن', 'Customer balances'))}"><table class="rk-table"><caption>${X('أرصدة الزبائن من سجل حسابات العملاء', 'Customer balances from the Customers’ Accounts Record')}</caption><thead><tr><th scope="col">${X('الزبون', 'Customer')}</th><th scope="col">${X('الهاتف', 'Tel.')}</th><th scope="col">${X('حد الائتمان', 'Credit limit')}</th><th scope="col">${X('الرصيد المستحق', 'Balance owed')}</th><th scope="col">${X('ائتمان متاح', 'Credit left')}</th><th scope="col">${X('الحالة', 'Status')}</th></tr></thead><tbody>${rows}</tbody><tfoot><tr class="rk-tot"><th scope="row" colspan="3">${X('المجموع = الحسابات المدينة (Accounts Receivable)', 'Total = Accounts Receivable')}</th><td class="rk-num"><strong id="rk-debt-total">${fmt(d.total, true)}</strong></td><td></td><td></td></tr></tfoot></table></div>
      <p class="rk-small">${src(X('المصدر: سجل حسابات العملاء — مجموع الأرصدة الحالية لكل زبون. الحالة: مقارنة الرصيد بحد الائتمان الذي أدخلته (دون أي قاعدة للتأخر في الدفع).', 'Source: Customers’ Accounts Record — the sum of each customer’s current balance. Status: the balance compared with the credit limit you entered (no late-payment rule is applied).'))}</p>`
    : `<p class="rk-empty">${X('لا زبائن في سجل حسابات العملاء بعد. أضفهم من تبويب «سجل حسابات العملاء» في صفحة النماذج.', 'No customers in the Customers’ Accounts Record yet. Add them in the “Customers’ Accounts Record” tab of the Forms page.')}</p>`}`;
  }

  function plState() {
    const { b } = bf(); const month = monthIndex(A('pl.month', 'all')); const tt = plTotals(b.rows, b.vat, month);
    const o = { sales: ovr('pl.o.sales'), mat: ovr('pl.o.mat'), lab: ovr('pl.o.lab'), ovh: ovr('pl.o.ovh') };
    const from = { sales: tt.t.sales, mat: tt.t.mat, lab: tt.t.lab, ovh: tt.t.ovh }; const v = {}; const typed = {};
    Object.keys(from).forEach((k) => { typed[k] = o[k] !== null; v[k] = typed[k] ? c100(o[k]) : from[k]; });
    return Object.assign({ b, month, tt, v, typed, o }, plCalc(v));
  }
  const srcLine = (s, k, label) => (s.typed[k] ? src(X('أدخلته أنت', 'Typed by you')) : src(X('السجل الأساسي — مجموع عمود «' + label[0] + '» (' + s.tt.n + ' من ' + s.tt.all + ' قيداً)', 'Basic Record Book — total of the “' + label[1] + '” column (' + s.tt.n + ' of ' + s.tt.all + ' entries)')));
  function viewPl() {
    const s = plState(); const sign = (c) => fmt(c, true);
    const L = { sales: ['المبيعات', 'Sales'], mat: ['تكاليف المواد', 'Material Costs'], lab: ['تكاليف العمالة', 'Labour Costs'], ovh: ['النفقات العامة', 'Overhead Expenses'] };
    const loss = s.net < 0;
    const row = (no, k, minus) => `<tr><td class="rk-num">${no}</td><th scope="row">${X(L[k][0], L[k][1])}</th><td class="rk-num" id="rk-pl-${k}">${minus && s.v[k] ? '– ' : ''}${fmt(s.v[k])}</td><td>${srcLine(s, k, L[k])}</td></tr>`;
    const inputs = ['sales', 'mat', 'lab', 'ovh'].map((k) => fld('pl.o.' + k, X(L[k][0], L[k][1]), valOf(s.o[k]), 'inputmode="decimal"')).join('');
    return `<h4>${X('قائمة الأرباح والخسائر (ص 51–54)', 'Profit and Loss Statement (pp. 51–54)')}</h4>
      <p class="rk-small">${X('المبيعات ليست الربح: اطرح كل التكاليف من دخل المبيعات لتعرف هل مشروعك رابح أم خاسر. تُحسب القائمة في نهاية كل سنة مالية، ويمكن حسابها شهرياً أو كل ثلاثة أو ستة أشهر. معظم أرقامها من السجل الأساسي.', 'Sales are not the same as profit: subtract the amount of all costs from your sales income to know whether your business is profitable or is losing money. Do a Profit and Loss Statement at the end of every financial year; you can also do it every month, after three months, or after six months. Most amounts come from the Basic Record Book.')}</p>
      <div class="rk-frow">${fld('pl.period', X('الفترة (للعنوان)', 'Period (for the heading)'), A('pl.period', ''), 'placeholder="1/1/13 - 31/12/13"')}<div class="rk-fld"><label for="rk-an-pl-month">${X('أي قيود تُحسب؟ (حسب شهر التاريخ)', 'Which entries? (by the month of the date)')}</label><select id="rk-an-pl-month" data-an-f="pl.month">${MONTHS.map((m) => `<option value="${m[0]}"${A('pl.month', 'all') === m[0] ? ' selected' : ''}>${esc(T(m[1]))}</option>`).join('')}</select></div></div>
      <div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('قائمة الأرباح والخسائر', 'Profit and Loss Statement'))}"><table class="rk-table rk-pl-table"><caption>${X('قائمة الأرباح والخسائر', 'PROFIT AND LOSS STATEMENT')}${A('pl.period', '') ? ' – ' + esc(A('pl.period', '')) : ''}</caption><thead><tr><th scope="col">#</th><th scope="col">${X('البند', 'Item')}</th><th scope="col">${X('المبلغ', 'Amount')}</th><th scope="col">${X('المصدر وطريقة الحساب', 'Source and how it is calculated')}</th></tr></thead><tbody>
        ${row(1, 'sales', false)}${row(2, 'mat', true)}${row(3, 'lab', true)}
        <tr class="rk-tot"><td></td><th scope="row">${X('الربح الإجمالي (Gross Profit)', 'Gross Profit')}</th><td class="rk-num"><strong id="rk-pl-gross">${sign(s.gross)}</strong></td><td>${src(X('المبيعات − تكاليف المواد − تكاليف العمالة', 'Sales − Material Costs − Labour Costs'))}</td></tr>
        ${row(4, 'ovh', true)}
        <tr class="rk-tot"><td></td><th scope="row">${loss ? X('خسارة (Net Loss)', 'Loss') : X('صافي الربح (Net Profit)', 'Net Profit')}</th><td class="rk-num"><strong id="rk-pl-net">${sign(s.net)}</strong></td><td>${src(X('الربح الإجمالي − النفقات العامة', 'Gross Profit − Overhead Expenses'))}</td></tr></tbody></table></div>
      ${loss ? `<p class="rk-warn" role="status">⚠ ${X('التكاليف أكبر من المبيعات: يُظهر مشروعك خسارة. الرقم بين قوسين.', 'Costs are higher than sales: your business shows a loss. The figure is shown in brackets.')}</p>` : ''}
      <p class="rk-small">${X('الربح الإجمالي يجب أن يكفي لدفع النفقات العامة؛ وصافي الربح هو ما يبقى بعد النفقات العامة ويبيّن النتيجة الكلية لمشروعك. أما الضريبة فتُخصم من صافي الربح لنحصل على صافي الدخل (تبويب الضريبة). وليس الربح هو النقد في الصندوق (تبويب النقد).', 'The Gross Profit must be high enough to pay for all Overhead Expenses; Net Profit shows the total result of your business. Tax is deducted from Net Profit to get Net Income (Tax tab). Profit is also not the cash in your cash box (Cash tab).')}</p>
      <p class="rk-small">${X('المبيعات هنا من عمود «المبيعات» في السجل الأساسي (بعد استثناء ضريبة القيمة المضافة إن كنت مسجَّلاً فيها). لتجارة الجملة والتجزئة لا تُدخَل تكاليف عمالة؛ تُسجَّل الأجور والرواتب كلها في «النفقات العامة» (ص 54). تُحسب الأشهر بحسب الشهر في تاريخ القيد دون اعتبار للسنة.', 'Sales are taken from the “Sales” column of the Basic Record Book (VAT is excluded if you are VAT registered). A retailer or wholesaler has no Labour Costs: wages and salaries go under Overhead Expenses (p. 54). Months are matched on the month of the entry date; the year is not considered.')}</p>
      <details class="rk-det" data-an-det="pl"${ui.det.pl || Object.values(s.o).some((x) => x !== null) || Object.keys(ui.err).some((k) => k.startsWith('pl.o.')) ? ' open' : ''}><summary>${X('استبدال رقم بمجموعك الخاص (مثلاً مجموع الأشهر الاثني عشر)', 'Replace a figure with your own total (for example the total of the twelve months)')}</summary><p class="rk-small">${X('اترك الحقل فارغاً لاستعمال السجل الأساسي.', 'Leave a field empty to use the Basic Record Book.')}</p><div class="rk-frow">${inputs}</div></details>`;
  }

  function viewTax() {
    const s = plState(); const rawRate = A('tax.rate', null); const rateH = rawRate === null || !Number.isFinite(rawRate) ? null : Math.round(rawRate * 100); const t = taxCalc(s.net, rateH); const { b, c } = bf();
    const calc = t.state === 'ok' ? `<ul class="rk-pre"><li>${X('صافي الربح: ', 'Net Profit: ')}<bdi id="rk-tax-net">${fmt(s.net, true)}</bdi> × ${X('نسبة الضريبة: ', 'Tax rate: ')}<bdi>${rawRate}%</bdi> = ${X('ضريبة الدخل المستحقة: ', 'Income tax payable: ')}<strong><bdi id="rk-tax-pay">${fmt(t.tax)}</bdi></strong></li><li>${X('صافي الدخل (Net Income) = صافي الربح − الضريبة = ', 'Net Income = Net Profit − tax = ')}<strong><bdi id="rk-tax-income">${fmt(t.income, true)}</bdi></strong></li></ul>`
      : t.state === 'noprofit' ? `<p class="rk-warn" role="status" id="rk-tax-msg">⚠ ${X('صافي الربح ليس موجباً، فلا تحسب الأداة ضريبة دخل (لا يتناول الدليل هذه الحالة). صافي الدخل = صافي الربح = ', 'Net Profit is not positive, so the tool calculates no income tax (the manual does not cover this case). Net Income = Net Profit = ')}<bdi id="rk-tax-income">${fmt(t.income, true)}</bdi></p>`
      : `<p class="rk-small" id="rk-tax-msg">${X('أدخل نسبة ضريبة الدخل التي تُطبَّق على مشروعك لتظهر النتيجة. لا تفترض الأداة أي نسبة.', 'Enter the income tax rate that applies to your business to see the result. The tool assumes no rate.')} ${X('صافي الربح الحالي: ', 'Current Net Profit: ')}<bdi id="rk-tax-net">${fmt(s.net, true)}</bdi></p>`;
    const vatBal = c.vat;
    const vat = b.vat ? `<p>${X('رصيد عمود «ضريبة القيمة المضافة» النهائي في السجل الأساسي: ', 'Final balance of the “VAT” column in your Basic Record Book: ')}<strong><bdi id="rk-tax-vat">${fmt(vatBal, true)}</bdi></strong></p><p class="rk-small">${vatBal < 0 ? X('الرصيد السالب بين قوسين هو ضريبة القيمة المضافة المستحقة السداد، كما في مثال الدليل (314.6).', 'A negative balance in brackets is the VAT payable, as in the manual’s example (314.6).') : X('الرصيد ليس سالباً. لا يشرح الدليل ما يُفعل بالرصيد الموجب؛ راجع سلطة الضرائب.', 'The balance is not negative. The manual does not explain what to do with a positive balance; ask your tax authority.')} ${src(X('المصدر: السجل الأساسي — ضريبة القيمة المضافة وارد − صادر لكل القيود (' + b.rows.length + ' قيداً)', 'Source: Basic Record Book — VAT in − VAT out over all entries (' + b.rows.length + ' entries)'))}</p>`
      : `<p class="rk-small" id="rk-tax-novat">${X('السجل الأساسي غير مضبوط على «مسجَّل في ضريبة القيمة المضافة»، فلا يوجد عمود ضريبة قيمة مضافة. فعّله في إعدادات السجل الأساسي إن كان مشروعك مسجَّلاً.', 'Your Basic Record Book is not set as VAT registered, so there is no VAT column. Turn it on in the Basic Record Book settings if your business is registered.')}</p>`;
    return `<h4>${X('احسب الضريبة المستحقة (ص 55)', 'Calculate your Tax Payable (p. 55)')}</h4>
      <p class="rk-small">${X('تُخصم الضريبة من صافي الربح، ويُسمّى الناتج صافي الدخل. تحدّد ضريبة الدخل السنوية بضرب صافي الربح لتلك السنة في نسبة ضريبة الدخل المطبَّقة على مشروعك. مثال الدليل: 4,100 × 15% = 615.', 'Tax is deducted from Net Profit; the amount thus obtained is called Net Income. You determine the income tax for a year by multiplying your Net Profit for that year by the income tax rate applied to your business. Manual example: 4,100 × 15% = 615.')}</p>
      <h5>${X('ضريبة الدخل', 'Income tax')}</h5>
      <ul class="rk-pre"><li>${X('صافي الربح الحالي: ', 'Current Net Profit: ')}<bdi>${fmt(s.net, true)}</bdi> ${src(X('المصدر: قائمة الأرباح والخسائر (تبويب القائمة، بما فيها الشهر المختار وأي مجموع أدخلتَه).', 'Source: Profit and Loss Statement tab (including the chosen month and any total you typed).'))}</li></ul>
      <div class="rk-frow">${fld('tax.rate', X('نسبة ضريبة الدخل المطبَّقة على مشروعك (%)', 'Income tax rate applied to your business (%)'), valOf(rawRate), 'inputmode="decimal" placeholder="15"', X('تأخذ النسبة من سلطة الضرائب في بلدك؛ لا تفترض الأداة أي نسبة.', 'Take the rate from your tax authority; the tool assumes none.'))}</div>
      ${calc}
      <h5>${X('ضريبة القيمة المضافة', 'VAT')}</h5>${vat}
      <p class="rk-small">${X('الربح والنقد والضريبة أمور مختلفة: صافي الربح نتيجة المشروع، والنقد رصيد الصندوق والمصرف، والضريبة التزام تجاه الحكومة. هذه حسابات تعليمية وليست رأياً قانونياً أو ضريبياً؛ سجّل ما تدفعه في «سجل الضرائب المستحقة».', 'Profit, cash and tax are different things: Net Profit is the result of the business, cash is the money in the cash box and bank, and tax is an amount owed to the government. These are educational calculations, not legal or tax advice; record what you owe and pay in the Tax Payable Record.')}</p>`;
  }

  function bsData() {
    const { b, c } = bf(); const Bk = BK(); const SP = Bk.SPECS; const rowsOf = (id) => Bk.readRows(SP[id], Bk.readSet(SP[id]));
    const inv = SP.inventory; const invSet = Bk.readSet(inv); const invR = rowsOf('inventory'); const invC = Bk.calc.inventory(invR, invSet.open);
    const as = rowsOf('asset'); const asC = Bk.calc.asset(as);
    const cr = rowsOf('creditor'); const crC = Bk.calc.ledger(cr, 'purchase'); const tx = rowsOf('tax'); const txC = Bk.calc.ledger(tx, 'tax'); const ln = rowsOf('loan'); const lnC = Bk.calc.ledger(ln, 'loan');
    const o6 = ovr('bs.o6'); const o7 = ovr('bs.o7'); const cu = car(); const d = debtorsCalc(cu);
    const v = { cash: c.cash + c.bank, ar: d.total, inv: invC.bal, prop: asC.tot.rem, ap: o6 === null ? crC.bal : c100(o6), tax: o7 === null ? txC.bal : c100(o7), loans: lnC.bal };
    return { v, parts: { cash: c.cash, bank: c.bank, nc: cu.length, ni: invR.length, na: as.length, nap: cr.length, ntx: tx.length, nl: ln.length, o6, o7, invOpen: c100(invSet.open) }, r: bsCalc(v), b };
  }
  function viewBalance() {
    const d = bsData(); const v = d.v; const p = d.parts; const r = d.r; const sg = (x) => fmt(x, true);
    const row = (no, id, ar, en, amt, srcHtml, strong) => `<tr${strong ? ' class="rk-tot"' : ''}><td class="rk-num">${no}</td><th scope="row">${X(ar, en)}</th><td class="rk-num"><${strong ? 'strong' : 'span'} id="rk-bs-${id}">${sg(amt)}</${strong ? 'strong' : 'span'}></td><td>${srcHtml}</td></tr>`;
    const S = {
      cash: src(X('السجل الأساسي: النقد ' + fmt(p.cash, true) + ' + المصرف ' + fmt(p.bank, true) + ' (الأرصدة النهائية)', 'Basic Record Book: cash ' + fmt(p.cash, true) + ' + bank ' + fmt(p.bank, true) + ' (final balances)')),
      ar: src(X('سجل حسابات العملاء: مجموع الأرصدة الحالية (' + p.nc + ' زبون)', 'Customers’ Accounts Record: sum of the current balances (' + p.nc + ' customers)')),
      inv: src(p.ni || p.invOpen ? X('سجل المخزون: الرصيد الحالي', 'Inventory Record: current balance') : X('لا قيود في سجل المخزون: صفر (ص 58)', 'No Inventory Record entries: zero (p. 58)')),
      prop: src(p.na ? X('سجل الأصول: مجموع عمود «القيمة المتبقية» (' + p.na + ' أصل)', 'Asset Register: total of the “Remaining value” column (' + p.na + ' assets)') : X('لا أصول في سجل الأصول: صفر', 'No assets in the Asset Register: zero')),
      ap: src(p.o6 !== null ? X('أدخلتَه أنت (فواتير لم تُدفع بعد)', 'Typed by you (invoices not yet paid)') : X('سجل الدائنين: الرصيد الحالي', 'Creditors’ Record: current balance')),
      tax: src(p.o7 !== null ? X('أدخلتَه أنت (فواتير ضرائب لم تُدفع بعد)', 'Typed by you (tax bills not yet paid)') : X('سجل الضرائب المستحقة: الرصيد الحالي', 'Tax Payable Record: current balance')),
      loans: src(X('سجل القروض: الرصيد الحالي', 'Loan Record: current balance'))
    };
    return `<h4>${X('الميزانية العمومية بالخطوات العشر (ص 56–58)', 'Balance Sheet in ten steps (pp. 56–58)')}</h4>
      <p class="rk-small">${X('تبيّن الميزانية العمومية وضع مشروعك المالي في لحظة معيّنة: ما يملكه (الأصول) وما يدين به للآخرين (الخصوم)، وصافي قيمته. المبالغ الحالية تُسحب من سجلاتك. اعمل ميزانية مرة كل سنة على الأقل، ويمكن شهرياً أو كل ثلاثة أو ستة أشهر.', 'A Balance Sheet shows the financial position of your business at a point in time: what it owns (assets), what it owes to others (liabilities) and its net worth. Current amounts are taken from your records. Make one at least once a year; monthly, quarterly or semi-annually if you wish.')}</p>
      <div class="rk-frow">${fld('bs.asOf', X('بتاريخ (اختياري)', 'As at (optional)'), A('bs.asOf', ''), 'inputmode="numeric" placeholder="31/12/2013"')}</div>
      <div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('الميزانية العمومية', 'Balance Sheet'))}"><table class="rk-table rk-bs-table"><caption>${X('الميزانية العمومية', 'BALANCE SHEET')}${A('bs.asOf', '') ? ' – ' + esc(A('bs.asOf', '')) : ''}</caption><thead><tr><th scope="col">${X('الخطوة', 'Step')}</th><th scope="col">${X('البند', 'Item')}</th><th scope="col">${X('المبلغ', 'Amount')}</th><th scope="col">${X('المصدر وطريقة الحساب', 'Source and how it is calculated')}</th></tr></thead><tbody>
        <tr class="rk-grp"><th colspan="4" scope="colgroup">${X('الأصول (ما يملكه مشروعك)', 'ASSETS (what your business owns)')}</th></tr>
        ${row(1, 'cash', 'النقد', 'Cash', v.cash, S.cash)}${row(2, 'ar', 'الحسابات المدينة (Accounts Receivable)', 'Accounts Receivable', v.ar, S.ar)}${row(3, 'inv', 'المخزون (Inventory)', 'Inventory', v.inv, S.inv)}${row(4, 'prop', 'الممتلكات والمعدات', 'Property and equipment', v.prop, S.prop)}
        ${row(5, 'assets', 'إجمالي الأصول', 'TOTAL ASSETS', r.assets, src(X('الخطوات 1 + 2 + 3 + 4', 'Steps 1 + 2 + 3 + 4')), 1)}
        <tr class="rk-grp"><th colspan="4" scope="colgroup">${X('الخصوم (ما يدين به مشروعك للآخرين)', 'LIABILITIES (what your business owes)')}</th></tr>
        ${row(6, 'ap', 'الحسابات الدائنة (Accounts Payable)', 'Accounts Payable', v.ap, S.ap)}${row(7, 'tax', 'الضرائب المستحقة', 'Taxes Payable', v.tax, S.tax)}${row(8, 'loans', 'القروض القائمة', 'Loans outstanding', v.loans, S.loans)}
        ${row(9, 'liab', 'إجمالي الخصوم', 'TOTAL LIABILITIES', r.liab, src(X('الخطوات 6 + 7 + 8', 'Steps 6 + 7 + 8')), 1)}
        ${row(10, 'net', 'صافي القيمة (NET WORTH)', 'NET WORTH', r.net, src(X('إجمالي الأصول (5) − إجمالي الخصوم (9)', 'TOTAL ASSETS (5) − TOTAL LIABILITIES (9)')), 1)}</tbody></table></div>
      <p class="rk-ok" role="status" id="rk-bs-check">✓ ${X('الميزانية متوازنة: إجمالي الأصول = إجمالي الخصوم + صافي القيمة', 'The Balance Sheet balances: total assets = total liabilities + net worth')} (<bdi>${fmt(r.assets, true)} = ${fmt(r.liab, true)} + ${fmt(r.net, true)}</bdi>)</p>
      <details class="rk-det" data-an-det="bs"${ui.det.bs || p.o6 !== null || p.o7 !== null || ui.err['bs.o6'] || ui.err['bs.o7'] ? ' open' : ''}><summary>${X('بدائل يذكرها الدليل للخطوتين 6 و7', 'Alternatives the manual gives for steps 6 and 7')}</summary><p class="rk-small">${X('إن لم تحتفظ بسجل الدائنين أو سجل الضرائب المستحقة فاكتب مجموع الفواتير التي لم تُدفع بعد، أو فواتير الضرائب غير المدفوعة. اترك الحقل فارغاً لاستعمال السجل.', 'If you do not keep a Creditors’ Record or a Tax Payable Record, enter the total of the invoices not yet paid, or of the tax bills not yet paid. Leave a field empty to use the record.')}</p><div class="rk-frow">${fld('bs.o6', X('الخطوة 6: فواتير موردين لم تُدفع', 'Step 6: unpaid supplier invoices'), valOf(p.o6), 'inputmode="decimal"')}${fld('bs.o7', X('الخطوة 7: فواتير ضرائب لم تُدفع', 'Step 7: unpaid tax bills'), valOf(p.o7), 'inputmode="decimal"')}</div></details>
      <p class="rk-small">${X('تنبيه: يشرح الدليل أن صافي القيمة يتكوّن مما استثمرته والأرباح المحتجزة (صافي الدخل)، لكنه لا يعطي طريقة لحسابهما منفصلين، فلا تعرضهما الأداة.', 'Note: the manual explains that net worth is made up of the money invested and the retained profit (Net Income) but gives no way to calculate them separately, so the tool does not show them.')}</p>`;
  }

  function render() {
    const nav = `<nav class="rk-subnav" aria-label="${esc(X('الحسابات والقوائم', 'Calculations and statements'))}">${TABS.map((t) => `<button type="button" class="rk-sub${ui.tab === t[0] ? ' active' : ''}" data-an-act="tab" data-id="${t[0]}"${ui.tab === t[0] ? ' aria-current="true"' : ''}>${esc(T(t[1]))}</button>`).join('')}</nav>`;
    const view = ui.tab === 'debtors' ? viewDebtors() : ui.tab === 'pl' ? viewPl() : ui.tab === 'tax' ? viewTax() : ui.tab === 'balance' ? viewBalance() : viewCash();
    return `<section class="rk-panel rk-an" id="rk-an-live" aria-labelledby="rk-an-h"><h3 id="rk-an-h">${X('حسابات وقوائم من سجلاتك', 'Calculations and statements from your records')}</h3>
      <p class="rk-small">${X('ملخصات مالية تعليمية تُحسب من سجلاتك في هذه الأداة وفق الدليل، وتُظهر لكل رقم مصدره. هي لا تحل محل محاسب أو مشورة ضريبية. تُحفظ مدخلاتك على جهازك فقط.', 'Educational financial summaries calculated from your records in this tool as the manual explains, with the source of every figure. They do not replace an accountant or tax advice. Your inputs are kept on this device only.')}</p>${nav}<div id="rk-an-view">${view}</div></section>`;
  }

  function bind(root, ctx) {
    root.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-an-act="tab"]'); if (!b || !root.contains(b)) return;
      ui.tab = b.dataset.id; ui.err = {}; ctx.refresh('.rk-an .rk-sub.active');
    });
    root.addEventListener('toggle', (e) => { const d = e.target; if (d && d.dataset && d.dataset.anDet) ui.det[d.dataset.anDet] = d.open; }, true);
    root.addEventListener('change', (e) => {
      const t = e.target; const k = t.dataset && t.dataset.anF; if (!k || !INPUTS[k] || !t.closest('#rk-an-live')) return;
      const kind = INPUTS[k].type; const raw = t.value.trim(); const path = 'analysis.' + k; let val = raw; delete ui.err[k];
      if (kind === 'money') { if (raw === '') val = null; else { const m = parseMoney(raw); if (m === null) { ui.err[k] = E.money; ctx.refresh('#' + t.id); return; } val = m; } }
      else if (kind === 'date') { if (raw === '') val = ''; else { const d = parseDate(raw); if (!d) { ui.err[k] = E.date; ctx.refresh('#' + t.id); return; } val = d; } }
      else if (kind === 'rate') { if (raw === '') val = null; else { const h = parseRate(raw); if (h === null) { ui.err[k] = E.rate; ctx.refresh('#' + t.id); return; } val = h / 100; } }
      else if (kind === 'month') { val = MONTHS.some((m) => m[0] === raw) ? raw : 'all'; }
      else if (kind === 'note') val = raw.slice(0, 500);
      else val = raw.slice(0, 80);
      store.set(path, val); ctx.refresh('#' + t.id);
    });
  }

  window.SIYBRKAnalysis = { TABS, render, bind, ui, calc: { plTotals, plCalc, taxCalc, parseRate, cashCalc, debtorsCalc, bsCalc, monthOf }, bsData, plState };
})();
