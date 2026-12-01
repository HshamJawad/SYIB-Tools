/* IYB Record Keeping – Phase 6 data: end-of-manual exercises, answers and Useful Business Words.
   EVERY figure, name, date and answer below is transcribed from the English manual (pp. 62–77). Nothing is invented.
   Money is kept in cents (integers) to avoid floating-point drift. Arabic is a PRELIMINARY translation. */
(() => {
  'use strict';
  const B = (ar, en) => ({ ar, en });
  const c = (n) => Math.round(n * 100);

  /* ---------- Can You Help? 1 – Credit sales at Reliable Laundry (pp. 64–65, answers p. 71) ---------- */
  const LAUNDRY = {
    customer: 'Nighthawk Security', address: '20 Simba Road, Imara', tel: '13898', limit: c(150),
    seller: 'Reliable Laundry',
    /* row 3/4 is pre-filled in the manual; the learner completes the other four */
    given: { date: '3/4', details: ['Cleaning overalls $6.00 ($6 X 20 = $120.00)', 'Cleaning dust coats $4.00 ($4 X 10 = $40)'], qty: [20, 10], credit: c(160), paid: c(80), bal: c(80), sign: 'both' },
    rows: [
      { id: 'd15', date: '15/4', details: B('تنظيف بدلات عمل $6 (10 بدلات)', 'Cleaning overalls $6'), qty: 10, credit: c(60), paid: 0, bal: c(140), sign: 'n' },
      { id: 'd17', date: '17/4', details: B('دفعة', 'Payment'), qty: null, credit: 0, paid: c(70), bal: c(70), sign: 'r' },
      { id: 'd23', date: '23/4', details: B('تنظيف بدلات عمل $6 (5 بدلات)', 'Cleaning overalls $6'), qty: 5, credit: c(30), paid: 0, bal: c(100), sign: 'n' },
      { id: 'd30', date: '30/4', details: B('دفعة', 'Payment'), qty: null, credit: 0, paid: c(100), bal: 0, sign: 'r' }
    ],
    q1: { a: c(70), b: 0 },           /* 1a end of 17 April; 1b end of month */
    q2: { a: 'both', b: 'n', c: 'r' } /* who signed on 3 April / 15 April / 17 April */
  };

  /* ---------- Can You Help? 2 – Yusuf Solar Distributors and the Basic Record Book (pp. 66–68, answers pp. 72–74) ---------- */
  const F = ['cashIn', 'cashOut', 'bankIn', 'bankOut', 'sales', 'mat', 'ovh', 'vatIn', 'vatOut'];
  const Y = {
    openCash: c(130), openBank: c(2100),
    /* the six rows already printed in the manual's exercise (4/2 – 18/2) */
    given: [
      { date: '4/2', details: 'Sales', v: 23, cashIn: c(410), sales: c(372.7), vatOut: c(37.3) },
      { date: '7/2', details: 'Sales', v: 24, cashIn: c(445), sales: c(404.5), vatOut: c(40.5) },
      { date: '11/2', details: 'Goods purchased', v: 25, cashOut: c(640), mat: c(581.8), vatIn: c(58.2) },
      { date: '13/2', details: 'Sales', v: 26, cashIn: c(390), sales: c(354.5), vatOut: c(35.5) },
      { date: '15/2', details: 'Bus fare', v: 27, cashOut: c(15), ovh: c(14.3), vatIn: c(0.7) },
      { date: '18/2', details: 'Sales', v: 28, cashIn: c(480), sales: c(436.4), vatOut: c(43.6) }
    ],
    /* the nine transactions the learner enters (answers p. 73) */
    rows: [
      { id: 'y1', date: '20/2', details: B('اشترى بضائع (دفع نقداً 340 دولاراً شاملة 30.90 ضريبة قيمة مضافة)', 'Bought goods (paid $340 cash, including $30.90 VAT)'), v: 29, cashOut: c(340), mat: c(309.1), vatIn: c(30.9) },
      { id: 'y2', date: '22/2', details: B('من المصرف إلى صندوق النقد (سحب 500 دولار)', 'Bank to cash box (takes $500 out of the bank)'), v: 30, cashIn: c(500), bankOut: c(500) },
      { id: 'y3', date: '22/2', details: B('أجر ويكيسا (موظف بدوام جزئي، 100 دولار نقداً)', 'Wage Wekesa (part-time employee, $100 cash)'), v: 31, cashOut: c(100), ovh: c(100) },
      { id: 'y4', date: '22/2', details: B('راتب يوسف الشخصي (400 دولار نقداً)', 'Own Salary (Yusuf pays himself $400 cash)'), v: 32, cashOut: c(400), ovh: c(400) },
      { id: 'y5', date: '25/2', details: B('مبيعات (407 دولارات، منها 370 مبيعات و37 ضريبة)', 'Sales ($407: $370 sales and $37 VAT)'), v: 33, cashIn: c(407), sales: c(370), vatOut: c(37) },
      { id: 'y6', date: '26/2', details: B('اشترى بضائع (590 دولاراً بشيك، منها 33 ضريبة)', 'Bought goods ($590 by cheque, including $33 VAT)'), v: 34, bankOut: c(590), mat: c(557), vatIn: c(33) },
      { id: 'y7', date: '27/2', details: B('مبيعات (572 دولاراً، منها 520 مبيعات و52 ضريبة)', 'Sales ($572: $520 sales and $52 VAT)'), v: 35, cashIn: c(572), sales: c(520), vatOut: c(52) },
      { id: 'y8', date: '28/2', details: B('قرض من المصرف (2,000 دولار، أُودع في الحساب)', 'Loan from bank ($2,000, deposited the same day)'), v: 36, bankIn: c(2000) },
      { id: 'y9', date: '28/2', details: B('إهلاك (120 دولاراً)', 'Depreciation ($120)'), v: 37, ovh: c(120) }
    ],
    totals: { cashIn: c(3204), cashOut: c(1495), bankIn: c(2000), bankOut: c(1090), sales: c(2458.1), mat: c(1447.9), ovh: c(634.3), vatIn: c(122.8), vatOut: c(245.9) },
    q3: { aCash: c(130), aBank: c(2100), b: c(860), c: 33, dCash: c(1839), dBank: c(3010), e: c(123.1) },
    q4: { sales: c(2458.1), mat: c(1447.9), lab: 0, ovh: c(634.3), total: c(2082.2) },
    q5: { sales: c(2458.1), mat: c(1447.9), lab: 0, gross: c(1010.2), ovh: c(634.3), net: c(375.9) },
    F
  };

  /* ---------- Answers pages 71–74 for the three assessments (also held by the Phase 2 engine; compared in tests) ---------- */
  const ASSESS_ANSWERS = {
    a1: { tf: ['f', 't', 'f', 't', 't'] },
    a2: { words: ['dcsr', 'car', 'credit', 'receipt', 'material', 'overhead'], mc: ['b', 'a', 'c', 'b', 'c'] },
    a3: { words: ['gp', 'np', 'liab', 'assets', 'bs', 'pl'], mc: ['b', 'c', 'b', 'c', 'a'] }
  };

  /* ---------- Action Plan (pp. 68–70): the manual's worked example (Fatuma) ---------- */
  const PLAN_EXAMPLE = {
    what: B('أنسى كثيراً مقدار المال الذي يدين به الزبائن لمشروعي.', 'I often forget how much money customers owe my business.'),
    how: B('عليّ شراء دفتر وإعداد سجل حسابات العملاء.', 'I must buy a book and make a Customers’ Accounts Record.'),
    who: B('عليّ أنا مسك السجلات، وعليّ استخدام دفتر السجلات في كل الأوقات.', 'I must keep the records. I must use the record book all the time.'),
    when: B('يجب أن يكون السجل جاهزاً بحلول 26 حزيران/يونيو، ونبدأ استخدامه يوم الاثنين 1 تموز/يوليو.', 'I must have the record ready by 26 June. We must start to use the record on Monday 1 July.')
  };
  const PLAN_TIPS = [
    B('ضع خطة لفترة ثلاثة أو ستة أشهر.', 'Make a plan for a three or six month period.'),
    B('كن واقعياً: اكتب فقط ما تعتقد أنه ممكن التنفيذ.', 'Be realistic. Only write down what you think is possible to do.'),
    B('حاول حلّ المشكلة الأكثر إلحاحاً أولاً.', 'Try to solve the most urgent problem first.'),
    B('احتفظ بهذا الدليل في مشروعك ليستخدمه أنت وغيرك عند الحاجة.', 'Keep this manual at your business so that you and others in your business can use it when you need it.'),
    B('تحقّق بانتظام من التزامك بخطة العمل. يُستحسن مراجعتها كل أسبوع.', 'Check regularly to make sure that you are following your Action Plan. It is a good idea to check it every week.'),
    B('فكّر في تعليق خطة العمل على الجدار ليسهل رؤيتها ومراجعتها.', 'Consider putting your Action Plan on the wall so that it is easy to see and check.')
  ];

  /* ---------- Useful Business Words (pp. 75–77): English meaning from the manual; Arabic = preliminary Fusha translation ---------- */
  const G = (en, enMeaning, pages, ar, arMeaning) => ({ en, enMeaning, pages, ar, arMeaning });
  const WORDS = [
    G('Assets', 'The items the business owns that are valuable, such as cash or equipment', '56, 59', 'الأصول', 'الأشياء ذات القيمة التي يملكها المشروع، مثل النقد أو المعدات.'),
    G('Asset Register', 'A book used to write down the information about all the assets your business owns, including the purchase price, the yearly depreciation, the remaining value and the total amount of time to be used.', '31-34', 'سجل الأصول', 'دفتر تُدوَّن فيه المعلومات عن جميع الأصول التي يملكها مشروعك، ومنها سعر الشراء والإهلاك السنوي والقيمة المتبقية والمدة الإجمالية للاستخدام.'),
    G('Balance Sheet', 'A Summary of your business’ assets and liabilities, showing the financial position of your business.', '56 -59', 'الميزانية العمومية', 'ملخّص لأصول مشروعك والتزاماته يبيّن المركز المالي لمشروعك.'),
    G('Basic Record Book', 'A book used to record all the money that came into the business and all the money that went out of the business', '14-30', 'السجل الأساسي', 'دفتر يُستخدم لتسجيل كل الأموال التي دخلت المشروع وكل الأموال التي خرجت منه.'),
    G('Creditors’ Record', 'A book used to record all the amounts of money your business owes to others.', '39-40', 'سجل الدائنين', 'دفتر يُستخدم لتسجيل جميع المبالغ التي يدين بها مشروعك للآخرين.'),
    G('Credit sales', 'The seller agrees to delay the payment. When you sell goods or services on credit, your customers do not have to pay immediately. For, example, if you give a customer 30 days credit, you allow him or her to delay payment until either 30 days after the date of the transaction, or for multiple transactions, 30 days from the date that you send them an invoice.', '20, 66', 'البيع بالأجل', 'يوافق البائع على تأجيل الدفع. فعندما تبيع سلعاً أو خدمات بالأجل لا يتعيّن على زبائنك الدفع فوراً. فمثلاً إذا منحتَ زبوناً أجلاً مدته 30 يوماً فإنك تسمح له بتأخير الدفع إلى ما بعد 30 يوماً من تاريخ المعاملة، أو 30 يوماً من تاريخ إرسال الفاتورة إليه إذا تعدّدت المعاملات.'),
    G('Customers’ Account Record', 'A book wherein you note all items or services your business sells to customers on credit.', '21-22', 'سجل حسابات العملاء', 'دفتر تدوّن فيه جميع السلع أو الخدمات التي يبيعها مشروعك لزبائنه بالأجل.'),
    G('Daily Cash Sales Record', 'A daily sheet wherein you list all inexpensive and frequently purchased items that your business sells for cash, along with the unit price of each item. A Daily Cash Sales Record is most useful for businesses that sell many inexpensive goods or services.', '18', 'سجل المبيعات النقدية اليومية', 'ورقة يومية تُدرج فيها جميع الأصناف الرخيصة كثيرة الشراء التي يبيعها مشروعك نقداً، مع سعر الوحدة لكل صنف. وهي أنفع للمشاريع التي تبيع كثيراً من السلع أو الخدمات الرخيصة.'),
    G('Depreciation', 'The value of equipment or machines owned by the company that decreases over time.', '30-32', 'الإهلاك', 'النقص في قيمة المعدات أو الآلات التي تملكها المنشأة مع مرور الوقت.'),
    G('Detailed Cost Record', 'A book used to record the details of the amount spent on the production of each good or service.', '37-38', 'سجل التكاليف التفصيلي', 'دفتر يُستخدم لتسجيل تفاصيل المبلغ المنفَق على إنتاج كل سلعة أو خدمة.'),
    G('Gross Profit', 'The amount of money left after you have subtracted the Material Costs and Labour Costs from the money received from sales.', '52-54', 'الربح الإجمالي', 'المبلغ المتبقي بعد طرح تكاليف المواد وتكاليف العمالة من الأموال المتحصَّلة من المبيعات.'),
    G('Income Tax', 'Tax that a business has to pay once it makes a profit. The tax is based on a percentage of the company’s profit. That percentage is designated by the country’s government and the amount varies from country to country.', '56', 'ضريبة الدخل', 'ضريبة يتعيّن على المشروع دفعها متى حقّق ربحاً. وتُحتسب بنسبة مئوية من ربح المنشأة، وتحدّد حكومة البلد هذه النسبة، ويختلف المبلغ من بلد إلى آخر.'),
    G('Inventory Record', 'A book used to record the information about the value of the company’s stock.', '36-37', 'سجل المخزون', 'دفتر يُستخدم لتسجيل المعلومات عن قيمة مخزون المنشأة.'),
    G('Liabilities', 'Something or some amount of money that your business owes to someone else, such as a loan or an unpaid bill.', '56, 59', 'الالتزامات', 'شيء أو مبلغ من المال يدين به مشروعك لشخص آخر، مثل قرض أو فاتورة غير مدفوعة.'),
    G('Loans Record', 'A book to keep track of all the loans your business has made.', '39', 'سجل القروض', 'دفتر لمتابعة جميع القروض التي حصل عليها مشروعك.'),
    G('Loss', 'The amount of money a business loses. You show a loss when the amount of money that went out of the business for costs is greater than the amount that came into the business from sales.', '52', 'الخسارة', 'المبلغ الذي يخسره المشروع. وتُظهر خسارة عندما يكون المبلغ الذي خرج من المشروع للتكاليف أكبر من المبلغ الذي دخل إليه من المبيعات.'),
    G('Net Profit', 'The amount of money left after you have subtracted all Overhead Expenses from the Gross Profit.', '52-55', 'صافي الربح', 'المبلغ المتبقي بعد طرح جميع النفقات العامة من الربح الإجمالي.'),
    G('Profit', 'The amount of money a business earns. You make a profit when the amount of money that comes into the business from sales is higher than the amount of money that goes out of the business for costs. Profit is often divided into Gross Profit and Net Profit.', '51', 'الربح', 'المبلغ الذي يكسبه المشروع. وتحقّق ربحاً عندما يكون المبلغ الداخل إلى المشروع من المبيعات أكبر من المبلغ الخارج منه للتكاليف. وغالباً ما يُقسَّم الربح إلى ربح إجمالي وصافي ربح.'),
    G('Profit and Loss Statement', 'A calculation of the amount of profit or loss your business made during a specific period of time, usually for a month, six months or a year.', '52-53', 'قائمة الأرباح والخسائر', 'حساب لمقدار الربح أو الخسارة التي حقّقها مشروعك خلال فترة زمنية محددة، وهي عادةً شهر أو ستة أشهر أو سنة.'),
    G('Receipt', 'Written proof that money was received in payment for goods or services.', '17, 22', 'الإيصال', 'إثبات مكتوب بأن المال قد استُلم مقابل سلع أو خدمات.'),
    G('Salary Register', 'A book to record all of the company’s information regarding Labour Costs and salaries.', '34-36', 'سجل الأجور', 'دفتر لتسجيل جميع معلومات المنشأة المتعلقة بتكاليف العمالة والرواتب.'),
    G('Tax Payable Record', 'A book to keep track of taxes your business needs to pay the government', '40-41', 'سجل الضرائب المستحقة', 'دفتر لمتابعة الضرائب التي يتعيّن على مشروعك دفعها للحكومة.'),
    G('VAT', 'Tax that is paid for the sale of goods or services. Your business pays VAT on goods or services that you buy from suppliers. When you sell your goods or services, you collect VAT on behalf of the government.', '25, 40', 'ضريبة القيمة المضافة', 'ضريبة تُدفع على بيع السلع أو الخدمات. يدفع مشروعك ضريبة القيمة المضافة على السلع أو الخدمات التي يشتريها من الموردين، وعندما يبيع سلعه أو خدماته يحصّل هذه الضريبة نيابةً عن الحكومة.'),
    G('Voucher', 'Receipt or other written proof of a transaction. The information on the voucher should be transposed into a Basic Record Book daily.', '23', 'مستند الإثبات', 'إيصال أو أي إثبات مكتوب آخر لمعاملة ما. وينبغي نقل المعلومات الواردة فيه إلى السجل الأساسي يومياً.')
  ];

  window.SIYB_RK_PRACTICE = { B, c, LAUNDRY, YUSUF: Y, ASSESS_ANSWERS, PLAN_EXAMPLE, PLAN_TIPS, WORDS };
})();
