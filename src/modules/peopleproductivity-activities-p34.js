/* IYB People and Productivity – Activities 8–17 (Parts III–IV). English wording: ILO 2015 (printed pp. 19–33; answers pp. 23, 37–38; PDF = printed + 11).
   Arabic: PRELIMINARY translation. Printed model answers exist only for Activities 9, 11, 13 and 15. Extends window.SIYB_PP_ACTIVITIES.A.
   Block types (in addition to those of -activities.js): table {head,rows,cls}, form {id,items:[{k,label,rows}]}, tree {tree,cap,note}, kv {rows}. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = (window.SIYB_PP_ACTIVITIES = window.SIYB_PP_ACTIVITIES || { A: {} }).A;
  const JD = [
    ['name', B('اسم المشروع:', 'Name of the business:')], ['title', B('المسمى الوظيفي:', 'Job title:')], ['rep', B('يتبع:', 'Reports to:')], ['sup', B('يشرف على:', 'Supervises the following:')],
    ['obj', B('الأهداف الرئيسية للمنصب:', 'Main objectives of the position:')], ['resp', B('المسؤوليات الرئيسية والمهام الأساسية:', 'Principal responsibilities and main tasks:')], ['req', B('متطلبات الوظيفة:', 'Job requirements:')],
    ['when', B('تاريخ البدء المتوقع وتاريخ الانتهاء إن وُجد وساعات العمل:', 'Expected start date, the end date if applicable and the hours of work:')], ['sal', B('الراتب:', 'Salary:')], ['apply', B('كيفية التقدم:', 'How to apply:')]];
  const EA = [
    ['emp', B('اسم صاحب العمل:', 'Name of employer:')], ['title', B('المسمى:', 'Title:')], ['term', B('مدة العمل:', 'Employment term:')], ['wage', B('الأجر:', 'Wage:')], ['hours', B('ساعات العمل:', 'Hours of work:')],
    ['leave', B('الإجازة المرضية والعطل:', 'Sick leave and holiday:')], ['ben', B('المزايا:', 'Benefits:')], ['rev', B('مراجعة الأداء:', 'Performance review:')]];
  const fld = (id, rows) => ({ t: 'field', id, rows });
  A[8] = { n: 8, part: 'p3', ref: [19, 30], answerRef: null, blocks: [
    { t: 'p', x: B('كم عدد الأشخاص العاملين في مشروعك؟ وما مناصبهم؟ هل لديك هيكل محدد بوضوح للمسؤوليات والتسلسل الهرمي للتبعية والأوصاف الوظيفية؟', 'How many people are working in your business? What are their positions? Do you have a clearly defined structure of responsibilities, reporting hierarchy and job descriptions?') },
    fld('a8.q1', 4)] };
  A[9] = { n: 9, part: 'p3', ref: [20, 31], answerRef: [23, 34], blocks: [
    { t: 'p', x: B('ضع هيكلاً تنظيمياً:', 'Set up an organizational structure:') },
    { t: 'p', x: B('يتوسع Hassan General Store ليصبح شركة تجزئة وجملة. افترض أن هناك مديراً (مالك المشروع)، ومديراً للمشتريات والمخزون، ومديراً للمحاسبة والمالية، ومديراً لمتجر التجزئة، ومديراً للجملة. وهناك متجران للتجزئة يدير كلاً منهما مشرف. ولدى منفذَي التجزئة والجملة موظفو مبيعات.', 'Hassan General Store is expanding to become a retail and wholesale company. Assume that there is a Director (business owner), a Purchasing & Stock Manager, an Accounting and Financial Manager, a Retail Store Manager and a Wholesale Manager. There are two retail stores and each store is managed by a supervisor. Both the retail and wholesale outlets have sales staff.') },
    { t: 'appnote', x: B('لا توفّر هذه الوحدة أداة لرسم الهياكل التنظيمية؛ صِف الهيكل كتابةً أو ارسمه على الورق.', 'This module does not include an organizational-chart tool; describe the structure in writing or draw it on paper.') },
    fld('a9.q1', 5)], answer: [
    { t: 'p', x: B('الهيكل التنظيمي لـ Hassan General Store:', 'Organizational structure of Hassan General Store:') },
    { t: 'tree', note: B('المخطط المطبوع غير منقول؛ يُعرض هيكله كقائمة متدرجة.', 'The printed chart is not reproduced; its structure is shown as an outline.'),
      tree: { name: B('المدير (مالك المشروع)', 'Director (business owner)'), kids: [
        { name: B('مدير المحاسبة والمالية', 'Accounting & Finance Manager') }, { name: B('مدير المشتريات والمخزون', 'Purchasing & Stock Manager') },
        { name: B('مدير التجزئة', 'Retail Manager'), kids: [{ name: B('مشرف المتجر 1', 'Store Supervisor 1'), kids: [{ name: B('موظفو المبيعات', 'Sales staff') }] }, { name: B('مشرف المتجر 2', 'Store Supervisor 2'), kids: [{ name: B('موظفو المبيعات', 'Sales staff') }] }] },
        { name: B('مدير الجملة', 'Wholesale Manager'), kids: [{ name: B('موظفو المبيعات', 'Sales staff') }] }] } }] };
  A[10] = { n: 10, part: 'p3', ref: [21, 32], answerRef: null, blocks: [
    { t: 'p', x: B('ضع هيكلك التنظيمي الخاص وابنِه على الأشخاص العاملين في مشروعك والمهام التي يؤدونها حالياً.', 'Develop your own organizational structure and base it on the people employed in your business and the tasks they are currently performing.') },
    fld('a10.q1', 5)] };
  A[11] = { n: 11, part: 'p4', ref: [27, 38], answerRef: [37, 48], blocks: [
    { t: 'p', x: B('يفتح Hassan General Store نحو 40 ساعة أسبوعياً. ويعمل المالك مشرفاً على المتجر ولديه مساعدا متجر يعاونانه في إدارة المشروع. وقد أدرك أخيراً أنه يجب أن يعمل معه أشخاص مناسبون لديهم المهارات المناسبة واتجاه إيجابي. ولذلك أعدّ قائمة بأهم المهام المطلوب إنجازها. والآن عليه أن يحدد من يؤدي أي عمل، ويتساءل هل ينبغي أن يوظف موظفين إضافيين:', 'Hassan General Store is open about 40 hours per week. The owner acts as the supervisor of the store and has two shop assistants to help him run the business. He has finally understood that he must have the right people with the appropriate skills and a positive attitude working with him. Therefore, he lists the most important tasks to be done. Now, he needs to identify who does which job and he wonders whether he should hire additional staff:') },
    { t: 'table', cls: 'a11', head: [B('المهام', 'Tasks'), B('الساعات أسبوعياً', 'Hours per week')], rows: [
      [B('شراء المخزون', 'Purchasing stock'), '20'], [B('خدمة الزبائن في المتجر', 'Serving customers in the store'), '70'], [B('مسك السجلات ودفع الفواتير', 'Keeping records and paying bills'), '10'],
      [B('ترتيب الرفوف', 'Packing shelves'), '10'], [B('التنظيف', 'Cleaning up'), '20'], [B('توصيل البضائع', 'Delivering goods'), '20'], [B('إجمالي الساعات أسبوعياً', 'Total hours per week'), '150']] },
    { t: 'field', id: 'a11.q1', q: B('1. كم عاملاً مطلوباً؟', '1. How many workers are needed?'), rows: 2 },
    { t: 'field', id: 'a11.q2', q: B('2. من ينبغي أن يؤدي أي عمل؟', '2. Who should do which job?'), rows: 3 },
    { t: 'field', id: 'a11.q3', q: B('3. هل يستطيع Hassan التعاقد من الباطن على بعض العمل بدلاً من توظيف موظف؟ ولماذا؟', '3. Can Hassan subcontract any work instead of hiring an employee? Why?'), rows: 3 }], answer: [
    { t: 'p', x: B('1. إجمالي عدد الساعات المطلوبة لإنجاز العمل في المتجر 150 ساعة أسبوعياً. ويعمل كل شخص نحو 40 ساعة أسبوعياً. لذلك يلزم أربعة أشخاص لتنفيذ جميع المهام بكفاءة.', '1. The total number of hours required to do the work at the store is 150 per week. Each person works about 40 hours per week. Therefore four people are needed to execute all the tasks efficiently.') },
    { t: 'p', x: B('2. المشرف/المالك: شراء المخزون ومسك السجلات ودفع الفواتير.\nمساعد المتجر الأول والثاني: خدمة الزبائن في المتجر وترتيب الرفوف.\nالمراسل: يمكن توظيف موظف رابع للتنظيف وتوصيل البضائع.', '2. Supervisor/owner: Purchasing stock, keeping records and paying bills.\nFirst & second staff assistant: Serving the customers in the store and packing shelves.\nMessenger: A fourth staff can be hired for cleaning up and delivering goods.') },
    { t: 'p', x: B('3. يستطيع Hassan التعاقد من الباطن على أعمال تنظيف المتجر وتوصيل البضائع لأن هذه الخدمة مهارة عامة، ولذلك يمكن لشخص لا صلة مباشرة له بمتجره أداء هذه الأعمال. كما أن التعاقد من الباطن قد يكون خياراً أرخص وأسرع من توظيف موظف.', '3. Hassan can subcontract the work of cleaning the store and delivering goods as this service is a generalized skill, so someone who is not directly connected to his store can also do the jobs. Also, subcontracting might be a cheaper and faster option than hiring an employee.') }] };
  A[12] = { n: 12, part: 'p4', ref: [28, 39], answerRef: null, blocks: [
    { t: 'field', id: 'a12.q1', q: B('ما المهام التي ينبغي تنفيذها في مشروعك وكم ساعة يومياً أو أسبوعياً يتطلب إنجازها؟', 'What are the tasks to be carried out in your business and how many hours per day or week are required to complete the tasks?'), rows: 3 },
    { t: 'field', id: 'a12.q2', q: B('ما المهارات والاتجاهات التي يحتاج إليها العاملون؟', 'What skills and attitudes are needed by the workers?'), rows: 3 },
    { t: 'field', id: 'a12.q3', q: B('هل توظف العدد الصحيح من العاملين؟', 'Are you employing the correct number of workers?'), rows: 2 },
    { t: 'field', id: 'a12.q4', q: B('هل هناك طرق أخرى يمكنك بها إنجاز العمل؟', 'Are there other ways you could have the work done?'), rows: 3 }] };
  A[13] = { n: 13, part: 'p4', ref: [30, 41], answerRef: ['37–38', '48–49'], blocks: [
    { t: 'p', x: B('توصل Hassan إلى أنه يحتاج إلى موظفين إضافيين لإنجاز كل شيء على الوجه الصحيح وفي موعده. وقرر توظيف شخص تكون مسؤوليته الحفاظ على نظافة المتجر وترتيبه وتوصيل البضائع وخدمة الزبائن كلما احتاج مساعدا المتجر إلى مساعدة. ولن يتعاقد Hassan من الباطن على هذه المهام.', 'Hassan has come to the conclusion that additional staff is needed in order to get everything done correctly and on time. He has decided to employ a person whose responsibility will be to keep the shop clean and orderly, deliver goods and serve customers whenever the shop assistants need help. Hassan will not be subcontracting these tasks.') },
    { t: 'p', x: B('أعدّ وصفاً وظيفياً لهذا المنصب.', 'Create a job description for this position.') },
    { t: 'form', id: 'a13', items: JD.map(([k, l]) => ({ k, label: l, rows: k === 'resp' || k === 'req' || k === 'obj' ? 4 : 2 })) }], answer: [
    { t: 'p', x: B('الوصف الوظيفي لمنصب مراسل:', 'Job description for Messenger:') },
    { t: 'kv', rows: [
      [B('اسم المشروع:', 'Name of the business:'), 'Hassan General Store'], [B('المسمى الوظيفي:', 'Job title:'), B('مراسل', 'Messenger')], [B('يتبع:', 'Reports to:'), B('مشرف المحل', 'Shop Supervisor')], [B('يشرف على:', 'Supervises the following:'), B('لا أحد', 'None')],
      [B('الأهداف الرئيسية للمنصب:', 'Main objectives of the position:'), B('المراسل مسؤول عن الحفاظ على نظافة المحل وترتيبه وتوصيل البضائع وخدمة الزبائن كلما احتاج مساعدا المحل إلى مساعدة وكان المراسل غير منشغل بتوصيل البضائع.', 'The Messenger is responsible for keeping the shop clean and orderly, delivering goods, and serving customers whenever the shop assistants need help and the messenger is not delivering goods.')],
      [B('المسؤوليات الرئيسية والمهام الأساسية:', 'Principal responsibilities and main tasks:'), { ol: [B('كل صباح، تنظيف أرضية المحل والرفوف', 'Every morning, clean the shop floor and shelves'), B('توصيل البضائع إلى الزبائن الذين يطلبون التوصيل', 'Deliver goods to the customers that require delivery'), B('خدمة الزبائن عندما يحتاج مساعدا المحل إلى مساعدة', 'Serve customers when the shop assistants need help'), B('أداء أي واجب آخر قد يكون ضرورياً أو يكلّف به مشرف المحل/المالك', 'Perform any other duty that may be necessary or is assigned by the shop supervisor/owner')] }],
      [B('متطلبات الوظيفة:', 'Job requirements:'), B('يجب أن يكون قد أتم التعليم الثانوي ولديه خبرة لا تقل عن سنة في تجارة التجزئة، ويُفضَّل في المتاجر الصغيرة أو المتاجر الكبرى.\nوإضافة إلى ذلك، ينبغي أن يتحلى المتقدم الناجح باتجاه ودّي ومتعاون وأن يبدي استعداداً لمساعدة زملائه عند الحاجة.', 'Must have completed a secondary education and must have at least one year of experience in retail, preferably in convenience stores or supermarkets.\nIn addition, a successful applicant should have a friendly and helpful attitude and should exhibit the willingness to help fellow workers when needed.')],
      [B('تاريخ البدء المتوقع وتاريخ الانتهاء إن وُجد وساعات العمل:', 'Expected start date, the end date if applicable and the hours of work:'), B('هذه الوظيفة بدوام كامل. ومدة العقد سنة واحدة قابلة للتجديد بحسب الأداء. وسيبدأ المرشح الذي يقع عليه الاختيار العمل في 1 سبتمبر.\nساعات العمل: 40 ساعة أسبوعياً؛ من 8:00 صباحاً إلى 5:00 مساءً (تشمل ساعة للغداء) من الاثنين إلى الجمعة.', 'This job is full time. The contract will be for one year and is renewable, depending upon the performance. The candidate that has been chosen will start the job on Sep 1st.\nHours of work: 40 hours per week; from 8:00 am to 5:00 pm (includes one hour for lunch) from Monday to Friday.')],
      [B('الراتب والمزايا:', 'Salary and benefits:'), B('سيُقدَّم راتب شهري ومزايا تنافسية.', 'Competitive monthly salary and benefits will be provided.')],
      [B('كيفية التقدم:', 'How to apply:'), B('للحصول على موعد، اتصل بالسيد Hassan على الرقم 056 6823889', 'To make an appointment, call Mr Hassan 056 6823889')]] }] };
  A[14] = { n: 14, part: 'p4', ref: [30, 41], answerRef: null, blocks: [
    { t: 'p', x: B('هل تكتب أوصافاً وظيفية في مشروعك؟ وإذا كنت تفعل، فما الذي تتضمنه؟ وهل يفهم العاملون أوصافهم الوظيفية؟', 'Do you write job descriptions in your business? If so, what do the job descriptions include? Do workers understand their job descriptions?') },
    fld('a14.q1', 4)] };
  A[15] = { n: 15, part: 'p4', ref: ['31–32', '42–43'], answerRef: [38, 49], blocks: [
    { t: 'p', x: B('سيوظف مالك Hassan General Store عاملاً جديداً لتنظيف المتجر وترتيبه وتوصيل البضائع والمساعدة في خدمة الزبائن عندما يحتاج مساعدا المتجر إلى مساعدة.', 'The owner of Hassan General Store is going to employ a new worker for cleaning and organizing the store, delivering goods and helping to serve customers when shop assistants require help.') },
    { t: 'p', x: B('في النشاط السابق أعددت وصفاً وظيفياً لهذا المنصب. وقد أصبح Hassan الآن مستعداً لمقابلة المتقدمين.', 'In the previous activity, you created a job description for this position. Hassan is now ready to interview the applicants.') },
    { t: 'field', id: 'a15.q1', q: B('1. ما الأسئلة التي ينبغي أن يطرحها؟', '1. What questions should he ask?'), rows: 3 },
    { t: 'field', id: 'a15.q2', q: B('2. كيف ينبغي أن يختبر المتقدمين؟', '2. How should he test the applicants?'), rows: 3 },
    { t: 'p', x: B('3. أعدّ مسودة اتفاق عمل تحدد الشروط المذكورة أعلاه.', '3. Draft an employment agreement specifying the above mentioned conditions.') },
    { t: 'appnote', x: B('حقول الاتفاق أدناه تتبع التسميات المطبوعة في النموذج الوارد في إجابات الدليل (ص. 38).', 'The agreement fields below follow the labels printed in the manual’s model answer (p. 38).') },
    { t: 'form', id: 'a15', items: EA.map(([k, l]) => ({ k, label: l, rows: 2 })) }], answer: [
    { t: 'p', x: B('1. ما النظام الذي ينبغي استخدامه للتنظيف؟ وكيف ينبغي فحص عمليات التسليم للتأكد من صحتها؟', '1. What system should be used for cleaning? How should the deliveries be checked to make sure that they are correct?') },
    { t: 'p', x: B('2. الاختبار بإجراء يوم تجريبي وملاحظة كيف ينظف المتقدمون المتجر، وبفحص مدى معرفة المتقدمين بشوارع البلدة وغيرها.', '2. Test by conducting a trial day and observe how applicants clean the store, and by checking how well applicants know the streets in the town, etc.') },
    { t: 'appnote', x: B('تصحيح مطبعي موثَّق: النص الإنجليزي المطبوع «trail day» (ص. 38) ويُعرض هنا «trial day».', 'Documented typographical correction: the printed English text reads “trail day” (p. 38); “trial day” is shown here.') },
    { t: 'p', x: B('3. اتفاق العمل:', '3. Employment agreement:') },
    { t: 'kv', title: B('اتفاق عمل', 'EMPLOYMENT AGREEMENT'), rows: [
      [B('اسم صاحب العمل:', 'Name of employer:'), 'Hassan General Store'], [B('المسمى:', 'Title:'), B('مراسل', 'Messenger')], [B('مدة العمل:', 'Employment term:'), B('سنة واحدة (قابلة للتجديد بحسب الأداء)', 'One year (renewable depending upon the performance)')],
      [B('الأجر:', 'Wage:'), B('550$ شهرياً. تُدفع نقداً في اليوم الأخير من الشهر.', '$550/month. Paid in cash on the last day of the month.')],
      [B('ساعات العمل:', 'Hours of work:'), B('40 ساعة أسبوعياً من 8:00 صباحاً إلى 5:00 مساءً (تشمل ساعة للغداء) من الاثنين إلى الجمعة.', '40 hours per week from 8:00 am to 5:00 pm (includes one hour for lunch) from Monday to Friday.')],
      [B('الإجازة المرضية والعطل:', 'Sick leave and holiday:'), B('ستة أيام إجازة مرضية مدفوعة وعشرة أيام عطلة.', 'Six days of paid sick leave and ten days of holidays.')],
      [B('المزايا:', 'Benefits:'), B('يُدفع 7% من الأجر لبرنامج الضمان الاجتماعي والمنافع الصحية الوطني.', '7% of the wage is paid to the National Social Security and Health Benefit program.')],
      [B('مراجعة الأداء:', 'Performance review:'), B('تُجرى مراجعة أداء مكتوبة كل ستة أشهر. وتُمنح أيضاً مكافأة عن الأداء الجيد.', 'A written performance review will be made every six months. A bonus will also be awarded for good performance.')]] }] };
  A[16] = { n: 16, part: 'p4', ref: [32, 43], answerRef: null, blocks: [
    { t: 'p', x: B('ما الذي ينبغي أن يتضمنه برنامج التهيئة؟', 'What should be included in an induction programme?') }, fld('a16.q1', 4)] };
  A[17] = { n: 17, part: 'p4', ref: [33, 44], answerRef: null, blocks: [
    { t: 'p', x: B('كيف تعرف أن لديك الأشخاص المناسبين في منظمتك؟ هل اخترت الشخص المناسب للأسباب المناسبة؟ هل أبرمت عقداً؟ ما مدى معرفة الموظفين بالقوانين والقواعد التي تؤثر في عملهم؟ هل ساعدتهم على الاندماج وفهم مشروعك؟', 'How do you know that you have the right people in your organization? Did you choose the right person for the right reasons? Did you make a contract? How well do the employees know the laws and rules affecting their employment? Have you helped them to settle in and to understand your business?') },
    fld('a17.q1', 5)] };
})();
