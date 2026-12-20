/* EYB (Expand Your Business) – content-independent structure.
   Structure follows the English manual "Expand Your Business: A training manual" (ILO 2012): About the EYB programme + Chapters 1–6.
   Descriptions, notices and labels are application guidance – NOT text from the manual. The module summarises the manual in condensed form
   (see Help for the source and copyright position and docs/EYB-MODULE-PLAN.md). */
window.SIYB_EYB_DATA = (() => {
  const B = (ar, en) => ({ ar, en });
  const READY_PHASE = 6;
  const S = (id, no, n, icon, phase, title, topics, acts) => ({ id, no, n, icon, phase, ready: phase <= READY_PHASE, title, topics, acts });
  const SECTIONS = [
    S('intro', '', 0, '◇', 1, B('عن برنامج EYB', 'About the EYB programme'),
      [B('لمن هذا البرنامج وما هدفه؟', 'Who is the programme for and what is its aim?'), B('الأسئلة الأربعة للبرنامج', 'The four questions of the programme'), B('كيف تستخدم هذه الوحدة؟', 'How to use this module'), B('مسار تقديم الخدمة', 'The delivery road map')]),
    S('c1', '1', 1, '◎', 1, B('لماذا أنا في العمل؟', 'Why am I in business?'),
      [B('1.1 راجع رؤية مشروعك', '1.1 Review your business vision'), B('1.2 حسّن أهداف مشروعك', '1.2 Refine your business objectives'), B('1.3 اضبط مقاييس الأداء', '1.3 Align your performance measures')], [1, 4]),
    S('c2', '2', 2, '▤', 2, B('ما إمكانات نمو مشروعي؟', 'What is the growth potential of my business?'),
      [B('2.1 عوامل النجاح الرئيسية في قطاعك', '2.1 Key success factors of your industry'), B('2.2 الكفاءات الجوهرية لمشروعك', '2.2 Core competencies of your business'), B('2.3 الميزة التنافسية لمشروعك', '2.3 Competitive advantage of your business')], [5, 15]),
    S('c3', '3', 3, '◈', 3, B('كيف أنمّي مشروعي؟', 'How can I grow my business?'),
      [B('3.1 طيف استراتيجيات النمو', '3.1 The spectrum of growth strategies')], [16, 17]),
    S('c4', '4', 4, '◉', 4, B('المبادرات الوظيفية الداعمة للنمو', 'Functional initiatives that support growth'),
      [B('4.1 التسويق', '4.1 Marketing'), B('4.2 العمليات الاستراتيجية', '4.2 Strategic operations'), B('4.3 إدارة الموارد البشرية', '4.3 Human resources management')], [18, 22]),
    S('c5', '5', 5, '★', 5, B('اختيار استراتيجية النمو المناسبة', 'Selecting the right growth strategy'),
      [B('5.1 لماذا نختار الاستراتيجية المناسبة؟', '5.1 Why select the right growth strategy?'), B('5.2 كيف نختارها؟', '5.2 How to select it')], [23, 31]),
    S('c6', '6', 6, '➜', 6, B('كيف أجعل استراتيجية النمو قابلة للتنفيذ؟', 'How can I make my growth strategy actionable?'),
      [B('6.1 ارسم خريطة الاستراتيجية', '6.1 Draw a strategy map'), B('6.2 أنشئ نظام متابعة الاستراتيجية', '6.2 Set up a strategy control system')], [32, 38]),
    S('sum', '', 7, '⎙', 7, B('ملخص استراتيجية النمو (طباعة / PDF)', 'Growth strategy summary (print / PDF)'),
      [B('رؤيتك وأهدافك ومقاييسك ومستهدفاتك في صفحة واحدة', 'Your vision, objectives, measures and targets in one place'), B('طباعة أو حفظ بصيغة PDF', 'Print or save as PDF')], null)
  ];
  return { B, SECTIONS };
})();
