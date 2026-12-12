/* SYB (Start Your Business) – content-independent structure.
   Structure follows the English manual (ILO 2015): Introduction + Parts I–XIII; printed page numbers as given in its contents.
   The official Arabic edition (ILO Regional Office for Arab States, 2020) is organised differently (11 sections); the module keeps the English
   part numbering in both languages and uses the Arabic edition's text where the content corresponds (see docs/SYB-MODULE-PLAN.md).
   Descriptions, notices and labels are application guidance – NOT text from the manual. */
window.SIYB_SYB_DATA = (() => {
  const B = (ar, en) => ({ ar, en });
  const S = (id, no, n, icon, phase, page, title, topics, acts) => ({ id, no, n, icon, phase, page, ready: phase <= 7, title, topics, acts });
  const SECTIONS = [
    S('intro', '', 0, '◇', 1, 'i', B('المقدمة', 'Introduction'),
      [B('ما موضوع هذا الدليل؟', 'What is this manual about?'), B('لمن هذا الدليل؟', 'Who should read this manual?'), B('أهداف هذا الدليل', 'Objectives of this manual'), B('كيف يُستخدم هذا الدليل؟', 'How to use this manual?')]),
    S('p1', 'I', 1, '◎', 1, '01', B('قيّم جاهزيتك لبدء مشروعك', 'Assess Your Readiness to Start a Business'),
      [B('قيّم قدراتك الريادية', 'Assess your entrepreneurial abilities'), B('كيف تقوّي قدراتك الريادية؟', 'How to strengthen your entrepreneurial abilities?'), B('الخلاصة', 'Summary')], [1, 2]),
    S('p2', 'II', 2, '▤', 1, '09', B('خطة المشروع', 'The Business Plan'),
      [B('ما أهمية خطة المشروع؟', 'Why is the Business Plan important?'), B('محتوى خطة المشروع', 'Content of the Business Plan'), B('أين تجد المعلومات المطلوبة؟', 'Where to find information for your Business Plan?'), B('الخلاصة', 'Summary')]),
    S('p3', 'III', 3, '◈', 1, '13', B('عزّز فكرة مشروعك', 'Reinforce Your Business Idea'),
      [B('وصف فكرة المشروع', 'Describing the business idea'), B('الخلاصة', 'Summary')], [3, 4]),
    S('p4', 'IV', 4, '◉', 2, '17', B('خطة التسويق', 'The Marketing Plan'),
      [B('إجراء دراسة السوق', 'Conduct market research'), B('إعداد خطة التسويق', 'Make a Marketing Plan'), B('تقدير المبيعات', 'Sales estimation'), B('الخلاصة', 'Summary')], [5, 17]),
    S('p5', 'V', 5, '★', 3, '41', B('الموظفون', 'Staff'),
      [B('ما الموظفون الذين تحتاجهم؟', 'What staff do you need?'), B('تكاليف الموظفين', 'Staff costs'), B('الخلاصة', 'Summary')], [18, 18]),
    S('p6', 'VI', 6, '⌂', 3, '45', B('التنظيم والإدارة', 'Organization and Management'),
      [B('الشكل القانوني للمشروع', 'Form of business'), B('المسؤوليات القانونية والتأمين', 'Legal responsibilities and insurance'), B('الخلاصة', 'Summary')], [19, 21]),
    S('p7', 'VII', 7, '▣', 3, '55', B('الشراء لمشروعك', 'Buying for Your Business'),
      [B('المعدات', 'Equipment'), B('المواد الخام', 'Raw materials'), B('السلع الجاهزة', 'Finished goods'), B('الخلاصة', 'Summary')], [22, 22]),
    S('p8', 'VIII', 8, '❖', 3, '59', B('خضرنة مشروعك', 'Greening Your Business'),
      [B('مشروعك والموارد الطبيعية', 'Your business and natural resources'), B('زيادة الكفاءة والأرباح: خفّض، أعد الاستخدام، أعد التدوير', 'Increase efficiency and profits: reduce, reuse, recycle'), B('تصنيف النفايات', 'Classifying the waste'), B('الخلاصة', 'Summary')], [23, 23]),
    S('p9', 'IX', 9, '▦', 4, '63', B('احتساب تكلفة سلعك وخدماتك', 'Costing Your Goods and Services'),
      [B('ما التكاليف؟', 'What are costs?'), B('احتساب التكلفة للمصنّع أو مقدّم الخدمة', 'Costing for a manufacturer or service operator'), B('احتساب التكلفة لتاجر التجزئة أو الجملة', 'Costing for a retailer or wholesaler'), B('الخلاصة', 'Summary')], [24, 25]),
    S('p10', 'X', 10, '▨', 5, '81', B('التخطيط المالي', 'Financial Planning'),
      [B('ما التخطيط المالي؟', 'What is financial planning?'), B('إعداد خطة الأرباح', 'Make a Profit Plan'), B('إعداد خطة التدفق النقدي', 'Make a Cash Flow Plan'), B('الخلاصة', 'Summary')], [26, 27]),
    S('p11', 'XI', 11, '◐', 5, '91', B('رأس المال اللازم للبدء', 'Required Start-up Capital'),
      [B('ما الاستثمارات الرأسمالية التي تحتاجها؟', 'What capital investments do you need?'), B('ما رأس المال العامل الذي تحتاجه؟', 'What working capital do you need?'), B('الخلاصة', 'Summary')], [28, 30]),
    S('p12', 'XII', 12, '◑', 5, '97', B('أنواع رأس المال ومصادره', 'Types and Sources of Start-up Capital'),
      [B('حقوق الملكية', 'Owner’s equity'), B('القروض', 'Loans'), B('الخلاصة', 'Summary')], [31, 32]),
    S('p13', 'XIII', 13, '➜', 6, '101', B('بدء المشروع', 'Starting the Business'),
      [B('هل أنت جاهز لبدء مشروعك؟', 'Are you ready to start your business?'), B('أبدأ أم لا؟', 'Start or not?'), B('هل تحتاج إلى معلومات أخرى؟', 'Do you need more information to complete your Business Plan?'), B('عرض خطة المشروع والدفاع عنها', 'Presenting and defending your Business Plan'), B('الخطة التنفيذية لبدء مشروعك', 'Action Plan for starting your business')], [33, 34]),
    S('bp', '', 14, '▤', 6, 'BP', B('كتيّب خطة المشروع', 'Business Plan booklet'),
      [B('الملخص التنفيذي', 'Executive summary'), B('1. وصف فكرة المشروع', '1. Business idea'), B('فهرس أقسام الكتيّب ومكان تعبئتها', 'Booklet sections and where they are filled in')], [35, 35]),
    S('bpf', '', 15, '⎙', 7, 'BP', B('خطة المشروع المجمّعة (طباعة / PDF)', 'Compiled Business Plan (print / PDF)'),
      [B('كل أقسام الكتيّب بالترتيب', 'All booklet sections in order'), B('طباعة أو حفظ بصيغة PDF', 'Print or save as PDF')], null)
  ];
  return { B, SECTIONS };
})();
