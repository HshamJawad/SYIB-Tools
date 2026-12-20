/* EYB activities – Phase 6: Exercises 32–38 (Chapter 6). Learner entries only; wording written for this application; Arabic preliminary. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = window.SIYB_EYB_ACTIVITIES.A;
  const col = (h, k) => ({ h, k: k || 'area' });
  const area = (path, label, rows) => ({ w: 'area', path, label, rows: rows || 3 });
  const p = (ar, en) => ({ w: 'p', x: B(ar, en) });
  const yrs = () => [1, 2, 3, 4, 5].map((i) => col(B('الهدف السنة ' + i, 'Target year ' + i), 'line'));
  const PERSP = B('المنظور (التعلم / العمليات / أصحاب المصلحة / المالية)', 'Perspective (learning / processes / stakeholders / finance)');

  A[32] = { label: B('التمرين 32: خريطة استراتيجيتي', 'Exercise 32: My strategy map'), parts: [
    p('اكتب أهدافك مجمّعة بحسب المنظورات، ثم حدّد لكل هدف ما يؤثر فيه (السبب) وما يتأثر به (النتيجة) وكيف. هذا هو هيكل خريطتك؛ يمكنك رسمها على ورقة أيضاً.', 'List your objectives grouped by perspective, then state for each what drives it (cause) and what it affects (effect), and how. This is the skeleton of your map; you can also sketch it on paper.'),
    { w: 'grid', base: 'activities.e32.map', rows: 8, max: 20, cap: B('العلاقات السببية بين أهدافي', 'Cause-effect relations between my objectives'), cols: [col(B('الهدف', 'Objective'), 'line'), col(PERSP, 'line'), col(B('يتأثر بـ (السبب)', 'Driven by (cause)'), 'area'), col(B('يؤثر في (النتيجة)', 'Affects (effect)'), 'area'), col(B('كيف؟', 'How?'), 'area')] },
    area('activities.e32.first', B('ما اللبنات الأساسية التي يجب أن أضعها أولاً لتدور بقية العلاقات؟', 'Which building blocks must I put in place first to set the other relations in motion?'), 3)] };

  A[33] = { label: B('التمرين 33: مراجعة المقاييس والقيم المستهدفة', 'Exercise 33: Review measures and targets'), parts: [
    p('ارجع إلى قائمة أهدافك النهائية (التمرين 31). في ضوء خريطتك هل يلزم تعديل مقياس أو قيمة مستهدفة؟ وهل لديك مؤشرات استباقية ومتأخرة معاً؟', 'Go back to your final objectives (Exercise 31). In the light of your map, does any measure or target need adjusting? Do you have both lead and lag indicators?'),
    { w: 'grid', base: 'activities.e33.m', rows: 6, max: 18, cap: B('المقاييس والقيم المستهدفة بعد المراجعة', 'Measures and targets after review'), cols: [col(B('الهدف', 'Objective'), 'line'), col(B('المقياس', 'Measure'), 'area'), col(B('استباقي / متأخر', 'Lead / lag'), 'line'), ...yrs(), col(B('ما الذي عدّلته ولماذا', 'What I changed and why'), 'area')] }] };

  A[34] = { label: B('التمرين 34: ترتيب المبادرات', 'Exercise 34: Sequencing my initiatives'), parts: [
    p('راجع مبادراتك (التمارين 18 إلى 23) على ضوء الخريطة: أي مبادرة ممكّن لغيرها يجب أن تبدأ أولاً؟ اكتب ترتيب البدء وما تعتمد عليه كل مبادرة.', 'Review your initiatives (Exercises 18 to 23) against the map: which enabling initiatives must start first? Write the start order and what each initiative depends on.'),
    { w: 'grid', base: 'activities.e34.seq', rows: 6, max: 18, cap: B('تسلسل المبادرات', 'Initiative sequence'), cols: [col(B('المبادرة', 'Initiative'), 'area'), col(PERSP, 'line'), col(B('تعتمد على', 'Depends on'), 'area'), col(B('تبدأ في', 'Starts'), 'line'), col(B('تنتهي في', 'Ends'), 'line')] }] };

  A[35] = { label: B('التمرين 35: نظام المتابعة وعتبات الأداء', 'Exercise 35: Control system and performance thresholds'), parts: [
    { w: 'radio', path: 'activities.e35.system', label: B('أي نظام متابعة يناسب مشروعي الآن؟', 'Which control system fits my business now?'), opts: [['manual', B('يدوي بإشارة المرور', 'Manual traffic-light system')], ['it', B('مدعوم بالحاسوب (لوحة قيادة)', 'Computer-supported dashboard')], ['both', B('يدوي الآن ثم الترقية', 'Manual now, upgrade later')]] },
    area('activities.e35.why', B('لماذا؟ (الكلفة، التعقيد، تدريب المشغّل…)', 'Why? (cost, complexity, operator training…)'), 3),
    p('لأهم مقاييسك حدّد العتبات على مقياس كل منها: دون المطلوب (أحمر)، ومقبول (أصفر) ونقطة التحوّل، وتام (أخضر)، ثم وضعك الحالي.', 'For your key measures define the thresholds on each scale: not satisfactory (red), satisfactory (amber) with the switching point, and fully satisfactory (green), then your current status.'),
    { w: 'grid', base: 'activities.e35.thr', rows: 5, max: 15, cap: B('عتبات إشارة المرور', 'Traffic-light thresholds'), cols: [col(B('المقياس والوحدة', 'Measure and unit'), 'area'), col(B('أحمر: غير مُرضٍ', 'Red: not satisfactory'), 'line'), col(B('أصفر: مُرضٍ / نقطة التحوّل', 'Amber: satisfactory / switching point'), 'line'), col(B('أخضر: مُرضٍ تماماً', 'Green: fully satisfactory'), 'line'), col(B('الوضع الحالي', 'Status quo'), 'line')] }] };

  A[36] = { label: B('التمرين 36: بطاقات قياس الأداء', 'Exercise 36: Performance measurement cards'), parts: [
    p('أنشئ لكل مقياس رئيسي بطاقة: كيف يُحسب، ومن أين تأتي بياناته، وكم مرة يُحدَّث ويُراجع، ومن المسؤول، وخط الأساس والهدف النهائي والمحطات السنوية.', 'Create a card for each key measure: how it is calculated, where the data comes from, how often it is updated and reviewed, who is responsible, the baseline, ultimate target and annual milestones.'),
    { w: 'grid', base: 'activities.e36.card', rows: 4, max: 15, cap: B('بطاقات قياس الأداء', 'Performance measurement cards'), cols: [col(B('الهدف', 'Objective'), 'line'), col(B('المقياس وطريقة حسابه', 'Measure and how it is calculated'), 'area'), col(B('مصدر البيانات', 'Data source'), 'line'), col(B('تكرار التحديث / المراجعة', 'Update / review frequency'), 'line'), col(B('صاحب الهدف / من يتتبع ويبلّغ', 'Objective owner / who tracks and reports'), 'line'), col(B('خط الأساس', 'Baseline'), 'line'), col(B('الهدف النهائي', 'Ultimate target'), 'line'), col(B('المحطات السنوية', 'Annual milestones'), 'area')] },
    area('activities.e36.store', B('كيف سأحفظ بيانات الرصد (ملفات، لقطات من الخريطة، برنامج)؟', 'How will I store the monitoring data (files, map snapshots, software)?'), 2)] };

  A[37] = { label: B('التمرين 37: خطة التقييم وآراء أصحاب المصلحة', 'Exercise 37: Evaluation plan and stakeholder feedback'), parts: [
    p('خطّط لتقييم دوري لنتائج استراتيجيتك: متى يجري، وأي مؤشرات متأخرة ستقيّم، وكيف ستأخذ آراء كل فئة من أصحاب المصلحة.', 'Plan a periodic evaluation of your strategy outcomes: when it takes place, which lag indicators you will assess and how you will seek feedback from each stakeholder group.'),
    area('activities.e37.when', B('متى سأقيّم، وأي مؤشرات متأخرة سأعتمد؟', 'When will I evaluate and which lag indicators will I use?'), 3),
    { w: 'grid', base: 'activities.e37.fb', rows: 5, max: 10, cap: B('آراء أصحاب المصلحة', 'Stakeholder feedback'), cols: [col(B('الفئة (زبائن، مساهمون، عاملون، مجتمع، منافسون…)', 'Group (customers, shareholders, employees, community, competitors…)'), 'line'), col(B('الوسيلة', 'Method'), 'line'), col(B('أسئلة رئيسية', 'Key questions'), 'area'), col(B('الموعد', 'When'), 'line')] }] };

  A[38] = { label: B('التمرين 38: دروسي وحلقة التخطيط التالية', 'Exercise 38: My lessons and the next planning loop'), parts: [
    p('بعد كل تقييم أجب عن الأسئلة التالية. يمكنك العودة إلى هذا التمرين وتحديثه عند كل حلقة.', 'After each evaluation answer the questions below. You can return to this exercise and update it at every loop.'),
    area('activities.e38.eff', B('هل فعلنا الأشياء بالطريقة الصحيحة (الكفاءة)؟ ما الذي قصّر وأين؟', 'Did we do things right (efficiency)? What fell short and where?'), 3),
    area('activities.e38.eft', B('هل فعلنا الأشياء الصحيحة (الفاعلية)؟ هل ما زالت العلاقات السببية في خريطتي صحيحة؟', 'Did we do the right things (effectiveness)? Do the cause-effect links in my map still hold?'), 3),
    area('activities.e38.fix', B('هل التناقض (إن وجد) سببه المؤشرات والبيانات أم المبادرات؟ ماذا سأعدّل؟', 'If findings contradict, is the cause the indicators and data or the initiatives? What will I adjust?'), 3),
    area('activities.e38.next', B('استنتاجاتي لتحسين الاستراتيجية في الحلقة التالية (الرؤية، الأهداف، المبادرات).', 'My conclusions for refining the strategy in the next loop (vision, objectives, initiatives).'), 4)] };
})();
