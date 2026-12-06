/* IYB People and Productivity – content-independent structure (Phase 1).
   Section titles and topic lists follow the English manual's table of contents (ILO 2015; printed page numbers as given there).
   Activity ranges and assessment numbers are taken from the English manual (53 activities, 9 assessments).
   Descriptions, notices and labels are application guidance – NOT text from the manual.
   Arabic is a PRELIMINARY formal-Arabic rendering translated directly from the English (not an official ILO translation).
   No learning content, activities, assessments, answers, templates or calculations are included yet (Phase 2+).
   Source-inconsistency decisions (owner-approved) are recorded in docs/PEOPLE-PRODUCTIVITY-NOTES.md. */
window.SIYB_PP_DATA = (() => {
  const B = (ar, en) => ({ ar, en });
  const SECTIONS = [
    { id: 'intro', icon: '◇', no: '', phase: 2, ready: true, page: 'i',
      title: B('المقدمة', 'Introduction'),
      topics: [B('ما موضوع هذا الدليل؟', 'What is this manual about?'), B('من ينبغي أن يقرأ هذا الدليل؟', 'Who should read this manual?'),
        B('أهداف هذا الدليل', 'Objectives of this manual'), B('كيف يُستخدم هذا الدليل؟', 'How to use this manual?')] },
    { id: 'p1', no: 'I', icon: '◎', phase: 2, ready: true, page: '01', acts: [1, 3], assessment: '1',
      title: B('الربط بين العاملين والإنتاجية', 'Linking People and Productivity'),
      topics: [B('ما هي الإنتاجية؟', 'What is productivity?'), B('هل العاملون مهمون للإنتاجية؟', 'Are people important to productivity?'),
        B('العاملون والقدرة التنافسية', 'People and competitiveness'), B('الملخص', 'Summary')] },
    { id: 'p2', no: 'II', icon: '▤', phase: 2, ready: true, page: '09', acts: [4, 7], assessment: '2',
      title: B('التأثير في الإنتاجية', 'Influencing Productivity'),
      topics: [B('عوامل الإنتاجية', 'Productivity factors'), B('مؤشرات الإنتاجية', 'Productivity indicators'),
        B('متابعة الإنتاجية', 'Monitoring productivity'), B('الملخص', 'Summary')] },
    { id: 'p3', no: 'III', icon: '◈', phase: 3, ready: true, page: '19', acts: [8, 10], assessment: '3',
      title: B('العاملون والإنتاجية والتخطيط', 'People, Productivity and Planning'),
      topics: [B('وضع هيكل تنظيمي', 'Setting up an organizational structure'), B('إدارة الموارد البشرية', 'Human resources management'),
        B('الملخص', 'Summary')] },
    { id: 'p4', no: 'IV', icon: '▣', phase: 3, ready: true, page: '25', acts: [11, 17], assessment: '4',
      title: B('توظيف العاملين المنتجين', 'Recruiting Productive People'),
      topics: [B('كيف تستقطب الأشخاص المناسبين؟', 'How to recruit the right people?'), B('تحديد العمل المطلوب', 'Determine the work to be done'),
        B('كتابة الأوصاف الوظيفية', 'Writing job descriptions'), B('اختيار العاملين المناسبين', 'Selecting the right workers'),
        B('مساعدة العامل الجديد على الاندماج (التهيئة)', 'Help the new worker to settle in (induction)'),
        B('تجنّب التمييز للحصول على أفضل العاملين', 'Avoid discrimination to obtain the best employees'),
        B('احذر من حالات الاستغلال', 'Beware of exploitative situations'), B('الملخص', 'Summary')] },
    { id: 'p5', no: 'V', icon: '★', phase: 4, ready: true, page: '39', acts: [18, 27], assessment: '5',
      title: B('كيف تشجّع إنتاجية العاملين؟', 'How to Encourage Staff Productivity?'),
      topics: [B('الأجور والحوافز المالية', 'Wages and financial incentives'), B('الأمان الوظيفي والسلامة في مكان العمل', 'Job security and workplace safety'),
        B('الفرق والعمل الجماعي', 'Teams and teamwork'), B('تقييم الأداء والمكافآت', 'Performance appraisal and rewards'),
        B('التدريب والتطوير', 'Training and development'), B('الملخص', 'Summary')] },
    { id: 'p6', no: 'VI', icon: '⌂', phase: 4, ready: true, page: '51', acts: [28, 33], assessment: '6',
      title: B('مكان العمل والإنتاجية', 'Workplace and Productivity'),
      topics: [B('العلاقة بين مكان العمل والإنتاجية', 'The link between workplace and productivity'),
        B('تحسين مكان العمل لرفع الإنتاجية', 'Improving the workplace for higher productivity'), B('حسن التدبير (الترتيب والنظافة)', 'Good housekeeping'),
        B('الوقاية من الحوادث والأمراض المرتبطة بمكان العمل', 'Preventing workplace related accidents and illnesses'), B('الملخص', 'Summary')] },
    { id: 'p7', no: 'VII', icon: '❖', phase: 5, ready: true, page: '65', acts: [34, 38], assessment: '7',
      title: B('ثقافة مكان العمل والإنتاجية', 'Workplace Culture and Productivity'),
      topics: [B('قيم المشروع', 'Business values'), B('مدونة السلوك', 'Code of conduct'), B('عدم التمييز', 'Non-discrimination'),
        B('الحوار مع العاملين', 'Engaging in dialogue with your employees'), B('إدارة الخلافات', 'Managing conflict'), B('الملخص', 'Summary')] },
    { id: 'p8', no: 'VIII', icon: '◐', phase: 5, ready: true, page: '73', acts: [39, 42], assessment: '8',
      title: B('إدارة تعقيدات العاملين', 'Managing Employee Complexities'),
      topics: [B('هل لدينا مشكلة؟', 'Do we have a problem?'), B('تحديد المشكلة', 'Identifying the problem'),
        B('التعامل مع المشكلات', 'Dealing with problems'), B('الإجراءات الوقائية', 'Preventative measures'), B('الملخص', 'Summary')] },
    { id: 'p9', no: 'IX', icon: '⚭', phase: 6, ready: true, page: '83', acts: [43, 53], assessment: '9',
      title: B('العلاقات التجارية والإنتاجية', 'Business Relations and Productivity'),
      topics: [B('ماذا عن هؤلاء الناس؟', 'What about these people?'), B('علاقات العملاء', 'Customer relations'), B('العلاقات مع الموردين', 'Relations with suppliers'),
        B('أسرتك', 'Your family'), B('جيرانك ومجتمعك', 'Your neighbours and your community'), B('المنافسون', 'Competitors'),
        B('مؤسسات الدعم الأخرى', 'Other support institutions'), B('الملخص', 'Summary')] },
    { id: 'end', no: '', icon: '✔', phase: 6, ready: true, page: '97',
      title: B('ماذا تعلّمت من هذا الدليل؟', 'What Did You Learn in This Manual?'),
      topics: [B('هل تستطيع المساعدة؟ (Can You Help?)', 'Can You Help?'), B('خطة العمل (Action Plan)', 'Action Plan'), B('الإجابات', 'Answers'),
        B('مفردات أعمال مفيدة', 'Useful business words')] }
  ];
  /* Activities whose free-text answers may touch personal or sensitive matters; a privacy reminder must precede them (Phase 5). */
  const SENSITIVE_ACTIVITIES = [36, 38, 39, 40, 41, 42];
  const ACTIVITY_TOTAL = 53;
  const ASSESSMENT_TOTAL = 9;
  return { B, SECTIONS, SENSITIVE_ACTIVITIES, ACTIVITY_TOTAL, ASSESSMENT_TOTAL };
})();
