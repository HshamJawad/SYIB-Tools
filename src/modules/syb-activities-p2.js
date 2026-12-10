/* SYB activities – Phase 2: Activities 5–17 (Part IV, The Marketing Plan).
   Numbers follow the English manual. Entries are the learner's own and stay on this device (store paths: activities.a5…a10, plan.market.*).
   The plan.market.* data IS the Marketing Plan section (2.1–2.8 and 3) of the Business Plan booklet and is shared with the booklet module in a later phase.
   Column headings of the grids follow the English manual's worked examples; the Arabic headings follow the Arabic edition where it has the same column. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = (window.SIYB_SYB_ACTIVITIES = window.SIYB_SYB_ACTIVITIES || { A: {} }).A;
  const area = (path, label, rows) => ({ w: 'area', path, label, rows });
  const grid = (base, cols, rows, max, cap) => ({ w: 'grid', base, cols, rows, max: max || 12, cap });
  const col = (h, k, sum) => ({ h, k: k || 'area', sum: !!sum });

  A[5] = { label: B('النشاط 5: مصادر معلومات السوق', 'Activity 5: Sources of market information'), ref: ['17', '17'], parts: [
    { w: 'p', x: B('يجب أن تبحث عن معلومات إضافية عن السوق من مجموعة متنوعة من المصادر. أدرج جميع المصادر التي تعرفها.', 'You need to find out more information about the market from a variety of sources. List all the sources that you are aware of.') },
    area('activities.a5.sources', B('مصادر معلومات السوق', 'Sources of market information'), 5)] };

  A[6] = { label: B('النشاط 6: دراسة السوق', 'Activity 6: Market research'), ref: ['21', '21'], parts: [
    { w: 'p', x: B('أجرِ دراسة سوق لمشروعك المقترح بجمع معلومات عن سلعك أو خدماتك وزبائنك ومنافسيك. تساعدك الأعمدة الخمسة في نموذج دراسة السوق:', 'Do market research for your own proposed business by collecting information about your goods or services, customers and competitors. The five columns in the Market Research form will guide you.') },
    { w: 'ul', items: [
      B('العمود 1: فكّر في كل سلعة أو خدمة ستبيعها وسجّلها.', 'Column 1: Think about and list each good or service you will sell.'),
      B('العمود 2: فكّر في الزبائن الذين يريدون تلك السلعة أو الخدمة ومستعدون لدفع ثمنها، وسجّل كل أنواع الزبائن.', 'Column 2: Think about the customers who want that good or service and are willing to pay for it. Write all the types of customers.'),
      B('العمود 3: فكّر في حاجات فئات الزبائن التي قد تلبّيها السلعة أو الخدمة، وسجّل أي تفضيلات محددة لديهم، وأين يرغبون بالشراء وكيف وكم هم مستعدون لدفعه.', 'Column 3: Think about and list the needs of the customer segments that the good or service may satisfy. Also, list particular preferences that different customers may have about the good or service, where those customers may wish to buy it, how the customers want to buy it and what the customers are willing to pay.'),
      B('العمود 4: صف المعلومات الهامة التي عرفتها عن منافسيك، وخاصة مزاياهم التنافسية.', 'Column 4: Describe the important information that you have learned about your competitors, especially their competitive advantages.'),
      B('العمود 5: دوّن الثغرات التي تلاحظها في حاجات الزبائن ولم يلبّها المنافسون. تساعدك على تحديد ما ستفعله بطريقة مختلفة وكيف.', 'Column 5: Write down the gaps that you notice in the needs of customers that competitors have not fulfilled. This information is important for you to decide what you would do differently to meet the unmet needs and how you would do it.')] },
    grid('plan.market.research', [col(B('(1) المنتجات', '(1) Products')), col(B('(2) الزبائن', '(2) Customers')), col(B('(3) حاجات الزبائن وتفضيلاتهم', '(3) Needs and preferences of customers')), col(B('(4) المنافسون', '(4) Competitors')), col(B('(5) الثغرات في السوق', '(5) Gaps (that competitors have not fulfilled)'))], 3, 10, B('دراسة السوق', 'Market Research'))] };

  A[7] = { label: B('النشاط 7: دوّن نتائج دراسة السوق', 'Activity 7: Write your market research findings'), ref: ['22', '22'], parts: [
    { w: 'p', x: B('عندما تنهي دراسة السوق لمشروعك المقترح، دوّن نتائجها في القسم 2.1 «دراسة السوق» من كتيّب خطة المشروع.', 'When you have finished the market research for your proposed business, write your findings in section 2.1: “Market research” in the Business Plan booklet.') },
    { w: 'appnote', x: B('في هذه الأداة: جدول النشاط 6 هو القسم 2.1 من الكتيّب، ويُحفظ مرة واحدة ويُعاد استخدامه في وحدة الكتيّب لاحقاً.', 'In this application: the Activity 6 table is booklet section 2.1; it is saved once and will be reused by the booklet module later.') }] };

  A[8] = { label: B('النشاط 8: صف سلعك أو خدماتك', 'Activity 8: Describe your goods or services'), ref: ['22', '22'], parts: [
    { w: 'p', x: B('صف سلعك أو خدماتك بأكبر قدر ممكن من التفاصيل:', 'Describe your goods or services with as much detail as possible:') },
    area('activities.a8.goods', B('وصف السلع أو الخدمات', 'Description of goods or services'), 5)] };

  A[9] = { label: B('النشاط 9: المنتج وحاجات الزبائن', 'Activity 9: Product and customers’ needs'), ref: ['23', '23'], parts: [
    { w: 'p', x: B('تحقّق الآن إن كانت سلعك أو خدماتك تلبي حاجات زبائنك:', 'Now, check whether your product meets your customers’ needs:') },
    area('activities.a9.needs', B('هل يلبي منتجي حاجات زبائني؟', 'Does my product meet my customers’ needs?'), 4),
    { w: 'p', x: B('عندما تفكر ملياً في السلع أو الخدمات التي ستبيعها وتحددها، أكمل القسم 2.2 «المنتج» في خطة التسويق ضمن كتيّب خطة المشروع:', 'When you have thought about and decided what goods or services you will sell, complete section 2.2: “Product” in your own Marketing Plan in the Business Plan booklet.') },
    grid('plan.market.product', [col(B('السلعة أو الخدمة أو مجموعة المنتجات', 'Good, service or range of products'), 'line'), col(B('الجودة', 'Quality')), col(B('الحجم (القياس)', 'Size'), 'line'), col(B('اللون', 'Colour'), 'line'), col(B('التغليف', 'Packaging'), 'line'), col(B('شهادات الاعتماد', 'Certification'), 'line')], 2, 8, B('خطة التسويق: المنتج', 'Marketing Plan: Product'))] };

  A[10] = { label: B('النشاط 10: عوامل تحديد السعر', 'Activity 10: Factors that influence price'), ref: ['26', '26'], parts: [
    { w: 'p', x: B('اكتب جميع العوامل التي قد تؤثر في سعر سلعك أو خدماتك:', 'List all the factors that may influence the price of your goods or services:') },
    area('activities.a10.factors', B('العوامل المؤثرة في السعر', 'Factors that influence the price'), 5)] };

  A[11] = { label: B('النشاط 11: السعر', 'Activity 11: Price'), ref: ['27', '27'], parts: [
    { w: 'p', x: B('قرّر السعر الذي ستتقاضاه والحسومات التي ستقدمها وإن كنت ستبيع بالآجل لأي زبون، ثم دوّن ذلك في القسم 2.3 «السعر» في خطة التسويق ضمن كتيّب خطة المشروع. (لا يمكن إقرار الأسعار النهائية قبل حساب التكاليف في القسم IX.)', 'Decide what price you will charge, what discounts you will give and if you are going to give credit to any customer. Fill your decision in section 2.3: “Price” in your own Marketing Plan in the Business Plan booklet. (Final prices cannot be set before costing in Part IX.)') },
    grid('plan.market.price', [col(B('السلعة أو الخدمة أو مجموعة المنتجات', 'Good, service or range of products'), 'line'), col(B('التكلفة', 'Cost'), 'line'), col(B('السعر المقبول من الزبائن', 'The price that customers are willing to pay'), 'line'), col(B('أسعار المنافسين', 'Competitor’s price'), 'line'), col(B('سعري', 'Price'), 'line'), col(B('أسباب تحديد هذا السعر', 'Reasons for setting this price'))], 2, 8, B('خطة التسويق: السعر', 'Marketing Plan: Price')),
    area('plan.market.priceDiscounts', B('استراتيجيات الحسومات وأسبابها', 'Discounts: who gets them and why'), 3),
    area('plan.market.priceCredit', B('البيع بالآجل: لمن ولماذا', 'Credit: to whom and why'), 3)] };

  A[12] = { label: B('النشاط 12: المكان', 'Activity 12: Place'), ref: ['31', '31'], parts: [
    { w: 'p', x: B('قرّر الآن أين ستقيم مشروعك ودوّن الموقع الذي اخترته في القسم 2.4 «المكان» من خطة التسويق في كتيّب خطة المشروع. وإن كنت تنوي إطلاق مشروع تصنيعي فحدّد نوع التوزيع الذي ستعتمده.', 'Now decide where you should locate your business. Write down the location that you have chosen in section 2.4: “Place” in your Marketing Plan in the Business Plan booklet. If you plan to start a manufacturing business, decide which type of distribution you will use and write it in your Business Plan booklet.') },
    { w: 'line', path: 'plan.market.place.location', label: B('الموقع', 'Location') },
    area('plan.market.place.locationWhy', B('أسباب اختيار الموقع', 'Reasons for choosing this location'), 3),
    { w: 'radio', path: 'plan.market.place.dist', label: B('طريقة التوزيع', 'Method of distribution'), opts: [['direct', B('مباشر', 'Direct')], ['retail', B('بيع لتجار المفرد', 'Retail')], ['wholesale', B('بالجملة', 'Wholesale')], ['other', B('أخرى', 'Others')]] },
    area('plan.market.place.distWhy', B('أسباب اختيار طريقة التوزيع', 'Reasons for choosing this method of distribution'), 3)] };

  A[13] = { label: B('النشاط 13: الترويج', 'Activity 13: Promotion'), ref: ['33', '33'], parts: [
    { w: 'p', x: B('فكّر في الطرق المختلفة التي يمكنك استخدامها للترويج لمشروعك. وعندما تقرر، أكمل القسم 2.5 «الترويج» من خطة التسويق في كتيّب خطة المشروع.', 'Think about the different methods you can use to promote your business. When you have decided what methods you will use, fill in section 2.5: “Promotion” of your own Marketing Plan in the Business Plan booklet.') },
    grid('plan.market.promotion', [col(B('الوسيلة', 'Means'), 'line'), col(B('التفاصيل', 'Details')), col(B('التكلفة', 'Costs'), 'num', true)], 4, 12, B('خطة التسويق: الترويج', 'Marketing Plan: Promotion'))] };

  A[14] = { label: B('النشاط 14: الأشخاص', 'Activity 14: People'), ref: ['35', '35'], parts: [
    { w: 'p', x: B('فكّر في المناصب أو الوظائف الأساسية التي يحتاجها مشروعك. وعندما تقرر، أكمل القسم 2.6 «الأشخاص» من خطة التسويق في كتيّب خطة المشروع.', 'Think about the key positions you need for your business. When you have decided what they should be, fill in section 2.6: “People” in your own Marketing Plan in the Business Plan booklet.') },
    grid('plan.market.people', [col(B('المنصب أو الوظيفة', 'Position'), 'line'), col(B('معايير التوظيف', 'Recruiting criteria')), col(B('خطة التدريب', 'Training plan'))], 2, 8, B('خطة التسويق: الأشخاص', 'Marketing Plan: People'))] };

  A[15] = { label: B('النشاط 15: العمليات', 'Activity 15: Process'), ref: ['36', '36'], parts: [
    { w: 'p', x: B('فكّر في عملية تُرضي زبائنك وتدفعهم إلى شراء منتجك. وعندما تقرر، أكمل القسم 2.7 «العمليات» من خطة التسويق في كتيّب خطة المشروع.', 'Think about a process that would please your customers and make them decide to buy your product. When you have decided on a process, fill in section 2.7: “Process” in your own Marketing Plan in the Business Plan booklet.') },
    area('plan.market.process', B('الخطوات التي يمر بها الزبون (خطوة في كل سطر)', 'Steps the customer goes through (one step per line)'), 6)] };

  A[16] = { label: B('النشاط 16: الهوية المادية', 'Activity 16: Physical evidence'), ref: ['37', '37'], parts: [
    { w: 'p', x: B('فكّر في العناصر الأساسية للهوية المادية التي ستعتمدها. وعندما تقرر المظهر الذي تريد أن تقدمه للزبائن، أكمل القسم 2.8 «الهوية المادية» من خطة التسويق في كتيّب خطة المشروع.', 'Think about the key physical evidence that you would implement for your business. When you have decided on the appearance you want to give to customers, fill in section 2.8: “Physical Evidence” in your own Marketing Plan in the Business Plan booklet.') },
    area('plan.market.physical', B('عناصر الهوية المادية', 'Physical evidence'), 5)] };

  A[17] = { label: B('النشاط 17: تقدير المبيعات', 'Activity 17: Sales estimation'), ref: ['38', '39'], parts: [
    { w: 'p', x: B('فكّر في حجم المبيعات الذي يمكنك تحقيقه والحصة السوقية التي يمكنك الاستحواذ عليها خلال ستة أشهر أو سنة. وعندما تحدد رقماً، أكمل القسم 3 «تقدير المبيعات» من خطة التسويق في كتيّب خطة المشروع.', 'Think about the sales volume that you could achieve and the market share that you could capture within six months or one year. When you have come up with a figure, fill in section 3: “Sales estimation” in your Marketing Plan in the Business Plan booklet.') },
    { w: 'sales', base: 'plan.market.sales', rows: 4, max: 10, months: 6, cap: B('تقدير المبيعات', 'Sales estimation') },
    { w: 'appnote', x: B('الحسابات (المجاميع والحصة السوقية) آلية وللعرض فقط، ولا تُحفظ. أدخل أسماء الأشهر في رؤوس الأعمدة بحسب تاريخ بدء مشروعك.', 'Totals and market share are calculated automatically for display only and are not saved. Enter the month names in the column headings according to your start date.') }] };
})();
