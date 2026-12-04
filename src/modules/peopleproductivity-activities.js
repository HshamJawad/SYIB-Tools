/* IYB People and Productivity – Activities 1–7 (Parts I–II). English wording: ILO 2015 (printed pp. 2–14, answers pp. 8 and 16–17; PDF = printed + 11).
   Arabic: PRELIMINARY translation. Printed model answers exist only for Activities 2, 3, 5 and 6; Activities 1, 4 and 7 have none.
   Block types: p, ul, field {id,q?,rows}, table {head,rows}, a5 (Activity 5 table, 9 rows x 3 columns), data6 (Activity 6 data), appnote (application guidance, not manual text). */
window.SIYB_PP_ACTIVITIES = (() => {
  const B = (ar, en) => ({ ar, en });
  const A = {};
  A[1] = { n: 1, part: 'p1', ref: [2, 13], answerRef: null, blocks: [
    { t: 'p', x: B('الآن وقد فهمت كيف ترتبط الإنتاجية بمدخلات مشروعك ومخرجاته، كيف تقيس الإنتاجية؟ لنُدرج جميع مؤشرات الإنتاجية الممكنة لمشروعك.', 'Now that you understand how productivity relates to the input and output of your business, how do you measure productivity? Let’s list all the possible productivity indicators of your business.') },
    { t: 'field', id: 'a1.list', rows: 5 },
    { t: 'ul', head: B('فيما يلي أمثلة على مؤشرات الإنتاجية:', 'Here are some examples of productivity indicators:'), items: [
      B('عدد الملابس التي ينتجها العامل عن كل ساعة يتقاضى عنها أجراً', 'The number of garments a worker produces for each hour that he or she receives a salary'),
      B('المبيعات الأسبوعية لكل متر مربع من مساحة المحل', 'The weekly sales per square metre of shop space'),
      B('عدد أرجل الكراسي التي تستطيع آلة خراطتها في اليوم إذا عملت دون توقف (يعتمد العدد المنتَج على الآلة وعلى مشغّلها)', 'The number of chair legs a machine can turn in a day if working non-stop (the number produced will depend on the machine as well as on the machine operator)'),
      B('عدد القمصان التي يستطيع الموظف خياطتها في الساعة خلال نوبة عمله البالغة ثماني ساعات', 'The number of shirts an employee can sew per hour during his or her eight hour shift'),
      B('إجمالي تكلفة الرواتب المدفوعة بالنسبة إلى إجمالي مبيعات المشروع', 'The total cost of the salaries paid in relation to the total sales of the business')] },
    { t: 'p', x: B('ويُعبَّر عن الإنتاجية أحياناً أيضاً برقم يُستخرج بقسمة قيمة المخرجات على قيمة المدخلات.', 'Productivity is also sometimes expressed in a figure that is found by dividing the value of the output by the value of input.') }
  ] };
  A[2] = { n: 2, part: 'p1', ref: [2, 13], answerRef: [8, 19], blocks: [
    { t: 'table', cls: 'a2', head: [B('', ''), B('', ''), B('A', 'A'), B('B', 'B')], lead: B('المشروع', 'Business'), rows: [
      [B('المخرجات', 'Output'), B('المبيعات', 'Sales'), '$150,000', '$300,000'],
      [B('المدخلات', 'Input'), B('تكلفة البضائع المباعة', 'Cost of goods sold'), '($100,000)', '($210,000)'],
      ['', B('الرواتب/الأجور', 'Salaries/wages'), '($15,000)', '($35,000)'],
      ['', B('تكاليف أخرى', 'Other costs'), '($10,000)', '($20,000)'],
      [B('الربح', 'Profit'), '', '$25,000', '$35,000']] },
    { t: 'field', id: 'a2.q1', q: B('1. أي المشروعين يحقق ربحاً أكبر؟', '1. Which business makes more profit?'), rows: 2 },
    { t: 'field', id: 'a2.q2', q: B('2. أي المشروعين لديه إنتاجية موظفين أعلى؟ وأيهما لديه إنتاجية إجمالية أعلى؟', '2. Which business has higher employee productivity? Which has higher overall productivity?'), rows: 2 },
    { t: 'field', id: 'a2.q3', q: B('3. هل تستطيع ملاحظة مشكلة؟ ماذا توصي؟', '3. Can you spot a problem? What would you recommend?'), rows: 2 }
  ], answer: [
    { t: 'p', x: B('1. المشروع B أكثر ربحية (المبيعات 300,000$ – المدخلات 265,000$ = الربح 35,000$).', '1. Business B is more profitable (Sales $300,000 – Input $265,000 = Profit $35,000).') },
    { t: 'p', x: B('2. إنتاجية الموظفين = المبيعات/الرواتب أو الأجور', '2. Employee productivity= Sales/Salaries or wages') },
    { t: 'p', x: B('المشروع A لديه إنتاجية موظفين أعلى:', 'Business A has higher employee productivity:') },
    { t: 'p', x: B('150,000$/15,000$ = 10 مقابل B: 300,000$/35,000$ = 8.5', '$150,000/$15,000 = 10 compared to B: $300,000/$35,000 = 8.5') },
    { t: 'p', x: B('الإنتاجية الإجمالية = المبيعات/تكاليف المدخلات', 'Overall productivity= Sales/Input costs') },
    { t: 'p', x: B('المشروع A لديه إنتاجية إجمالية أعلى:', 'Business A has a higher overall productivity:') },
    { t: 'p', x: B('150,000$/125,000$ = 1.2 مقابل B: 300,000$/265,000$ = 1.13', '$150,000/$125,000 = 1.2 compared to B: $300,000/$265,000 = 1.13') },
    { t: 'p', x: B('3. هناك مشكلة في المشروع B. فهو يحقق قيمة مبيعات أعلى بتكلفة عالية جداً.', '3. There is a problem with Business B. It achieves higher sales value at a very high cost.') },
    { t: 'p', x: B('التوصية: سيؤدي تدريب أفضل للموظفين الأكفاء إلى مبيعات أكثر. انتبه إلى عملية التوظيف حتى تتجنب الإفراط في التوظيف وتستقطب موظفين أكفاء. كما أن ضمان مكان عمل آمن وصحي سيقلل خسارة الإنتاجية الناتجة عن مرض الموظفين أو دورانهم.', 'Recommendation: Better training of efficient employees will result in more sales. Pay attention to the recruitment process so that you can prevent overstaffing and hire efficient employees. Also, ensuring a safe and healthy workplace will reduce loss of productivity through employee illness or turnover.') }
  ] };
  A[3] = { n: 3, part: 'p1', ref: [5, 16], answerRef: [8, 19], blocks: [
    { t: 'p', x: B('من الرسوم في الصفحة السابقة، اكتب لماذا تظن أن هذه المشروعات غير منتجة.', 'From the illustrations on the previous page, write down why you think these businesses are unproductive.') },
    { t: 'field', id: 'a3.q1', rows: 5 }
  ], answer: [
    { t: 'p', x: B('أصحاب المشروعات الخمسة هؤلاء يغفلون إيلاء اهتمام كافٍ للدور الذي يؤديه العاملون في إنجاح مشروعاتهم. فهم لا يفهمون كيف يستطيع عاملوهم مساعدتهم على تحسين الإنتاجية وزيادة الأرباح.', 'These five business owners neglect to pay enough attention to the role that people play in making their businesses successful. They do not understand how their employees could help them to improve productivity and increase profits.') },
    { t: 'ul', items: [
      B('لم يوظّف Hassan General Store الأشخاص المناسبين.', 'Hassan General Store did not recruit the right people.'),
      B('صاحبة مطعم Sunshine لا تقدّم التشجيع لموظفيها.', 'The owner of Sunshine Restaurant does not offer encouragement to her staff.'),
      B('بيئة العمل في Lungu Metal Workshop غير آمنة. وهذا يجعل العاملين غير منتجين.', 'Lungu Metal Workshop has an unsafe working environment. This makes the employees unproductive.'),
      B('صاحبة Hair and Beauty Salon لا تخصص وقتاً للإصغاء إلى مشكلات عاملاتها.', 'The owner of Hair and Beauty Salon does not take the time to listen to the problems of her employees.'),
      B('صاحب Sukuma Cycle Shop لا يحافظ على نظافة مكان عمله ولا يراعي جيرانه. ولذلك يخسر زبائن محتملين.', 'The owner of Sukuma Cycle Shop does not keep his workplace clean and has no regard for his neighbours. Therefore, he is losing potential customers.')] }
  ] };
  A[4] = { n: 4, part: 'p2', ref: [11, 22], answerRef: null, blocks: [
    { t: 'p', x: B('ما أهم عوامل الإنتاجية في مشروعك؟ وما معوقات إنتاجيتك؟', 'Which are the most important productivity factors in your business? What are the constraints to your productivity?') },
    { t: 'field', id: 'a4.q1', rows: 4 }
  ] };
  const rows5 = [
    [B('الوقت اللازم لصنع قطعة ما طويل جداً.', 'The time it takes to make an item is too long.'), [B('تقليل الوقت اللازم لصنع تلك القطعة', 'Reduce the time to make that item')], [B('الوقت من الطلب إلى التسليم', 'Time from order to delivery')]],
    [B('يشتكي الزبون من وقت التسليم والجودة.', 'Customer complains about delivery time and quality.'), [B('تقليل الوقت اللازم لصنع قطعة وزيادة الجودة', 'Reduce the time it takes to make an item and increase the quality')], [B('الوقت من الطلب إلى التسليم', 'Time from order to delivery'), B('جودة القطعة', 'The quality of the item')]],
    [B('مكان العمل مزدحم بالعمل قيد التنفيذ والبضائع المخزّنة.', 'The workplace is overcrowded with work in progress and goods in stock.'), [B('تقليل العمل قيد التنفيذ وإدارة المخزون بصورة أفضل', 'Reduce the work in progress and manage the stock better')], [B('عدد مرات توقف العمل/انقطاعه لأكثر من ساعة', 'The number of work stoppages/interruptions lasting more than one hour'), B('كمية المخزون', 'The amount of stock')]],
    [B('بسبب سوء الجودة، تُعاد معالجة البضائع قبل التسليم.', 'Due to poor quality, goods have to be reworked before delivery.'), [B('مراقبة الجودة أثناء سير العمل', 'Control the quality when work is in progress'), B('فحص الجودة قبل التسليم', 'Check the quality before delivery')], [B('عدد البضائع المعاد تشغيلها قبل التسليم', 'The number of goods reworked before delivery')]],
    [B('يتولّد قدر كبير من الهدر بسبب رداءة جودة المواد والأخطاء في المعالجة.', 'A lot of waste is generated due to poor quality materials and errors in processing.'), [B('فحص جودة المواد عند الشراء', 'Check the quality of the material at the time of purchase'), B('تبسيط عملية المعالجة', 'Streamline processing')], [B('كمية الهدر كنسبة مئوية من المبيعات', 'The amount of waste as a percentage of the sales')]],
    [B('يتوقف العمل كثيراً بسبب المخاطر ونقص المواد.', 'Work often stops because of hazards and lack of materials.'), [B('ضمان معايير عالية للسلامة والصحة المهنيتين', 'Ensure high standards of occupational safety and health'), B('التأكد من توفر المواد', 'Make sure materials are available')], [B('وقت الانتظار لكل عامل يومياً بسبب مرض الموظفين أو إصابتهم', 'Waiting time per worker per day because of staff illness or injury'), B('وقت الانتظار لكل عامل يومياً بسبب عدم توفر المواد', 'Waiting time per worker per day because material is unavailable')]],
    [B('العاملون عاطلون عن العمل في انتظار مزيد من العمل.', 'Workers are idle while waiting for more work.'), [B('ينبغي جعل المنظمة أكثر كفاءة', 'The organization should be made more efficient')], [B('وقت الانتظار لكل عامل يومياً', 'Waiting time per worker per day')]],
    [B('العاملون كثيراً ما يتغيبون أو يتركون الشركة ويلتحقون بوظائف أخرى.', 'Workers are often absent or they leave the company and take other jobs.'), [B('وضع سياسة واضحة للموظفين ومراجعة الأجور والمزايا', 'Develop a clear employee policy and review wages and benefits')], [B('الغيابات شهرياً لكل عامل', 'Absences per month per worker'), B('معدل دوران الموظفين', 'Staff turnover rate')]],
    [B('يسلّم الموردون متأخرين أو يسلّمون كميات خاطئة.', 'Suppliers deliver late or they deliver the wrong quantities.'), [B('إدارة الموردين جيداً لضمان التسليم في الموعد وبالكميات الصحيحة', 'Manage suppliers well to make sure they deliver on time and that they deliver the correct quantities')], [B('عدد حالات تأخر التسليم', 'The number of delivery delays'), B('عدد الطلبات المعلقة المتأخرة بسبب تسليم كميات خاطئة', 'The number of pending orders delayed because the wrong quantities were delivered')]]
  ];
  A[5] = { n: 5, part: 'p2', ref: [13, 24], answerRef: [16, 27], rows5, blocks: [
    { t: 'p', x: B('فيما يلي أمثلة على بعض مشكلات (عوامل) الإنتاجية الشائعة في المشروعات الصغيرة. اقترح طرقاً يمكن بها التغلب على هذه المشكلات، وما مؤشرات الإنتاجية التي ستستخدمها لقياس التحسينات.', 'Below are examples of some common productivity problems (factors) in a small business. Suggest ways in which these problems could be overcome and what productivity indicators you would use to measure improvements.') },
    { t: 'a5' }
  ], answer: [{ t: 'a5ans' }] };
  const wk = [48, 52, 60, 58, 60, 62, 62, 62, 64, 62]; const idle = [10, 7, 5, 4, 6, 3, 2, 3, 1, 2];
  A[6] = { n: 6, part: 'p2', ref: [14, 25], answerRef: [17, 28], weeks: wk, idle, blocks: [
    { t: 'p', x: B('أعدّ صاحب Sweet Cake خطة عمل لتحسين مشروعه واختار مؤشرات الإنتاجية التالية لمتابعة التقدم في المخبز:', 'The owner of Sweet Cake has prepared an action plan to improve his business and he selected the following productivity indicators to check the progress in the bakery:') },
    { t: 'ul', items: [B('عدد أرغفة الخبز المصنوعة لكل كيس دقيق', 'The number of loaves of bread made per bag of flour'), B('مقدار الوقت الذي تكون فيه الأفران معطلة', 'The amount of time that the ovens are idle')] },
    { t: 'p', x: B('وقاس هذين المؤشرين كل أسبوع، وحقق النتائج التالية على مدى عشرة أسابيع:', 'He measured these indicators every week and achieved the following results over a ten week period:') },
    { t: 'data6' },
    { t: 'p', x: B('1. ارسم رسوماً بيانية لإظهار التغيرات في الإنتاجية.', '1. Make graphs to show the changes in productivity.') },
    { t: 'appnote', x: B('لا توفّر هذه الوحدة أداة رسم بيانات؛ ارسم الرسمين على الورق باستخدام جدول البيانات أعلاه.', 'This module does not include a graph builder; draw the graphs on paper using the data table above.') },
    { t: 'field', id: 'a6.q2', q: B('2. كيف تظن أن التحسينات تحققت ولماذا؟', '2. How do you think the improvements were achieved and why?'), rows: 3 },
    { t: 'field', id: 'a6.q3', q: B('3. انخفض وقت تعطل الأفران. ماذا قد يعني ذلك؟', '3. The idle time for the ovens has decreased. What could that mean?'), rows: 3 }
  ], answer: [
    { t: 'p', x: B('1. ارسم رسوماً بيانية:', '1. Make graphs:') },
    { t: 'appnote', x: B('جواب الدليل عن السؤال 1 رسمان بيانيان (ص. 17) لا يُنقلان في هذه الوحدة.', 'The manual’s answer to question 1 is a pair of graphs (p. 17), which are not reproduced in this module.') },
    { t: 'p', x: B('2. زاد عدد الأرغفة لكل كيس دقيق، ربما لأن فقدان الدقيق بسبب التلف أو السرقة أو الهدر قلّ. وربما يُصنع أيضاً عدد أكبر من الأرغفة بأحجام أصغر. كما أن زيادة عدد زبائن Sweet Cake ربما أسهمت أيضاً في زيادة عدد الأرغفة لكل كيس دقيق وفي انخفاض ساعات تعطل الأفران.', '2. The number of loaves per bag of flour has increased, perhaps because there is less loss of flour through spoilage, theft, or waste. Also, maybe more loaves of smaller sizes are being made. An increase in the number of customers for Sweet Cake could have also contributed to a greater number of loaves per bag of flour and also fewer hours that the ovens are idle.') },
    { t: 'p', x: B('3. يدل انخفاض وقت تعطل الأفران على إنتاج أعلى ومبيعات أكبر.', '3. A decrease in the idle time for the ovens indicates a higher production and more sales.') }
  ] };
  A[7] = { n: 7, part: 'p2', ref: [14, 25], answerRef: null, blocks: [
    { t: 'p', x: B('هل تتابع إنتاجية مشروعك باستمرار؟ اختر مؤشرات إنتاجيتك واحتفظ بسجل للتغيرات.', 'Are you continuously monitoring the productivity of your business? Select your productivity indicators and keep a record of the changes.') },
    { t: 'field', id: 'a7.q1', rows: 4 }
  ] };
  return { A, ByPart: { p1: [1, 2, 3], p2: [4, 5, 6, 7] }, LABELS: { think: B('ن', 'n') } };
})();
