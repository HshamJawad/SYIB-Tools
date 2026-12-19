/* EYB activities – Phase 1: Exercises 1–4 (Chapter 1). Learner entries only, stored locally (store paths activities.e1… e4…).
   The exercise structure follows the manual's Chapter 1 exercises and tables (vision; draft strategic objectives; draft performance measures
   with five yearly targets; thresholds). Wording is written for this application; Arabic is a PRELIMINARY translation. */
window.SIYB_EYB_ACTIVITIES = (() => {
  const B = (ar, en) => ({ ar, en });
  const A = {};
  const area = (path, label, rows) => ({ w: 'area', path, label, rows: rows || 3 });
  const line = (path, label) => ({ w: 'line', path, label });
  const grid = (base, cols, rows, max, cap) => ({ w: 'grid', base, cols, rows, max: max || 12, cap });
  const col = (h, k) => ({ h, k: k || 'area' });

  A[1] = { label: B('التمرين 1: رؤية مشروعك', 'Exercise 1: Your business vision'), parts: [
    { w: 'p', x: B('أجب عن الأسئلة ثم اجمع إجاباتك في بيان رؤية واحد.', 'Answer the questions, then consolidate your answers in one vision statement.') },
    { w: 'h', x: B('1. الغاية الجوهرية (الرسالة)', '1. Core purpose (mission)') },
    { w: 'ul', items: [B('لماذا أنا في العمل؟', 'Why am I in business?'), B('ما هو مشروعي بالضبط؟', 'What exactly is my business about?'), B('هل أرغب في البقاء في النشاط نفسه مستقبلاً؟ وإلا فأي نشاط أفضّل؟', 'Would I like to stay in the same business in future? If not, which business would I rather be in?')] },
    area('activities.e1.purpose', B('الغاية الجوهرية لمشروعي هي…', 'The core purpose or mission of my business is to…'), 4),
    { w: 'h', x: B('2. القيم الجوهرية (حتى خمس قيم)', '2. Core values (up to five)') },
    area('activities.e1.values', B('القيم الجوهرية لمشروعي هي…', 'The core values of my business are…'), 4),
    { w: 'h', x: B('3. الهدف الطموح', '3. Ambitious goal') },
    area('activities.e1.goal', B('الهدف الطموح لمشروعي هو…', 'The ambitious goal of my business is to…'), 3),
    { w: 'h', x: B('4. بيان الرؤية', '4. Vision statement') },
    { w: 'p', x: B('ارجع إلى 1–3 واكتب بيان رؤية موجزاً (جملتان قصيرتان).', 'Refer back to 1–3 and write a brief vision statement (two short sentences).') },
    area('activities.e1.vision', B('مسودة رؤية شركتي: أن…', 'My draft company vision is to…'), 4)] };

  A[2] = { label: B('التمرين 2: مسودة الأهداف الاستراتيجية', 'Exercise 2: Draft strategic objectives'), parts: [
    { w: 'p', x: B('ارجع إلى مسودة رؤيتك وفكّر في الأهداف الممكنة لغاياتك المالية وغير المالية، ثم اكتب حتى 15 هدفاً تعبّر عن جوهر رؤيتك. استخدم عمود «النوع» لتبيّن هل هو مالي أم من الناس أم العمليات أم التعلّم، واشرح عند الحاجة في التعليق.', 'Refer to your draft vision and brainstorm the possible objectives for your financial and non-financial goals. Then shortlist up to 15 that express the essence of your vision. Use “Type” to say whether it is financial, people, processes or learning, and explain in the comment where needed.') },
    grid('activities.e2.obj', [col(B('الهدف', 'Objective'), 'area'), col(B('النوع', 'Type'), 'line'), col(B('تعليق', 'Comment'), 'area')], 12, 15, B('مسودة أهدافي الاستراتيجية', 'My draft strategic objectives')),
    { w: 'appnote', x: B('اختبر كل هدف بمعايير SMART: محدد، قابل للقياس، قابل للتحقيق، واقعي، محدد بزمن.', 'Test each objective against SMART: specific, measurable, attainable, realistic, time bound.') }] };

  A[3] = { label: B('التمرين 3: مسودة مقاييس الأداء', 'Exercise 3: Draft performance measures'), parts: [
    { w: 'p', x: B('ارجع إلى قائمة أهدافك واختر لكل هدف مقياساً واحداً إلى ثلاثة تجتاز معايير الاختيار العامة وتناسب سياق مشروعك. يمكنك إضافة مقاييس من عندك بشرط أن تجتاز المعايير. اترك المستهدفات الآن إن لم تكن جاهزاً (تُحدَّد في التمرين 4)، أو اكتب مستهدفاً أولياً لكل سنة.', 'Go back to your list of objectives and choose one to three measures per objective that pass the generic selection criteria and fit your business context. You may add measures of your own provided they pass the criteria. Leave the targets for now if you are not ready (they are set in Exercise 4), or enter a first target for each year.') },
    grid('activities.e3.meas', [col(B('الهدف', 'Objective'), 'area'), col(B('المقياس (مع طريقة الحساب)', 'Measure (with how it is calculated)'), 'area'), col(B('السنة 1', 'Year 1'), 'line'), col(B('السنة 2', 'Year 2'), 'line'), col(B('السنة 3', 'Year 3'), 'line'), col(B('السنة 4', 'Year 4'), 'line'), col(B('السنة 5', 'Year 5'), 'line')], 12, 30, B('مسودة مقاييس الأداء والمستهدفات السنوية', 'Draft performance measures and yearly targets')),
    { w: 'appnote', x: B('مثال لصياغة المقياس: «رضا الزبائن % = عدد الزبائن الراضين × 100 ÷ إجمالي عدد الزبائن في السنة».', 'Example of how to word a measure: “Customer satisfaction rate % = number of satisfied customers × 100 ÷ total number of customers per year”.') }] };

  A[4] = { label: B('التمرين 4: عتبات الأداء (المستهدفات)', 'Exercise 4: Performance thresholds (targets)'), parts: [
    { w: 'p', x: B('لكل مقياس مهم اكتب أداءك السابق، ثم أرقام ثلاثة سيناريوهات، ثم المعيار المرجعي (القطاع أو المنافس أو أفضل نتيجة لك)، ثم المستهدف الذي اخترته (بين «استمرار المعتاد» و«أفضل حالة»).', 'For each important measure write your past result, then the figures of three scenarios, then the benchmark (industry, competitor or your own best), and finally the target you choose (between “business as usual” and the “better case”).') },
    grid('activities.e4.thr', [col(B('المقياس', 'Measure'), 'area'), col(B('أدائي السابق', 'My past result'), 'line'), col(B('أسوأ حالة', 'Worse case'), 'line'), col(B('استمرار المعتاد', 'Business as usual'), 'line'), col(B('أفضل حالة', 'Better case'), 'line'), col(B('المعيار المرجعي', 'Benchmark'), 'line'), col(B('مستهدفي', 'My target'), 'line')], 8, 20, B('عتبات الأداء', 'Performance thresholds')),
    { w: 'area', path: 'activities.e4.gap', label: B('ما فجوة الأداء بيني وبين المعيار المرجعي؟ وهل يمكن سدّها في إطار زمني معقول؟ وإلا فماذا ستعدّل (الافتراضات، المدة، الأهداف)؟', 'What is the performance gap between you and the benchmark? Can it be closed in a reasonable time? If not, what will you adjust (assumptions, timeline, objectives)?'), rows: 4 }] };

  return { B, A };
})();
