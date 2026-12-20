/* EYB activities – Phase 4: Exercises 18–22 (Chapter 4). Learner entries only. The initiative template follows the manual's
   "growth strategy options" template (initiatives, related objective / indicator, activities, by when, by whom, budget). Wording written for this
   application; Arabic is a PRELIMINARY translation. Budget totals are display-only (never stored). */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = window.SIYB_EYB_ACTIVITIES.A;
  const col = (h, k, sum) => ({ h, k: k || 'area', sum: !!sum });
  const area = (path, label, rows) => ({ w: 'area', path, label, rows: rows || 3 });
  const tmpl = (base, cap) => ({ w: 'grid', base, rows: 6, max: 15, cap, cols: [col(B('استراتيجية النمو المرشَّحة', 'Candidate growth strategy'), 'line'), col(B('المبادرة', 'Initiative'), 'area'), col(B('الهدف / المؤشر المرتبط', 'Related objective / indicator'), 'area'), col(B('الأنشطة', 'Activities'), 'area'), col(B('الموعد', 'By when'), 'line'), col(B('المسؤول', 'By whom'), 'line'), col(B('الميزانية التقديرية', 'Budget estimate'), 'num', true)] });

  A[18] = { label: B('التمرين 18: المبادرات التسويقية', 'Exercise 18: Marketing initiatives'), parts: [
    { w: 'p', x: B('ارجع إلى قائمتك المختصرة (التمرين 17) وحدّد لكل استراتيجية مرشَّحة المبادرات التسويقية وأنشطتها (بناء علامة، تسويق للتصدير، منتج جديد، استحواذ…)، والهدف أو المؤشر الذي تخدمه، والمسؤول والموعد والميزانية التقريبية. يمكنك إضافة صفوف.', 'Go back to your shortlist (Exercise 17) and, for each candidate strategy, outline the marketing initiatives and activities (branding, export marketing, new product, acquisition…), the objective or indicator they serve, who is in charge, by when, and a rough budget. You can add rows.') },
    tmpl('activities.e18.mkt', B('المبادرات التسويقية والأنشطة', 'Marketing initiatives and activities'))] };
  A[19] = { label: B('التمرين 19: المبادرات التشغيلية', 'Exercise 19: Operations initiatives'), parts: [
    { w: 'p', x: B('الأمر نفسه للعمليات: الجودة، واستغلال الطاقة القائمة، وإضافة طاقة جديدة، مع ربطها بالهدف والمؤشر.', 'The same for operations: quality, fuller use of existing capacity and new capacity, linked to the objective and indicator.') },
    tmpl('activities.e19.ops', B('المبادرات التشغيلية والأنشطة', 'Operations initiatives and activities')),
    area('activities.e19.cap', B('هل تكفي طاقتي الإنتاجية الحالية لأهداف النمو؟ وأين الاختناقات الرئيسية؟', 'Is my current capacity enough for my growth targets? Where are the main bottlenecks?'), 3)] };
  A[20] = { label: B('التمرين 20: مبادرات الموارد البشرية', 'Exercise 20: Human resources initiatives'), parts: [
    { w: 'p', x: B('اكتب مبادرات الموارد البشرية لكل استراتيجية مرشَّحة: الهيكل التنظيمي، وتطوير الكوادر، والتفويض، وعلاقات العمل (الصحة والسلامة، المساواة).', 'Outline the human resources initiatives for each candidate strategy: organisational structure, staff development, delegation and work relationships (health and safety, gender).') },
    tmpl('activities.e20.hrm', B('مبادرات الموارد البشرية والأنشطة', 'HRM initiatives and activities')),
    area('activities.e20.struct', B('الهيكل الأنسب لنمو مشروعي (وظيفي أم قسمي أم هجين) ولماذا؟', 'The structure that best fits my growth (functional, divisional or hybrid) and why?'), 3)] };
  A[21] = { label: B('التمرين 21: فجوة المهارات', 'Exercise 21: Skills gap'), parts: [
    { w: 'p', x: B('لكل وظيفة ستحتاجها استراتيجية النمو قارن المهارات المطلوبة بما لدى العاملين، وحدّد كيف تسدّ الفجوة.', 'For each position your growth strategy will need, compare the required skills with what your staff have and decide how to close the gap.') },
    { w: 'grid', base: 'activities.e21.gap', rows: 5, max: 12, cap: B('جدول مطابقة المهارات', 'Skills matching table'), cols: [col(B('الوظيفة', 'Position'), 'line'), col(B('المهارات المطلوبة', 'Required skills'), 'area'), col(B('المهارات الحالية', 'Existing skills'), 'area'), col(B('الفجوة', 'Gap'), 'area'), col(B('الإجراء (تدريب / توظيف / تعهيد)', 'Action (train / recruit / subcontract)'), 'area')] }] };
  A[22] = { label: B('التمرين 22: مهامي وما سأفوّضه', 'Exercise 22: My tasks and what I will delegate'), parts: [
    { w: 'p', x: B('اكتب المهام التي تؤديها شخصياً الآن، وصنّف كلاً منها (ريادية / إدارة وظيفية / إدارة استراتيجية / قيادية)، ثم قرّر ما ستفوّضه ولمن ومتى.', 'List the tasks you perform personally now and classify each (entrepreneurial / functional management / strategic management / leadership), then decide what you will delegate, to whom and by when.') },
    { w: 'grid', base: 'activities.e22.tasks', rows: 8, max: 20, cap: B('جدول مهامي والتفويض', 'My tasks and delegation'), cols: [col(B('المهمة', 'Task'), 'area'), col(B('نوعها', 'Type'), 'line'), col(B('أفوّضها؟ (نعم / لا)', 'Delegate? (yes / no)'), 'line'), col(B('إلى من', 'To whom'), 'line'), col(B('الموعد', 'By when'), 'line')] },
    area('activities.e22.keep', B('ما الذي سأتفرغ له بعد التفويض (ريادة، استراتيجية، قيادة)؟', 'What will I focus on after delegating (entrepreneurship, strategy, leadership)?'), 3)] };
})();
