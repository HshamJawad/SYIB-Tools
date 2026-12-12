/* SYB activities – Phase 5: Activities 26–32 (Parts X–XII). Entries are the learner's own and stay on this device.
   Store paths: plan.fin.* (booklet 7.1–7.4), plan.cap.* (8), plan.src.* (9.1), plan.loan.* (9.2); activities.a28|a29|a31. Totals and results are display-only and never stored. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = (window.SIYB_SYB_ACTIVITIES = window.SIYB_SYB_ACTIVITIES || { A: {} }).A;
  A[26] = { label: B('النشاط 26: خطة المبيعات وخطة التكاليف وخطة الأرباح', 'Activity 26: Sales Plan, Cost Plan and Profit Plan'), ref: ['85', '85'], parts: [
    { w: 'p', x: B('اتبع الخطوات نفسها لإعداد خطة المبيعات وخطة التكاليف وخطة الأرباح للسنة الأولى من مشروعك (الأقسام 7.1 و7.2 و7.3 في كتيّب خطة المشروع). أدخل أسماء منتجاتك وأسعارها وأحجام المبيعات والإنتاج والتكلفة المتغيرة لكل وحدة؛ تُحسب القيم والمجاميع وخطة الأرباح تلقائياً ولا تُحفظ.', 'Follow the same steps to make your own Sales Plan, Cost Plan and Profit Plan for the first year of your business (sections 7.1, 7.2 and 7.3 in the Business Plan booklet). Enter your products, prices, sales and production volumes and Variable Cost per item; values, totals and the Profit Plan are calculated automatically and are not saved.') },
    { w: 'finplan' }] };
  A[27] = { label: B('النشاط 27: خطة التدفق النقدي', 'Activity 27: Cash Flow Plan'), ref: ['90', '90'], parts: [
    { w: 'p', x: B('اتبع الخطوات الاثنتي عشرة لإعداد خطة التدفق النقدي لمشروعك (القسم 7.4 في كتيّب خطة المشروع). أدخل النقد في بداية الشهر الأول وبنود النقد الداخل والخارج لكل شهر؛ يُحسب النقد في بداية كل شهر لاحق ونهايته تلقائياً، وتظهر تحذيرات إذا نفد النقد.', 'Follow the 12 steps to make the Cash Flow Plan for your business (section 7.4 in the Business Plan booklet). Enter the cash at the beginning of month 1 and the cash in and cash out items for each month; the cash at the beginning and end of each later month is calculated automatically and a warning appears if the cash runs out.') },
    { w: 'cashplan' }] };
  A[28] = { label: B('النشاط 28: تقييم عوامل اختيار مباني المشروع', 'Activity 28: Rate the factors for choosing business premises'), ref: ['91', '91'], parts: [
    { w: 'rate', base: 'activities.a28.f', cap: B('عوامل اختيار مباني المشروع', 'Factors for choosing business premises'), items: [B('حجم المباني', 'Size of premises'), B('إمكانية التوسّع', 'Possibility to expand'), B('تصميم خاص يناسب المشروع', 'Specific layout to suit the business')] }] };
  A[29] = { label: B('النشاط 29: قرّر المباني التي يحتاجها مشروعك', 'Activity 29: Decide what premises you need'), ref: ['92', '92'], parts: [
    { w: 'radio', path: 'activities.a29.choice', label: B('سأقوم بـ', 'I will'), opts: [['build', B('بناء مبانٍ خاصة بنا', 'Build our own premises')], ['buy', B('شراء مبانٍ', 'Buy premises')], ['rent', B('استئجار مبانٍ', 'Rent premises')], ['home', B('إدارة المشروع من البيت', 'Run business from home')]] },
    { w: 'area', path: 'activities.a29.because', label: B('لأن:', 'Because:'), rows: 4 }] };
  A[30] = { label: B('النشاط 30: رأس المال اللازم للبدء', 'Activity 30: Required start-up capital'), ref: ['96', '96'], parts: [
    { w: 'p', x: B('احسب رأس المال الذي ستحتاجه للاستثمار الأولي ولرأس المال العامل (القسم 8 في كتيّب خطة المشروع). أدخل المبالغ؛ تُحسب المجاميع تلقائياً. تقترح الدليل احتياطياً للطوارئ بنسبة 30% من رأس المال العامل كمعيار عادي.', 'Calculate the capital you will need for the initial investment and for working capital (section 8 in the Business Plan booklet). Enter the amounts; the totals are calculated automatically. The manual suggests a contingency of 30% of working capital as a normal standard.') },
    { w: 'capital' }] };
  A[31] = { label: B('النشاط 31: الضمانات', 'Activity 31: Collateral'), ref: ['98', '98'], parts: [
    { w: 'check', base: 'plan.src.coll', rows: 0, max: 0, heads: [B('نوع الضمان', 'Type of collateral'), B('ضع علامة إذا ينطبق عليك', 'Check if applicable to you'), B('التفاصيل', 'Details')], tick: B('ينطبق عليّ', 'Applicable to me'), cap: B('الضمانات التي يمكنني تقديمها لمؤسسات التمويل', 'Collateral I can offer to the finance institutions'), groups: [
      { h: B('نوع الضمان', 'Type of collateral'), items: [B('وديعة ثابتة', 'Fixed deposit'), B('الأراضي والمباني', 'Land and buildings'), B('الكفالات الشخصية', 'Personal guarantees'), B('الأسهم والسندات', 'Shares and bonds'), B('أصول المشروع (مثل الآلات والمركبات)', 'Business assets (for example machines and vehicles)')] }] }] };
  A[32] = { label: B('النشاط 32: مصادر رأس المال للبدء وجدول سداد القرض', 'Activity 32: Sources of start-up capital and loan repayment schedule'), ref: ['99', '99'], parts: [
    { w: 'p', x: B('حدّد مصادر رأس مالك للبدء (القسم 9.1). يجب أن يساوي المجموع رأس المال اللازم للبدء الذي حسبته في النشاط 30. وإذا قررت الاقتراض فخطّط جدول السداد (القسم 9.2).', 'Identify the sources of your start-up capital (section 9.1). The total must be the same amount as the required start-up capital you calculated in Activity 30. If you decide to borrow, plan your repayment schedule (section 9.2).') },
    { w: 'sources' },
    { w: 'h', x: B('جدول سداد القرض', 'Loan repayment schedule') },
    { w: 'repay' }] };
})();
