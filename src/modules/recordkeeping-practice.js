/* IYB Record Keeping – Phase 6: "What Did You Learn in This Manual?" (manual pp. 62–77).
   Can You Help? (Reliable Laundry, Yusuf Solar Distributors), Action Plan, Answers, Useful Business Words.
   - Practice work is stored under practice.* in the module's own key and NEVER writes to the learner's real records.
   - Entries are compared with the manual's own answers; the manual defines no scoring, so none is shown (marks only).
   - Arabic is a PRELIMINARY translation. Scoped under .rk-root. */
(() => {
  'use strict';
  const D = window.SIYB_RK_PRACTICE;
  const store = window.SIYBRecordKeepingStore;
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const T = (o) => (o && typeof o === 'object' ? (o[lang()] ?? '') : (o ?? ''));
  const X = (ar, en) => (lang() === 'en' ? en : ar);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nm = (s) => `<span translate="no" dir="ltr">${esc(s)}</span>`;           /* official English names stay English */
  const F = () => window.SIYBRKForms;
  const money = (cents, br) => F().fmt(cents, br);
  const get = (p, d) => store.get('practice.' + p, d);
  const isObj = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const ui = { tab: 'learn', ans: false };
  const TABS = [['learn', ['ما الذي تعلّمته؟', 'What did you learn?']], ['laundry', ['هل تستطيع المساعدة؟ ١: Reliable Laundry', 'Can You Help? 1: Reliable Laundry']],
    ['yusuf', ['هل تستطيع المساعدة؟ ٢: Yusuf Solar Distributors', 'Can You Help? 2: Yusuf Solar Distributors']], ['plan', ['خطة العمل', 'Action Plan']],
    ['answers', ['الإجابات', 'Answers']], ['words', ['مفردات أعمال مفيدة', 'Useful business words']]];
  const DET = { Sales: ['مبيعات', 'Sales'], 'Goods purchased': ['بضائع مشتراة', 'Goods purchased'], 'Bus fare': ['أجرة حافلة', 'Bus fare'] };

  /* ---------- checking (pure) ---------- */
  const zeroTxt = (t) => /^[-–—]$/.test(String(t ?? '').trim());
  /** learner text -> cents or null (invalid); blank and "-" count as 0 */
  function cents(txt) {
    if (zeroTxt(txt)) return 0;
    const v = F().parseMoney(txt, true); return v === null ? null : Math.round(v * 100);
  }
  const matchTxt = (txt, expected) => { const v = cents(txt); return v !== null && v === expected && (expected === 0 || String(txt ?? '').trim() !== ''); };
  const matchInt = (txt, expected) => { const t = F().h.norm(txt); return /^\d+$/.test(t) && Number(t) === expected; };
  const filled = (obj) => { const w = (o) => (isObj(o) ? Object.values(o).some(w) : typeof o === 'string' && o.trim() !== ''); return w(obj); };
  const attempted = (id) => { const o = get(id, {}); return isObj(o) && Object.entries(o).some(([k, v]) => k !== 'checked' && k !== 'revealed' && (isObj(v) ? filled(v) : typeof v === 'string' && v.trim() !== '')); };

  /* ---------- small renderers ---------- */
  const pid = (p) => 'rk-pr-' + p.replace(/\./g, '-');
  const inp = (p, label, wide) => `<input type="text" inputmode="decimal" autocomplete="off" dir="ltr" class="rk-pr-in${wide ? ' wide' : ''}" id="${pid(p)}" data-pr="${p}" value="${esc(get(p, ''))}" aria-label="${esc(label)}">`;
  const mk = (on, ok) => (on ? `<span class="rk-mk ${ok ? 'ok' : 'bad'}" role="img" aria-label="${esc(ok ? X('مطابق للدليل', 'Matches the manual') : X('لا يطابق الدليل', 'Does not match the manual'))}">${ok ? '✔' : '✘'}</span>` : '');
  const checkBar = (cs) => {
    const att = attempted(cs); const rev = get(cs + '.revealed', false) === true;
    return `<div class="rk-actions"><button type="button" class="rk-btn primary" data-pr-act="check" data-case="${cs}">${X('تحقّق من إجاباتي', 'Check my answers')}</button>
      <button type="button" class="rk-btn" data-pr-act="reveal" data-case="${cs}" aria-expanded="${rev}"${att ? '' : ' disabled'}>${rev ? X('إخفاء إجابات الدليل', 'Hide the manual’s answers') : X('عرض إجابات الدليل', 'Show the manual’s answers')}</button>
      <button type="button" class="rk-btn danger" data-pr-act="clear" data-case="${cs}">${X('مسح إجاباتي في هذا التمرين', 'Clear my answers in this exercise')}</button></div>
      <p class="rk-small">${att ? '' : X('أدخل محاولتك أولاً لتفعيل عرض الإجابات. ', 'Enter your attempt first to enable the answers. ')}${X('الدليل لا يحدّد درجات لهذا التمرين، لذلك تظهر علامات المطابقة فقط (✔ / ✘) بلا درجة.', 'The manual gives no scoring for this exercise, so only match marks (✔ / ✘) are shown, with no score.')}</p>`;
  };
  const notice = () => `<p class="rk-small rk-practice-note" role="note">${X('هذا تمرين تدريبي منفصل: إدخالاتك هنا تُحفظ في منطقة التمارين فقط ولا تُضاف إلى سجلاتك الفعلية في التطبيق.', 'This is a separate practice exercise: your entries stay in the practice area and are not added to your real records in the app.')}</p>`;
  const signSel = (p, on, expected) => {
    const v = get(p, '');
    return `<select class="rk-pr-in" id="${pid(p)}" data-pr="${p}" aria-label="${esc(X('التوقيع', 'Signature'))}"><option value=""${v === '' ? ' selected' : ''}>${esc(X('اختر…', 'Choose…'))}</option>
      <option value="n"${v === 'n' ? ' selected' : ''}>${esc('Nighthawk Security')}</option><option value="r"${v === 'r' ? ' selected' : ''}>${esc('Reliable Laundry')}</option>
      <option value="both"${v === 'both' ? ' selected' : ''}>${esc(X('كلاهما', 'Both'))}</option></select>${mk(on, v === expected)}`;
  };
  const signName = (k) => (k === 'both' ? X('كلاهما (Nighthawk Security وReliable Laundry)', 'Both (Nighthawk Security and Reliable Laundry)') : k === 'n' ? 'Nighthawk Security' : 'Reliable Laundry');

  /* ---------- Learn tab ---------- */
  function learn() {
    return `<p>${X('بعد أن أنهيتَ هذا الدليل، جرّب هذه التمارين العملية. ستنعش التمارين ما تعلّمته. إن مسك سجلات العمل واستخدامها على الوجه الصحيح سيساعدك على تحسين مشروعك.', 'Now that you have gone through this manual, try these practical exercises. The exercises will refresh what you have learned. Keeping and using business records properly will help you to improve your business.')}</p>
      <p><strong>${X('ستساعدك التمارين على:', 'The exercises will help you to:')}</strong></p>
      <ul><li>${X('استخدام ما تعلّمته لحل مشكلات عملية (هل تستطيع المساعدة؟).', 'Use what you have learned to solve practical problems (Can You Help?).')}</li>
      <li>${X('اتخاذ إجراء لتحسين مشروعك باستخدام ما تعلّمته (خطة العمل).', 'Take action to improve your business by using what you have learned (Action Plan).')}</li></ul>
      <p>${X('قارن إجاباتك بالإجابات الواردة في نهاية التمارين (الصفحات 71–74 من الدليل). وإذا صعب عليك الوصول إلى إجابة فأعد قراءة ذلك الجزء من الدليل. وأفضل طريقة للتعلّم أن تُنهي كل تمرين قبل أن تنظر إلى الإجابات.', 'Compare your answers with the Answers at the end of the exercises on pages 71 - 74. If it is difficult for you to come up with an answer, read that part of the manual again. The best way to learn is to finish each exercise before you look at the answers.')}</p>
      <p>${X('راجع قائمة «مفردات أعمال مفيدة» (الصفحات 75–77) لتعرف بسرعة معنى أي مصطلح لا تفهمه.', 'Check the list of Useful Business Words on pages 75 – 77 to quickly find the meaning of a terminology that you do not understand.')}</p>
      <blockquote class="rk-quote">${X('لقد تعلّمت المزيد عن مسك السجلات في هذا الدليل. لكن ما تعلّمته لا ينفعك ما لم تستخدم المعرفة الجديدة في إدارة مشروعك يوماً بيوم. تذكّر أن تنفّذ خطة العمل في الصفحة 70 لتحسين مسك السجلات في مشروعك.', 'You have learned more about record keeping in this manual. But what you have learned does not help you until you use the new knowledge in the day-to-day running of your business. Remember to do the Action Plan on page 70 to improve the record keeping in your business.')}</blockquote>
      <div class="rk-actions">${TABS.slice(1).map((t) => `<button type="button" class="rk-btn" data-pr-act="tab" data-tab="${t[0]}">${esc(X(t[1][0], t[1][1]))}</button>`).join('')}</div>${notice()}`;
  }

  /* ---------- Can You Help? 1 – Reliable Laundry ---------- */
  function laundry() {
    const L = D.LAUNDRY; const on = get('laundry.checked', false) === true; const rev = get('laundry.revealed', false) === true;
    const g = L.given;
    const row = (r) => {
      const p = 'laundry.' + r.id;
      const cr = get(p + '.credit', ''), pd = get(p + '.paid', ''), bl = get(p + '.bal', '');
      return `<tr><td dir="ltr">${r.date}</td><td>${esc(T(r.details))}</td><td class="rk-num">${r.qty ?? ''}</td>
        <td>${inp(p + '.credit', X('البيع بالأجل', 'Credit sales') + ' ' + r.date)}${mk(on, matchTxt(cr, r.credit))}</td>
        <td>${inp(p + '.paid', X('المبلغ المدفوع', 'Amount paid') + ' ' + r.date)}${mk(on, matchTxt(pd, r.paid))}</td>
        <td>${inp(p + '.bal', X('الرصيد', 'Balance') + ' ' + r.date)}${mk(on, matchTxt(bl, r.bal))}</td>
        <td>${signSel(p + '.sign', on, r.sign)}</td></tr>`;
    };
    const given = `<tr class="rk-given"><td dir="ltr">${g.date}</td><td>${esc(X('تنظيف بدلات عمل 6 دولارات (6 × 20 = 120.00)', 'Cleaning overalls $6.00 ($6 X 20 = $120.00)'))}<br>${esc(X('تنظيف معاطف غبار 4 دولارات (4 × 10 = 40)', 'Cleaning dust coats $4.00 ($4 X 10 = $40)'))}</td><td class="rk-num">20<br>10</td>
      <td class="rk-num">${money(g.credit)}</td><td class="rk-num">${money(g.paid)}</td><td class="rk-num">${money(g.bal)}</td><td>${esc(signName('both'))}</td></tr>`;
    const q = (k, expected, label) => `<li><label for="${pid('laundry.q1.' + k)}">${label}</label> ${inp('laundry.q1.' + k, label)}${mk(on, matchTxt(get('laundry.q1.' + k, ''), expected))}</li>`;
    const s = (k, label) => `<li><label for="${pid('laundry.q2.' + k)}">${label}</label> ${signSel('laundry.q2.' + k, on, L.q2[k])}</li>`;
    return `<h3>${X('هل تستطيع المساعدة؟ البيع بالأجل في ', 'Can You Help? Credit sales at ')}${nm('Reliable Laundry')}</h3>
      <p>${nm('Reliable Laundry')} ${X('يغسل جميع أنواع الملابس. ومن أهم زبائنه ', 'cleans all types of garments. One of their main customers is ')}${nm('Nighthawk Security')}${X('، ويسمح لها بالدفع بالأجل. فيما يلي المعاملات بين الطرفين لشهر نيسان/أبريل. استخدم هذه المعلومات لملء سجل حسابات العملاء أدناه، ثم أجب عن الأسئلة.', '. Reliable Laundry allows Nighthawk Security to pay on credit. Here are the business transactions between the two for the month of April. Use this information to fill in the Customers’ Accounts Record below. Then answer the questions that follow.')}</p>
      <ol class="rk-tx">
        <li><strong dir="ltr">3 ${X('نيسان', 'April')}:</strong> ${X('غسل المغسل عشرين بدلة عمل وعشرة معاطف غبار لشركة Nighthawk Security. أجرة غسل بدلة العمل 6 دولارات ومعطف الغبار 4 دولارات. وعند التسليم دفعت الشركة نصف المبلغ المستحق في ذلك اليوم. (هذه المعاملة مدوّنة لك سلفاً.)', 'Reliable Laundry cleaned twenty overalls and ten dust coats for Nighthawk Security. The charge for cleaning overalls is $6 each and for dust coats is $4 each. When Reliable Laundry delivered them, Nighthawk Security paid half of the total amount due on this date. (This transaction is already filled in for you.)')}</li>
        <li><strong dir="ltr">15 ${X('نيسان', 'April')}:</strong> ${X('يغسل المغسل 10 بدلات عمل ويسلّمها دون تحصيل أي دفعة.', 'Reliable Laundry cleans 10 overalls and delivers them without collecting any payment.')}</li>
        <li><strong dir="ltr">17 ${X('نيسان', 'April')}:</strong> ${X('لأن المبلغ غير المدفوع يقترب من حدّ الائتمان البالغ 150 دولاراً، تدفع Nighthawk Security مبلغ 70 دولاراً.', 'Because the unpaid amount is getting close to their credit limit of $150, Nighthawk Security makes a payment of $70.')}</li>
        <li><strong dir="ltr">23 ${X('نيسان', 'April')}:</strong> ${X('تأخذ Nighthawk Security خمس بدلات عمل أخرى ليغسلها Reliable Laundry.', 'Nighthawk Security takes five more overalls to be cleaned by Reliable Laundry.')}</li>
        <li><strong dir="ltr">30 ${X('نيسان', 'April')}:</strong> ${X('تدفع Nighthawk Security مبلغ 100 دولار إلى Reliable Laundry.', 'Nighthawk Security pays Reliable Laundry $100.')}</li></ol>
      ${notice()}
      <div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('سجل حسابات العملاء', 'Customers’ Accounts Record'))}"><table class="rk-table"><caption>${X('سجل حسابات العملاء', 'CUSTOMERS’ ACCOUNTS RECORD')} — ${nm('Reliable Laundry')}<br><span class="rk-small">${X('الزبون: ', 'Customer: ')}${nm(L.customer)} · ${X('العنوان: ', 'Address: ')}${nm(L.address)} · ${X('الهاتف: ', 'Tel. number: ')}<bdi dir="ltr">${L.tel}</bdi> · ${X('حدّ الائتمان: ', 'Credit limit: ')}<bdi dir="ltr">$${money(L.limit)}</bdi></span></caption>
        <thead><tr><th scope="col">${X('التاريخ', 'Date')}</th><th scope="col">${X('التفاصيل', 'Details')}</th><th scope="col">${X('الكمية', 'Quantity')}</th><th scope="col">${X('البيع بالأجل ($)', 'Credit sales ($)')}</th><th scope="col">${X('المبلغ المدفوع ($)', 'Amount paid ($)')}</th><th scope="col">${X('الرصيد ($)', 'Balance ($)')}</th><th scope="col">${X('التوقيع', 'Signature')}</th></tr></thead>
        <tbody>${given}${L.rows.map(row).join('')}</tbody></table></div>
      <p class="rk-small">${X('اكتب «-» أو اتركه فارغاً إذا كان المبلغ صفراً.', 'Write “-” or leave blank where the amount is zero.')}</p>
      <h4>${X('أجب عن الأسئلة', 'Answer these questions')}</h4>
      <ol class="rk-qs"><li><strong>${X('كم تدين Nighthawk Security لـ Reliable Laundry؟', 'How much does Nighthawk Security owe Reliable Laundry?')}</strong><ul>
        ${q('a', L.q1.a, X('أ. في نهاية 17 نيسان ($)', 'a. At the end of 17 April ($)'))}${q('b', L.q1.b, X('ب. في نهاية الشهر ($)', 'b. At the end of the month ($)'))}</ul></li>
        <li><strong>${X('من وقّع سجل حسابات العملاء في:', 'Who signed the Customers’ Accounts Record on:')}</strong><ul>
        ${s('a', X('أ. 3 نيسان؟', 'a. 3 April?'))}${s('b', X('ب. 15 نيسان؟', 'b. 15 April?'))}${s('c', X('ج. 17 نيسان؟', 'c. 17 April?'))}</ul></li>
        <li><strong>${X('في نهاية الشهر يحلّل العاملون في Reliable Laundry جميع سجلات حسابات العملاء. هل ترى أن الاستمرار في منح Nighthawk Security الأجل فكرة جيدة؟ اكتب أفكارك.', 'At the end of the month, the people at Reliable Laundry analyse all of their Customers’ Accounts Records. Do you think it is a good idea to continue to give credit to Nighthawk Security? Write down your ideas.')}</strong>
        <textarea class="rk-pr-ta" rows="4" id="${pid('laundry.q3')}" data-pr="laundry.q3" aria-label="${esc(X('أفكارك', 'Your ideas'))}">${esc(get('laundry.q3', ''))}</textarea>
        <p class="rk-small">${X('سؤال مفتوح: لا تُقارَن إجابتك آلياً؛ قارنها بإجابة الدليل بعد عرضها.', 'Open question: your text is not machine-checked; compare it with the manual’s answer once shown.')}</p></li></ol>
      ${checkBar('laundry')}${rev ? laundryAnswer() : ''}`;
  }
  function laundryAnswer() {
    const L = D.LAUNDRY; const g = L.given;
    const rows = L.rows.map((r) => `<tr><td dir="ltr">${r.date}</td><td>${esc(T(r.details))}</td><td class="rk-num">${r.qty ?? ''}</td><td class="rk-num">${r.credit ? money(r.credit) : ''}</td><td class="rk-num">${r.paid ? money(r.paid) : ''}</td><td class="rk-num">${r.bal ? money(r.bal) : '-'}</td><td>${esc(signName(r.sign))}</td></tr>`).join('');
    return `<div class="rk-modelans" id="rk-ans-laundry" role="region" aria-label="${esc(X('إجابات الدليل', 'Answers from the manual'))}"><strong>${X('إجابات الدليل (ص 71–72):', 'Answers from the manual (pp. 71–72):')}</strong>
      <div class="rk-tablewrap" tabindex="0"><table class="rk-table"><thead><tr><th>${X('التاريخ', 'Date')}</th><th>${X('التفاصيل', 'Details')}</th><th>${X('الكمية', 'Quantity')}</th><th>${X('البيع بالأجل ($)', 'Credit sales ($)')}</th><th>${X('المبلغ المدفوع ($)', 'Amount paid ($)')}</th><th>${X('الرصيد ($)', 'Balance ($)')}</th><th>${X('التوقيع', 'Signature')}</th></tr></thead>
      <tbody><tr><td dir="ltr">${g.date}</td><td>${esc(X('تنظيف بدلات عمل ومعاطف غبار', 'Cleaning overalls and dust coats'))}</td><td class="rk-num">20 / 10</td><td class="rk-num">${money(g.credit)}</td><td class="rk-num">${money(g.paid)}</td><td class="rk-num">${money(g.bal)}</td><td>${esc(signName('both'))}</td></tr>${rows}</tbody></table></div>
      <ol><li>${X('أ. في 17 نيسان يبيّن عمود الرصيد أن Nighthawk Security كانت تدين لـ Reliable Laundry بمبلغ 70 دولاراً. ب. في نهاية الشهر لا تدين Nighthawk Security لـ Reliable Laundry بأي مبلغ.', 'a. On 17 April, the balance column shows that Nighthawk Security owed Reliable Laundry $70. b. At the end of the month, Nighthawk Security does not owe any money to Reliable Laundry.')}</li>
      <li>${X('أ. في 3 نيسان سلّم Reliable Laundry البضاعة ودفعت Nighthawk Security جزءاً من المبلغ. يجب أن يوقّع موظفو Reliable Laundry إثباتاً لاستلام المال، وأن يوقّع موظفو Nighthawk Security إثباتاً لاستلام الأغراض.', 'a. On 03 April, Reliable Laundry delivered goods and Nighthawk Security made a partial payment. The Reliable Laundry employees must sign as proof that they received the money. Nighthawk Security employees must sign as proof that they have received the items.')}<br>
        ${X('ب. في 15 نيسان استلمت Nighthawk Security الدفعة المسلَّمة من بدلات العمل المغسولة. يجب أن يوقّع موظفوها إثباتاً لاستلام الأغراض ولأنهم مدينون لـ Reliable Laundry.', 'b. On 15 April, Nighthawk Security received a delivery of the cleaned overalls. Nighthawk Security employees must sign as proof that they received the items and that they owe money to Reliable Laundry.')}<br>
        ${X('ج. في 17 نيسان سدّدت Nighthawk Security دفعة من حسابها. يجب أن يوقّع Reliable Laundry إثباتاً لاستلام الدفعة.', 'c. On 17 April, Nighthawk Security made a payment on their account. Reliable Laundry must sign as proof that they received the payment.')}</li>
      <li>${X('من الجيد أن يواصل Reliable Laundry منح Nighthawk Security الأجل مستقبلاً، لأن Nighthawk Security:', 'It is a good idea for Reliable Laundry to give credit to Nighthawk Security in the future, because Nighthawk Security:')}<ul>
        <li>${X('تقدّم طلبات منتظمة', 'Places regular orders')}</li><li>${X('تحضر كثيراً من الملابس لغسلها في كل مرة', 'Brings many clothes to be cleaned each time')}</li>
        <li>${X('تسدّد جزءاً من المبلغ قبل أن تبلغ حدّ الائتمان خلال الشهر', 'Pays down the amount before they reach their credit limit during the month')}</li><li>${X('تدفع كامل المبلغ المستحق في نهاية الشهر', 'Pays the full amount due at the end of the month')}</li></ul>
        ${X('وإذا لم يسمح Reliable Laundry لـ Nighthawk Security بالشراء بالأجل فقد تتجه إلى مغسل آخر.', 'If Reliable Laundry does not allow Nighthawk Security to buy on credit, Nighthawk Security may go to a different laundry.')}</li></ol></div>`;
  }

  /* ---------- Can You Help? 2 – Yusuf Solar Distributors ---------- */
  const YF = ['cashIn', 'cashOut', 'bankIn', 'bankOut', 'sales', 'mat', 'ovh', 'vatIn', 'vatOut'];
  const YH = { cashIn: ['نقد وارد', 'Cash IN'], cashOut: ['نقد صادر', 'Cash OUT'], bankIn: ['مصرف وارد', 'Bank IN'], bankOut: ['مصرف صادر', 'Bank OUT'], sales: ['المبيعات', 'Sales'], mat: ['تكاليف المواد', 'Material Costs'], ovh: ['النفقات العامة', 'Overhead Expenses'], vatIn: ['ضريبة وارد', 'VAT IN'], vatOut: ['ضريبة صادر', 'VAT OUT'] };
  /** running balances + totals (cents) for a list of {cashIn…vatOut} rows (missing = 0) – pure */
  function yCompute(rows) {
    let cash = D.YUSUF.openCash, bank = D.YUSUF.openBank, vat = 0; const tot = {}; YF.forEach((k) => { tot[k] = 0; });
    const out = rows.map((r) => {
      YF.forEach((k) => { tot[k] += r[k] || 0; });
      cash += (r.cashIn || 0) - (r.cashOut || 0); bank += (r.bankIn || 0) - (r.bankOut || 0); vat += (r.vatIn || 0) - (r.vatOut || 0);
      return { cash, bank, vat };
    });
    return { lines: out, tot, cash, bank, vat };
  }
  const learnerRow = (r) => { const o = { v: get('yusuf.' + r.id + '.v', '') }; YF.forEach((k) => { const c = cents(get('yusuf.' + r.id + '.' + k, '')); o[k] = c === null ? 0 : c; }); return o; };
  function yTable(answer) {
    const Y = D.YUSUF; const on = !answer && get('yusuf.checked', false) === true;
    const rowsData = Y.given.concat(answer ? Y.rows : Y.rows.map(learnerRow));
    const calc = yCompute(rowsData);
    const det = (s) => esc(DET[s] ? X(DET[s][0], DET[s][1]) : s);
    const cell = (v) => `<td class="rk-num">${v ? money(v) : ''}</td>`;
    const tr = (r, i, isGiven, src) => {
      const b = calc.lines[i];
      const cells = YF.map((k, j) => {
        let c;
        if (isGiven || answer) c = cell(r[k]);
        else {
          const p = 'yusuf.' + src.id + '.' + k; const txt = get(p, ''); const okc = matchTxt(txt, src[k] || 0);
          c = `<td>${inp(p, T(YH[k] ? { ar: YH[k][0], en: YH[k][1] } : {}) + ' ' + src.date)}${mk(on, okc)}</td>`;
        }
        if (k === 'cashOut') c += `<td class="rk-num" data-yb="cash" data-i="${i}">${money(b.cash)}</td>`;
        if (k === 'bankOut') c += `<td class="rk-num" data-yb="bank" data-i="${i}">${money(b.bank)}</td>`;
        if (k === 'vatOut') c += `<td class="rk-num" data-yb="vat" data-i="${i}">${money(b.vat, true)}</td>`;
        return c;
      }).join('');
      const vcell = isGiven || answer ? `<td class="rk-num">${isGiven ? r.v : src.v}</td>` : `<td>${inp('yusuf.' + src.id + '.v', X('رقم المستند', 'Voucher No.') + ' ' + src.date)}${mk(on, matchInt(get('yusuf.' + src.id + '.v', ''), src.v))}</td>`;
      return `<tr${isGiven ? ' class="rk-given"' : ''}><td dir="ltr">${r.date || src.date}</td><td>${isGiven ? det(r.details) : esc(T(src.details))}</td>${vcell}${cells}</tr>`;
    };
    const body = Y.given.map((r, i) => tr(r, i, true)).join('') + Y.rows.map((s, i) => tr(answer ? s : learnerRow(s), Y.given.length + i, false, s)).join('');
    const totRow = `<tr class="rk-tot"><th scope="row" colspan="3">${answer ? X('المجموع', 'Total') : X('المجموع (محسوب من الإدخالات أعلاه)', 'Total (calculated from the entries above)')}</th>${YF.map((k) => {
      const ok = !answer && on ? mk(true, calc.tot[k] === Y.totals[k]) : ''; let c = `<td class="rk-num"><span data-yt="${k}">${money(calc.tot[k])}</span>${ok}</td>`;
      if (k === 'cashOut') c += `<td class="rk-num"><strong data-ytb="cash">${money(calc.cash)}</strong></td>`;
      if (k === 'bankOut') c += `<td class="rk-num"><strong data-ytb="bank">${money(calc.bank)}</strong></td>`;
      if (k === 'vatOut') c += `<td class="rk-num"><strong data-ytb="vat">${money(calc.vat, true)}</strong></td>`;
      return c;
    }).join('')}</tr>`;
    const head = `<tr class="rk-grp"><th colspan="3" scope="colgroup"></th><th colspan="3" scope="colgroup">${X('النقد', 'Cash')}</th><th colspan="3" scope="colgroup">${X('المصرف', 'Bank')}</th><th colspan="3" scope="colgroup"></th><th colspan="3" scope="colgroup">${X('ضريبة القيمة المضافة', 'VAT')}</th></tr>
      <tr><th scope="col">${X('التاريخ', 'Date')}</th><th scope="col">${X('التفاصيل', 'Details')}</th><th scope="col">${X('رقم المستند', 'Voucher No.')}</th><th>${X('وارد', 'IN')}</th><th>${X('صادر', 'OUT')}</th><th>${X('الرصيد', 'BALANCE')}</th><th>${X('وارد', 'IN')}</th><th>${X('صادر', 'OUT')}</th><th>${X('الرصيد', 'BALANCE')}</th><th>${X('المبيعات', 'Sales')}</th><th>${X('تكاليف المواد', 'Material Costs')}</th><th>${X('النفقات العامة', 'Overhead Expenses')}</th><th>${X('وارد', 'IN')}</th><th>${X('صادر', 'OUT')}</th><th>${X('الرصيد', 'BALANCE')}</th></tr>`;
    const open = `<tr class="rk-given"><td dir="ltr">1/2</td><td>B/f</td><td></td><td></td><td></td><td class="rk-num">${money(Y.openCash)}</td><td></td><td></td><td class="rk-num">${money(Y.openBank)}</td><td colspan="6"></td></tr>`;
    return `<div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('السجل الأساسي ليوسف', 'Yusuf’s Basic Record Book'))}"><table class="rk-table rk-ytable"><caption>${X('السجل الأساسي', 'BASIC RECORD BOOK')} — ${nm('Yusuf Solar Distributors')} (${X('الوحدة: دولار أمريكي', 'Unit: US$')})</caption><thead>${head}</thead><tbody>${open}${body}</tbody><tfoot>${totRow}</tfoot></table></div>`;
  }
  function yusuf() {
    const Y = D.YUSUF; const on = get('yusuf.checked', false) === true; const rev = get('yusuf.revealed', false) === true;
    const q = (p, exp, label) => `<li><label for="${pid(p)}">${label}</label> ${inp(p, label)}${mk(on, matchTxt(get(p, ''), exp))}</li>`;
    const qi = (p, exp, label) => `<li><label for="${pid(p)}">${label}</label> ${inp(p, label)}${mk(on, matchInt(get(p, ''), exp))}</li>`;
    return `<h3>${nm('Yusuf Solar Distributors')} ${X('والسجل الأساسي', 'and the Basic Record Book')}</h3>
      <p>${X('بدأ يوسف، صاحب متجر التجزئة ', 'Yusuf, the owner of the retail store, ')}${nm('Yusuf Solar Distributors')}${X('، بمسك سجلات الأعمال بصورة صحيحة.', ', started to keep proper business records.')}</p>
      <p><strong>1. ${X('ساعد يوسف على إكمال السجل الأساسي. دوّن المعاملات التالية في الأسطر الفارغة (الجدول أدناه).', 'Help Yusuf to complete his Basic Record Book. Write the transactions on the empty lines (table below).')}</strong></p>
      <ol type="a" class="rk-tx">
        <li>${X('في 20 شباط دفع Yusuf Solar Distributors 340 دولاراً نقداً ثمن بضائع حديدية. وشمل ذلك 30.90 دولاراً ضريبة قيمة مضافة.', 'On 20 February, Yusuf Solar Distributors paid $340 in cash for hardware goods. This included $30.90 in VAT.')}</li>
        <li>${X('في 22 شباط: يسحب يوسف 500 دولار من الحساب المصرفي للمشروع ويضعها في صندوق النقد؛ ويدفع لويكيسا (Wekesa)، وهو موظف بدوام جزئي، راتبه الشهري 100 دولار نقداً؛ ويدفع لنفسه راتباً شهرياً 400 دولار نقداً.', 'On 22 February, Yusuf: takes $500 out of the business bank account and puts the money in his cash box; pays Wekesa, a part time employee, his monthly salary of $100 in cash; pays himself a monthly salary of $400 in cash.')}</li>
        <li>${X('في 25 شباط يتسلّم Yusuf Solar Distributors مبلغ 407 دولارات، منها 370 من المبيعات و37 ضريبة قيمة مضافة. ويحصل يوسف على هذا الرقم بجمع أوراق سجل المبيعات النقدية اليومية لذلك اليوم.', 'On 25 February Yusuf Solar Distributors receives $407, of which $370 is from sales and $37 is VAT. Yusuf gets this figure by adding up the Daily Cash Sales Record sheets for the day.')}</li>
        <li>${X('في 26 شباط يدفع يوسف 590 دولاراً ثمن بضائع متنوعة، منها 33 دولاراً ضريبة قيمة مضافة، ويدفع ثمنها بشيك.', 'On 26 February Yusuf pays $590 for various goods, including $33 in VAT. He pays for the goods by cheque.')}</li>
        <li>${X('في 27 شباط يتسلّم مبلغاً إجمالياً قدره 572 دولاراً، منها 520 من المبيعات و52 ضريبة قيمة مضافة.', 'On 27 February he receives a total of $572, of which $520 is from sales and $52 is VAT.')}</li>
        <li>${X('في 28 شباط يحصل Yusuf Solar Distributors على قرض قدره 2,000 دولار.', 'On 28 February, Yusuf Solar Distributors receives a loan of $2,000.')}</li>
        <li>${X('يودع يوسف القرض في الحساب في اليوم نفسه.', 'Yusuf deposits the loan into the account the same day.')}</li>
        <li>${X('يسجّل يوسف مصروف إهلاك قدره 120 دولاراً في 28 شباط.', 'Yusuf records a depreciation expense of $120 on 28 February.')}</li></ol>
      <p><strong>2. ${X('اجمع إيرادات المبيعات وإجمالي المدفوعات للشهر، ودوّن المبالغ في السجل الأساسي، وتأكد من وجود أرصدة النقد والحساب المصرفي.', 'Add up the sales receipts and the total disbursements for the month. Write down the amounts in the Basic Record Book. Make sure that you also have the cash and bank account balances.')}</strong></p>
      ${notice()}
      <p class="rk-small">${X('اكتب المبالغ في الأعمدة المناسبة (اتركها فارغة أو «-» إن لم يكن هناك مبلغ). تُحسب الأرصدة والمجاميع تلقائياً من إدخالاتك. ملاحظة الدليل: لا تكاليف عمالة في هذا المتجر؛ تُسجَّل كل الأجور والرواتب في عمود النفقات العامة، ولذلك لا يظهر عمود تكاليف العمالة. عمود ضريبة القيمة المضافة «وارد» لما يُدفع على المشتريات و«صادر» لما يُحصَّل على المبيعات؛ والرصيد بين قوسين هو المبلغ المستحق للحكومة.', 'Write the amounts in the right columns (leave blank or “-” where there is no amount). Balances and totals are calculated from your entries. Manual’s note: this retailer has no labour costs; all wages and salaries go in Overhead Expenses, so no Labour Costs column is shown. In the VAT columns, IN is VAT paid on purchases and OUT is VAT collected on sales; a balance in brackets is the amount owed to the government.')}</p>
      ${yTable(false)}
      <p><strong>3.</strong></p>
      <ol type="a" class="rk-qs">
        <li><strong>${X('كم كان لدى Yusuf Solar Distributors في صندوق النقد وفي الحساب المصرفي عند بداية الشهر؟', 'How much money did Yusuf Solar Distributors have in the cash box and in the bank account when the month started?')}</strong><ul>
          ${q('yusuf.q3.aCash', Y.q3.aCash, X('النقد ($)', 'Cash ($)'))}${q('yusuf.q3.aBank', Y.q3.aBank, X('المصرف ($)', 'Bank ($)'))}
          <li><label for="${pid('yusuf.q3.aSrc')}">${X('من أين يحصل يوسف على هذه الأرقام؟', 'Where does Yusuf get the figures from?')}</label><textarea class="rk-pr-ta" rows="2" id="${pid('yusuf.q3.aSrc')}" data-pr="yusuf.q3.aSrc">${esc(get('yusuf.q3.aSrc', ''))}</textarea></li></ul></li>
        <li><strong>${X('كم كان لدى يوسف في صندوق النقد في نهاية يوم 22 شباط؟', 'How much money did Yusuf have in the cash box at the end of the day on 22 February?')}</strong><ul>${q('yusuf.q3.b', Y.q3.b, X('النقد ($)', 'Cash ($)'))}</ul></li>
        <li><strong>${X('ما رقم مستند النقد الذي يكتبه يوسف في سجل المبيعات النقدية اليومية في 25 شباط؟', 'What cash voucher number does Yusuf write on the Daily Cash Sales Record on 25 February?')}</strong><ul>${qi('yusuf.q3.c', Y.q3.c, X('رقم المستند', 'Voucher number'))}</ul></li>
        <li><strong>${X('ما رصيدا النقد والحساب المصرفي في أول يوم من الشهر التالي؟', 'What will the balances be for cash in hand and in the bank account the first day of next month?')}</strong><ul>
          ${q('yusuf.q3.dCash', Y.q3.dCash, X('النقد ($)', 'Cash ($)'))}${q('yusuf.q3.dBank', Y.q3.dBank, X('المصرف ($)', 'Bank ($)'))}</ul></li>
        <li><strong>${X('كم من ضريبة القيمة المضافة يجب أن يسلّمها يوسف إلى الحكومة هذا الشهر؟', 'How much VAT does Yusuf have to submit to the government this month?')}</strong><ul>${q('yusuf.q3.e', Y.q3.e, X('الضريبة ($)', 'VAT ($)'))}</ul></li></ol>
      <p><strong>4. ${X('أدخل مجاميع مبيعات Yusuf Solar Distributors وتكاليفه لشهر شباط:', 'Enter the totals for Yusuf Solar Distributors’ sales and costs for February:')}</strong></p>
      <ul class="rk-qs">${q('yusuf.q4.sales', Y.q4.sales, X('المبيعات ($)', 'SALES ($)'))}${q('yusuf.q4.mat', Y.q4.mat, X('تكاليف المواد ($)', 'Material Costs ($)'))}${q('yusuf.q4.lab', Y.q4.lab, X('تكاليف العمالة ($)', 'Labour Costs ($)'))}${q('yusuf.q4.ovh', Y.q4.ovh, X('النفقات العامة ($)', 'Overhead Expenses ($)'))}${q('yusuf.q4.total', Y.q4.total, X('إجمالي التكاليف ($)', 'TOTAL COSTS ($)'))}</ul>
      <p><strong>5. ${X('استخدم أرقامك لإعداد قائمة الأرباح والخسائر ليوسف لشهر شباط.', 'Use your figures to make a Profit and Loss Statement for Yusuf Solar Distributors in February.')}</strong> ${X('لا تُدرج أي مبالغ لتكاليف العمالة؛ فمثل غيره من تجار التجزئة لا عمالة في الإنتاج لأن المشروع لا يصنع منتجات، وإنما يُدخل يوسف جميع الأجور والرواتب والمزايا في عمود النفقات العامة.', 'Do not include any amounts for Labour Costs in the Profit and Loss Statement. Like other retailers, Yusuf Solar Distributors has no labour involved in production because the business does not make any products. Instead, Yusuf enters all wages, salaries and benefits given to the employees in the column for Overhead Expenses.')}</p>
      <ul class="rk-qs">${q('yusuf.q5.sales', Y.q5.sales, X('1. المبيعات ($)', '1. Sales ($)'))}${q('yusuf.q5.mat', Y.q5.mat, X('2. تكاليف المواد ($)', '2. Material Costs ($)'))}${q('yusuf.q5.lab', Y.q5.lab, X('3. تكاليف العمالة ($)', '3. Labour Costs ($)'))}${q('yusuf.q5.gross', Y.q5.gross, X('الربح الإجمالي ($)', 'Gross Profit ($)'))}${q('yusuf.q5.ovh', Y.q5.ovh, X('4. النفقات العامة ($)', '4. Overhead Expenses ($)'))}${q('yusuf.q5.net', Y.q5.net, X('صافي الربح ($)', 'Net Profit ($)'))}</ul>
      ${checkBar('yusuf')}${rev ? yusufAnswer() : ''}`;
  }
  function yusufAnswer() {
    const Y = D.YUSUF;
    return `<div class="rk-modelans" id="rk-ans-yusuf" role="region" aria-label="${esc(X('إجابات الدليل', 'Answers from the manual'))}"><strong>${X('إجابات الدليل (ص 72–74):', 'Answers from the manual (pp. 72–74):')}</strong>
      <p>1 &amp; 2. ${X('السجل الأساسي المكتمل لشهر شباط:', 'The complete Basic Record Book sheet for February:')}</p>${yTable(true)}
      <ol type="a"><li>${X('130 دولاراً في صندوق النقد و2,100 دولار في الحساب المصرفي. ويحصل يوسف على المبلغين من أعمدة الرصيد للنقد ومن كشف حساب المصرف في 1 شباط.', '$130 in the cash box and $2,100 in the bank account. Yusuf gets the amounts from the balance columns for cash and the bank statement on 1 February.')}</li>
      <li>${X('860 دولاراً. وهو رصيد النقد بعد آخر قيد في 22 شباط.', '$860. This amount is the cash balance after the last entry on 22 February.')}</li>
      <li>${X('رقم المستند 33.', 'Voucher number 33.')}</li>
      <li>${X('رصيد النقد: 1,839 دولاراً. رصيد المصرف: 3,010 دولارات. وهما رصيدا النقد في اليد والمبلغ في المصرف في نهاية يومي 27 و28 شباط. وإذا واجهتَ صعوبة في تسجيل القرض في السجل الأساسي فراجع الصفحة 39 من هذا الدليل.', 'Cash balance: $1,839. Bank balance: $3,010. These figures are the balances for cash in hand and the amount in the bank at the end of the day on 27 and 28 February. If you had problems entering the loan in the Basic Record Book, see page 39 in this manual.')}</li>
      <li>${X('123.10 دولاراً (يطبع الدليل «$123,1»). وهو رصيد ضريبة القيمة المضافة في نهاية 28 شباط.', '$123.10 (the manual prints “$123,1”). This figure is the VAT balance at the end of the day on 28 February.')}</li></ol>
      <p>4. ${X('المبيعات', 'Sales')} <bdi>$${money(Y.q4.sales)}</bdi> · ${X('تكاليف المواد', 'Material Costs')} <bdi>$${money(Y.q4.mat)}</bdi> · ${X('تكاليف العمالة', 'Labour Costs')} <bdi>-</bdi> · ${X('النفقات العامة', 'Overhead Expenses')} <bdi>$${money(Y.q4.ovh)}</bdi> · ${X('إجمالي التكاليف', 'TOTAL COSTS')} <bdi>$${money(Y.q4.total)}</bdi></p>
      <table class="rk-table"><caption>${X('قائمة الأرباح والخسائر، 1 – 28 شباط', 'Profit and Loss Statement, 1 - 28 February')}</caption><tbody>
        <tr><th scope="row">1. ${X('المبيعات', 'Sales')}</th><td class="rk-num">$${money(Y.q5.sales)}</td></tr><tr><th scope="row">2. ${X('تكاليف المواد', 'Material Costs')}</th><td class="rk-num">$${money(Y.q5.mat)}</td></tr>
        <tr><th scope="row">3. ${X('تكاليف العمالة', 'Labour Costs')}</th><td class="rk-num">$ –</td></tr><tr class="rk-tot"><th scope="row">${X('الربح الإجمالي', 'Gross Profit')}</th><td class="rk-num">$${money(Y.q5.gross)}</td></tr>
        <tr><th scope="row">4. ${X('النفقات العامة', 'Overhead Expenses')}</th><td class="rk-num">$${money(Y.q5.ovh)}</td></tr><tr class="rk-tot"><th scope="row">${X('صافي الربح', 'Net Profit')}</th><td class="rk-num">$${money(Y.q5.net)}</td></tr></tbody></table></div>`;
  }

  /* ---------- Action Plan ---------- */
  const planRows = () => { const o = get('plan.rows', {}); return isObj(o) ? Object.keys(o).map((k) => Object.assign({ id: k }, o[k])).sort((a, b) => (a.n || 0) - (b.n || 0)) : []; };
  function plan() {
    const rows = planRows();
    const ex = D.PLAN_EXAMPLE;
    const ta = (id, k, lbl) => `<textarea class="rk-pr-ta" rows="3" id="${pid('plan.rows.' + id + '.' + k)}" data-pr="plan.rows.${id}.${k}" aria-label="${esc(lbl)}">${esc(get('plan.rows.' + id + '.' + k, ''))}</textarea>`;
    const body = rows.map((r, i) => `<tr><td>${ta(r.id, 'what', X('ما المشكلة؟', 'What is the problem?') + ' ' + (i + 1))}</td><td>${ta(r.id, 'how', X('كيف ستحلّ المشكلة؟', 'How do you solve the problem?') + ' ' + (i + 1))}</td><td>${ta(r.id, 'who', X('من سيحلّ المشكلة؟', 'Who will solve the problem?') + ' ' + (i + 1))}</td><td>${ta(r.id, 'when', X('متى ستُحلّ المشكلة؟', 'When will the problem be solved?') + ' ' + (i + 1))}</td>
      <td><button type="button" class="rk-btn danger" data-pr-act="plan-del" data-id="${r.id}" aria-label="${esc(X('حذف الصف ', 'Delete row ') + (i + 1))}">${X('حذف', 'Delete')}</button></td></tr>`).join('');
    return `<h3>${X('خطة العمل', 'Action Plan')}</h3>
      <p>${X('كيف يمكن لمشروعك أن يتحسّن في مسك السجلات؟ ابدأ بوضع خطة عمل كخطة فاطمة (Fatuma). اكتب في خطتك:', 'How can your business get better at record keeping? Start by making an Action Plan like Fatuma. In your plan, write down:')}</p>
      <ol><li>${X('ما المشكلات التي يواجهها مشروعك في مسك السجلات؟', 'What problems does your business have with record keeping?')}</li><li>${X('كيف ستحلّ كل مشكلة؟', 'How will you solve each problem?')}</li><li>${X('من سيحلّ كل مشكلة (أنت أم شخص آخر)؟', 'Who will solve each problem (you or someone else)?')}</li><li>${X('متى تخطّط لحلّ كل مشكلة؟', 'When do you plan to solve each problem?')}</li></ol>
      <div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('مثال خطة العمل', 'Action Plan example'))}"><table class="rk-table"><caption>${X('هذه خطة العمل التي وضعتُها لتحسين مسك السجلات في مشروعي (مثال الدليل)', 'This is my Action Plan to improve the record keeping in my business (the manual’s example)')}</caption>
        <thead><tr><th>${X('ماذا: ما المشكلة؟', 'WHAT is the problem?')}</th><th>${X('كيف: كيف تحلّ المشكلة؟', 'HOW do you solve the problem?')}</th><th>${X('من: من سيحلّ المشكلة؟', 'WHO will solve the problem?')}</th><th>${X('متى: متى ستُحلّ المشكلة؟', 'WHEN will the problem be solved?')}</th></tr></thead>
        <tbody><tr class="rk-given"><td>${esc(T(ex.what))}</td><td>${esc(T(ex.how))}</td><td>${esc(T(ex.who))}</td><td>${esc(T(ex.when))}</td></tr></tbody></table></div>
      <h4>${X('خطتك لتحسين مسك السجلات', 'Plan to improve your record keeping')}</h4>
      <p class="rk-small">${X('استخدم هذه الصفحة لكتابة خطتك الخاصة لتحسين مسك السجلات. تُحفظ على جهازك فقط.', 'Use this page to write down your own plan to improve your record keeping. It is saved on this device only.')}</p>
      <div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(X('خطة عملك', 'Your Action Plan'))}"><table class="rk-table rk-plan"><thead><tr><th scope="col">${X('ماذا: ما المشكلة؟', 'WHAT is the problem?')}</th><th scope="col">${X('كيف: كيف تحلّ المشكلة؟', 'HOW do you solve the problem?')}</th><th scope="col">${X('من: من سيحلّ المشكلة؟', 'WHO will solve the problem?')}</th><th scope="col">${X('متى: متى ستُحلّ المشكلة؟', 'WHEN will the problem be solved?')}</th><th scope="col">${X('إجراء', 'Actions')}</th></tr></thead>
        <tbody>${body || `<tr><td colspan="5" class="rk-empty">${X('لا صفوف بعد. اضغط «إضافة مشكلة».', 'No rows yet. Press “Add a problem”.')}</td></tr>`}</tbody></table></div>
      <div class="rk-actions"><button type="button" class="rk-btn primary" data-pr-act="plan-add">${X('إضافة مشكلة', 'Add a problem')}</button><button type="button" class="rk-btn" data-pr-act="plan-print">${X('طباعة خطة العمل', 'Print the Action Plan')}</button></div>
      <h4>${X('تذكّر هذه الاقتراحات', 'Remember these suggestions')}</h4><ul>${D.PLAN_TIPS.map((t) => `<li>${esc(T(t))}</li>`).join('')}</ul>`;
  }

  /* ---------- Answers (pp. 71–74) ---------- */
  function answers() {
    const A = window.SIYBRKAssess; const AA = D.ASSESS_ANSWERS;
    const lab = (id, key) => { const sec = A.DATA[id].sections.find((s) => s.kind === 'fill'); const w = sec.words.find((x) => x[0] === key); return w ? T(w[1]) : key; };
    const tfL = (k) => (k === 't' ? X('صحيح', 'True') : X('خطأ', 'False'));
    const list = (a) => a.map((v, i) => `<li>${i + 1}. <bdi>${esc(v)}</bdi></li>`).join('');
    const show = ui.ans;
    const inner = !show ? '' : `<div class="rk-answers" id="rk-answers-body">
      <h4>${X('التقييم 1', 'Assessment 1')}</h4><p>${AA.a1.tf.map((k, i) => `${i + 1}. ${esc(tfL(k))}`).join(' · ')}</p>
      <h4>${X('التقييم 2', 'Assessment 2')}</h4><p>1. ${AA.a2.words.map((k, i) => `(${i + 1}) ${esc(lab('a2', k))}`).join(' · ')}</p><p>2. ${AA.a2.mc.map((k, i) => `${i + 1}. <bdi>${k}</bdi>`).join(' · ')}</p>
      <h4>${X('التقييم 3', 'Assessment 3')}</h4><p>1. ${AA.a3.words.map((k, i) => `(${i + 1}) ${esc(lab('a3', k))}`).join(' · ')}</p><p>2. ${AA.a3.mc.map((k, i) => `${i + 1}. <bdi>${k}</bdi>`).join(' · ')}</p>
      <h4>${X('هل تستطيع المساعدة؟', 'Can You Help?')}</h4>${laundryAnswer()}${yusufAnswer()}</div>`;
    return `<h3>${X('الإجابات', 'Answers')}</h3>
      <p>${X('تعرض هذه الصفحة إجابات الدليل (الصفحات 71–74). أفضل طريقة للتعلّم أن تُنهي كل تمرين قبل أن تنظر إلى الإجابات.', 'This page shows the manual’s Answers (pages 71–74). The best way to learn is to finish each exercise before you look at the answers.')}</p>
      <div class="rk-actions"><button type="button" class="rk-btn primary" data-pr-act="ans" aria-expanded="${show}" aria-controls="rk-answers-body">${show ? X('إخفاء الإجابات', 'Hide the answers') : X('عرض صفحة الإجابات', 'Show the answers page')}</button></div>${inner}
      <p class="rk-small">${X('ملاحظة: إجابات التقييمات الثلاثة هي نفسها المعتمدة في تصحيح التقييمات داخل الأجزاء، ومطابقة لصفحة الإجابات في الدليل.', 'Note: the answers to the three assessments are the same ones used to check the assessments inside the parts, and match the manual’s answers page.')}</p>`;
  }

  /* ---------- Useful Business Words (pp. 75–77) ---------- */
  function words() {
    const items = D.WORDS.map((w) => `<li class="rk-word" data-q="${esc((w.en + ' ' + w.ar + ' ' + w.enMeaning + ' ' + w.arMeaning).toLowerCase())}"><div class="rk-word-h"><strong translate="no" dir="ltr">${esc(w.en)}</strong> <span class="rk-word-ar">${esc(w.ar)}</span></div>
      <p>${esc(lang() === 'en' ? w.enMeaning : w.arMeaning)}</p><p class="rk-small">${X('المزيد في الصفحة: ', 'More on page: ')}<bdi dir="ltr">${esc(w.pages)}</bdi></p></li>`).join('');
    return `<h3>${X('مفردات أعمال مفيدة', 'Useful business words')}</h3>
      <p>${X('اعرف بسرعة معنى مصطلح لا تفهمه (ص 75–77). المعاني العربية ترجمة أولية بالفصحى من الأصل الإنكليزي، والأرقام تشير إلى صفحات الدليل الإنكليزي.', 'Find quickly the meaning of a term you do not understand (pp. 75–77). The Arabic meanings are a preliminary Fusha translation of the English; page numbers refer to the English manual.')}</p>
      <p class="rk-searchrow"><label for="rk-w-q">${X('ابحث في المفردات', 'Search the words')}</label> <input type="search" id="rk-w-q" class="rk-pr-in wide" data-pr-search autocomplete="off"></p>
      <p class="rk-small" id="rk-w-count" role="status"></p><ul class="rk-words" id="rk-words">${items}</ul>`;
  }

  /* ---------- public ---------- */
  function render() {
    const tabs = `<div class="rk-tabs" role="tablist" aria-label="${esc(X('أقسام هذه الصفحة', 'Sections of this page'))}">${TABS.map((t) => `<button type="button" role="tab" class="rk-tab" id="rk-tab-${t[0]}" aria-controls="rk-tabpanel" tabindex="${ui.tab === t[0] ? 0 : -1}" data-pr-act="tab" data-tab="${t[0]}" aria-selected="${ui.tab === t[0]}">${esc(X(t[1][0], t[1][1]))}</button>`).join('')}</div>`;
    const body = ui.tab === 'laundry' ? laundry() : ui.tab === 'yusuf' ? yusuf() : ui.tab === 'plan' ? plan() : ui.tab === 'answers' ? answers() : ui.tab === 'words' ? words() : learn();
    return `<div class="rk-practice">${tabs}<div class="rk-tabpanel" id="rk-tabpanel" role="tabpanel" aria-labelledby="rk-tab-${ui.tab}">${body}</div></div>`;
  }
  const clearCase = (cs) => { store.set('practice.' + cs, {}); };
  function bind(root, ctx) {
    root.addEventListener('input', (e) => {
      const t = e.target; if (!t.closest || !t.closest('.rk-practice')) return;
      if (t.matches('[data-pr-search]')) { filterWords(root, t.value); return; }
      if (!t.dataset.pr) return;
      store.set('practice.' + t.dataset.pr, t.value);
      const cs = t.dataset.pr.split('.')[0];
      if (cs === 'yusuf') liveY(root);
      if ((cs === 'laundry' || cs === 'yusuf') && get(cs + '.checked', false)) { store.set('practice.' + cs + '.checked', false); root.querySelectorAll('.rk-practice .rk-mk').forEach((m) => m.remove()); }
    });
    root.addEventListener('change', (e) => {
      const t = e.target; if (!t.closest || !t.closest('.rk-practice') || !t.dataset.pr) return;
      store.set('practice.' + t.dataset.pr, t.value);
      const cs = t.dataset.pr.split('.')[0];
      if ((cs === 'laundry' || cs === 'yusuf')) {
        const wasOn = get(cs + '.checked', false); if (wasOn) { store.set('practice.' + cs + '.checked', false); root.querySelectorAll('.rk-practice .rk-mk').forEach((m) => m.remove()); }
        const b = root.querySelector('[data-pr-act="reveal"][data-case="' + cs + '"]'); if (b && attempted(cs)) b.disabled = false;
      }
    });
    root.addEventListener('keydown', (e) => {   /* WAI-ARIA tabs: arrows / Home / End move focus (RTL aware); Enter/Space activates */
      const t = e.target; if (!t.matches || !t.matches('.rk-tabs [role="tab"]')) return;
      const all = [...t.parentNode.querySelectorAll('[role="tab"]')]; const i = all.indexOf(t); const rtl = getComputedStyle(t.parentNode).direction === 'rtl';
      let n = -1; if (e.key === 'ArrowRight') n = i + (rtl ? -1 : 1); else if (e.key === 'ArrowLeft') n = i + (rtl ? 1 : -1); else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = all.length - 1; else return;
      e.preventDefault(); n = (n + all.length) % all.length; all.forEach((x, j) => { x.tabIndex = j === n ? 0 : -1; }); all[n].focus();
    });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pr-act]'); if (!b || !root.contains(b) || !b.closest('.rk-practice')) return;
      const a = b.dataset.prAct; const cs = b.dataset.case;
      if (a === 'tab') { ui.tab = b.dataset.tab; store.flush(); ctx.refresh('#rk-tab-' + ui.tab); return; }
      if (a === 'check') { store.set('practice.' + cs + '.checked', true); ctx.refresh('[data-pr-act="check"][data-case="' + cs + '"]'); return; }
      if (a === 'reveal') { if (b.disabled) return; store.set('practice.' + cs + '.revealed', get(cs + '.revealed', false) !== true); ctx.refresh('[data-pr-act="reveal"][data-case="' + cs + '"]'); return; }
      if (a === 'clear') { clearCase(cs); ctx.refresh('[data-pr-act="clear"][data-case="' + cs + '"]'); return; }
      if (a === 'ans') { ui.ans = !ui.ans; ctx.refresh('[data-pr-act="ans"]'); return; }
      if (a === 'plan-add') { const n = (Number(get('plan.seq', 0)) || 0) + 1; store.set('practice.plan.seq', n); store.set('practice.plan.rows.r' + n, { n, what: '', how: '', who: '', when: '' }); ctx.refresh('#' + pid('plan.rows.r' + n + '.what')); return; }
      if (a === 'plan-del') { const o = get('plan.rows', {}); if (isObj(o)) { const c = Object.assign({}, o); delete c[b.dataset.id]; store.set('practice.plan.rows', c); } ctx.refresh('[data-pr-act="plan-add"]'); return; }
      if (a === 'plan-print' && window.SIYBRKPrint) { window.SIYBRKPrint.printPlan(planRows()); }
    });
  }
  /** update balances and totals in place (no re-render, so typing keeps its focus) */
  function liveY(root) {
    const t = root.querySelector('.rk-ytable'); if (!t || t.closest('.rk-modelans')) return;
    const Y = D.YUSUF; const c = yCompute(Y.given.concat(Y.rows.map(learnerRow)));
    t.querySelectorAll('[data-yb]').forEach((e) => { const l = c.lines[Number(e.dataset.i)]; if (l) e.textContent = money(l[e.dataset.yb], e.dataset.yb === 'vat'); });
    t.querySelectorAll('[data-yt]').forEach((e) => { e.textContent = money(c.tot[e.dataset.yt]); });
    t.querySelectorAll('[data-ytb]').forEach((e) => { e.textContent = money(c[e.dataset.ytb], e.dataset.ytb === 'vat'); });
    if (window.SIYBRefreshLocaleDigits) window.SIYBRefreshLocaleDigits(t);
  }
  function filterWords(root, q) {
    const s = String(q || '').trim().toLowerCase(); let n = 0;
    root.querySelectorAll('#rk-words .rk-word').forEach((li) => { const m = !s || li.dataset.q.includes(s); li.hidden = !m; if (m) n += 1; });
    const c = root.querySelector('#rk-w-count'); if (c) c.textContent = s ? X('عدد النتائج: ', 'Results: ') + n : '';
  }
  window.SIYBRKPractice = { render, bind, ui, cents, matchTxt, yCompute, planRows, TABS: TABS.map((t) => t[0]) };
})();
