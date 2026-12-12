/* SYB activities – Phase 6: Activity 33 (readiness checklist), the Action Plan (not numbered in the manual; keyed 34) and the booklet
   Executive summary (keyed 35). Entries are the learner's own and stay on this device.
   Store paths: activities.a33.q1–q24 ('y'|'n'), plan.action.<heading>.a|c|w|r, plan.exec.*. Counts and results are display-only. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = (window.SIYB_SYB_ACTIVITIES = window.SIYB_SYB_ACTIVITIES || { A: {} }).A;
  const Q = [
    ['هل قررت السلع و/أو الخدمات التي ستبيعها؟', 'Have you decided what goods and/or services you are going to sell?'],
    ['هل تعرف من سيكون زبائنك؟', 'Do you know who your customers will be?'],
    ['هل سألت زبائن محتملين عن رأيهم في السلع أو الخدمات التي تقترحها؟', 'Have you asked any potential customers what they think about your proposed goods or services?'],
    ['هل تعرف من سيكون منافسوك؟', 'Do you know who your competitors will be?'],
    ['هل تعرف الأسعار التي يتقاضاها منافسوك؟', 'Do you know what prices your competitors charge?'],
    ['هل قررت الأسعار التي ستتقاضاها؟', 'Have you decided what prices you will charge?'],
    ['هل وجدت موقعاً جيداً لمشروعك؟', 'Have you found a good location for your business?'],
    ['هل قررت نوع التوزيع الذي ستستخدمه؟', 'Have you decided what kind of distribution you will use?'],
    ['هل قررت نوع الترويج الذي ستقوم به؟', 'Have you decided what kind of promotions you are going to do?'],
    ['هل تعرف كم ستكلّف أنشطة الترويج؟', 'Do you know how much your promotions will cost?'],
    ['هل قررت العاملين الذين ستحتاجهم وكم سيكلّفون؟', 'Have you decided what staff you will need and how much staff will cost?'],
    ['هل حسبت لنفسك أجراً يمكّنك من تلبية الحاجات الأساسية لأسرتك؟', 'Have you calculated a wage for yourself that will enable you to meet your household’s basic needs?'],
    ['هل قررت الشكل القانوني الذي سيتخذه مشروعك؟', 'Have you decided which legal form your business will take?'],
    ['هل تعرف كل المتطلبات القانونية لمشروعك؟', 'Do you know all the legal requirements for your business?'],
    ['هل قررت نوع التأمين الذي سيحتاجه مشروعك؟', 'Have you decided what insurance your business will need?'],
    ['هل تعرف كم سيكلّف التأمين؟', 'Do you know how much the insurance will cost?'],
    ['هل أعددت خطة مبيعات؟', 'Have you made Sales Plan?'],
    ['هل تُظهر خطة المبيعات وخطة التكاليف ربحاً في السنة الأولى؟', 'Do your Sales Plan and Cost Plan show a profit for the first year?'],
    ['هل أعددت خطة تدفق نقدي؟', 'Have you made a Cash Flow Plan?'],
    ['هل تُظهر خطة التدفق النقدي أن النقد لن ينفد خلال الأشهر الستة الأولى؟', 'Does your Cash Flow Plan show that you will not run out of cash during the first six months?'],
    ['هل حسبت مقدار رأس المال اللازم لبدء مشروعك؟', 'Have you calculated how much start-up capital you need to start your business?'],
    ['هل جمعت المال لكامل رأس المال اللازم للبدء؟', 'Have you raised the money for all your required start-up capital?'],
    ['هل عرفت أي مساعدة يمكنك الحصول عليها من مزوّدي خدمات تطوير الأعمال والجمعيات ومؤسسات التمويل والجهات الحكومية؟', 'Have you found out what assistance you can get from business development service providers, associations, finance institutions and government agencies?'],
    ['هل قيّمت الأثر الإيجابي أو السلبي لمشروعك على المجتمع المحلي والبيئة الطبيعية؟', 'Have you assessed the positive or negative impact your business has on your community and the natural environment?']];
  A[33] = { label: B('النشاط 33: قائمة التحقق من الجاهزية', 'Activity 33: Readiness checklist'), ref: ['101', '101'], parts: [
    { w: 'p', x: B('مرّ على أسئلة قائمة التحقق وضع علامة «نعم» أو «لا» لكل سؤال. إذا لم تكن متأكداً فاختر «لا». يُحسب عدد الإجابات تلقائياً ولا يُحفظ.', 'Go through the questions in the checklist. Tick either “YES” or “NO” for each question. If you are not sure about the answer, tick NO. The counts are calculated automatically and are not saved.') },
    { w: 'ready', qs: Q.map((q) => B(q[0], q[1])) },
    { w: 'readyband' }] };
  const H = [['المنتج', 'Product'], ['المكان', 'Place'], ['العملية', 'Process'], ['السعر', 'Price'], ['الأشخاص', 'People'], ['الترويج', 'Promotion'], ['الدليل المادي', 'Physical Evidence'], ['العاملون', 'Staff'], ['المسؤوليات القانونية والتأمين', 'Legal responsibilities and insurance'], ['احتساب التكلفة', 'Costing'], ['رأس المال اللازم للبدء', 'Required start-up capital'], ['شكل المشروع', 'Form of business'], ['الأثر على المجتمع والبيئة الطبيعية', 'Impact on community and natural environment'], ['الشراء', 'Buying'], ['التخطيط المالي', 'Financial planning'], ['مصادر رأس المال للبدء', 'Sources of start-up capital']];
  A[34] = { label: B('الخطة التنفيذية لبدء مشروعك', 'Action Plan for starting your business'), ref: ['104', '104'], parts: [
    { w: 'p', x: B('اكتب تحت كل عنوان ما عليك فعله، ومن ستتصل به، ومتى، ومن المسؤول.', 'Fill in everything you need to do under each heading, who you should contact and when you will do it.') },
    { w: 'action', heads: H.map((h) => B(h[0], h[1])), cols: [B('الإجراء المطلوب', 'Action required'), B('جهة الاتصال', 'Contact'), B('التوقيت', 'When'), B('الشخص المسؤول', 'Responsible person')] }] };
  A[35] = { label: B('الملخص التنفيذي', 'Executive summary'), ref: ['01', '01'], parts: [
    { w: 'p', x: B('خطة المشروع هذه توقّع للفترة من ... إلى ...', 'This business plan is a projection for the period from ... till ...') },
    { w: 'line', path: 'plan.exec.from', label: B('الفترة من (التاريخ)', 'Period from (date)') },
    { w: 'line', path: 'plan.exec.to', label: B('الفترة إلى (التاريخ)', 'Period till (date)') },
    { w: 'line', path: 'plan.exec.name', label: B('اسم المشروع', 'Name of the business') },
    { w: 'line', path: 'plan.exec.address', label: B('عنوان الاتصال', 'Contact address') },
    { w: 'line', path: 'plan.exec.phone', label: B('الهاتف', 'Telephone') },
    { w: 'radio', path: 'plan.exec.type', label: B('نوع المشروع', 'Type of business'), opts: [['manufacturer', B('مصنّع للسلع التالية', 'Manufacturer of the following good(s)')], ['service', B('مقدّم الخدمات التالية', 'Service operator to provide the following service(s)')], ['retailer', B('تاجر مفرد يدير المتجر التالي', 'Retailer running the following type of shop')], ['wholesaler', B('تاجر جملة يدير العمل التالي', 'Wholesaler running the following wholesale business')], ['other', B('أخرى (حدد)', 'Other (please specify)')]] },
    { w: 'area', path: 'plan.exec.typedetail', label: B('تفاصيل نوع المشروع (السلع أو الخدمات أو نوع المتجر)', 'Details of the type of business (goods, services or type of shop)'), rows: 3 },
    { w: 'line', path: 'plan.exec.legal', label: B('الشكل القانوني', 'Legal form') },
    { w: 'area', path: 'plan.exec.owners', label: B('المالكون', 'Owners'), rows: 3 },
    { w: 'area', path: 'plan.exec.managers', label: B('المديرون', 'Managers') , rows: 3 },
    { w: 'p', x: B('المؤهلات والخبرات في السير الذاتية المرفقة.', 'Qualifications and experience in attached CVs.') },
    { w: 'area', path: 'plan.exec.customers', label: B('الزبائن', 'Customers'), rows: 3 },
    { w: 'area', path: 'plan.exec.staff', label: B('العاملون', 'Staff'), rows: 3 },
    { w: 'grid', base: 'plan.exec.src', cols: [{ h: B('مصادر رأس المال للبدء', 'Sources of start-up capital'), k: 'line' }, { h: B('المبلغ', 'Amount'), k: 'num' }], rows: 4, max: 8, cap: B('مصادر رأس المال للبدء', 'Sources of start-up capital') }] };
})();
