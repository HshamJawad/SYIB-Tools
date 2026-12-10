/* SYB activities – Phase 3: Activities 18–23 (Parts V–VIII).
   Numbers follow the English manual. Entries are the learner's own and stay on this device.
   Store paths: plan.org.* (booklet 4.1–4.2), plan.legal.* (booklet 5.1–5.2), activities.a20 / a22 / a23.
   The plan.org.* and plan.legal.* data ARE the booklet sections 4.1, 4.2, 5.1 and 5.2 and are shared with the booklet module in a later phase.
   English labels follow the English Business Plan booklet (ILO 2015); Arabic labels follow the Arabic manual (Arabic edition 2020), whose section references are used in the Arabic text. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = (window.SIYB_SYB_ACTIVITIES = window.SIYB_SYB_ACTIVITIES || { A: {} }).A;
  const area = (path, label, rows) => ({ w: 'area', path, label, rows });
  const line = (path, label) => ({ w: 'line', path, label });
  const grid = (base, cols, rows, max, cap) => ({ w: 'grid', base, cols, rows, max: max || 12, cap });
  const col = (h, k, sum) => ({ h, k: k || 'area', sum: !!sum });

  A[18] = { label: B('النشاط 18: موظفو المشروع وتكاليفهم', 'Activity 18: Staff requirements and costs'), ref: ['44', '44'], parts: [
    { w: 'p', x: B('أكمل القسم (5) «موظفو المشروع وتكاليفهم» من كتيّب خطة المشروع: صف المهام التي تحتاج فيها إلى تعيين موظفين والمؤهلات المطلوبة من كل موظف وعدد الموظفين الذين تحتاجهم وكم ستدفع لكل موظف شهرياً. (الإنجليزية: القسمان 4.1 «الهيكل التنظيمي» و4.2 «متطلبات الموظفين وتكاليفهم».)', 'Turn to section 4.1: “Organization structure” and section 4.2: “Staff requirements and costs” in the Business Plan booklet. Fill in the form describing the tasks for which you need to hire staff, the qualifications required of each employee, how many employees you need to hire and how much you will pay each employee per month.') },
    grid('plan.org.structure', [col(B('المهام والمسؤوليات', 'Tasks and responsibilities')), col(B('المنصب', 'Position'), 'line'), col(B('الموظفون', 'Staff'), 'line')], 7, 12, B('4.1 الهيكل التنظيمي', '4.1 Organization structure')),
    grid('plan.org.staff', [col(B('المهمة / الوظيفة', 'Task')), col(B('المؤهلات والخبرات المطلوبة', 'Required skills and experience')), col(B('من سيقوم بالوظيفة', 'Performed by'), 'line'), col(B('الراتب الشهري', 'Monthly pay'), 'num', true), col(B('المساهمة في الضمان الاجتماعي / صندوق التقاعد والتأمين الصحي', 'Contributions to pension fund and health insurance'), 'num', true)], 4, 12, B('4.2 متطلبات الموظفين وتكاليفهم', '4.2 Staff requirements and costs')),
    line('plan.org.count', B('إجمالي عدد الموظفين الدائمين', 'Total number of permanent staff')),
    { w: 'appnote', x: B('المجاميع آلية وللعرض فقط ولا تُحفظ. إجمالي تكلفة الموظفين شهرياً = مجموع الرواتب + المساهمات، وسيُستخدم في خطة التكاليف لاحقاً. الإصدار العربي يضيف في أمثلته عمود «إجمالي تكاليف الوظيفة».', 'Totals are automatic, display-only and never stored. Total staff cost per month = total pay + contributions, and will feed the cost plan later. The Arabic edition adds a “total job cost” column in its examples.') }] };

  A[19] = { label: B('النشاط 19: الشكل القانوني للمشروع', 'Activity 19: Legal form of business'), ref: ['50', '50'], parts: [
    { w: 'p', x: B('فكّر في المزايا والمساوئ المقترنة بكل شكل من الأشكال القانونية للمشاريع. وعندما تحسم قرارك، أكمل القسم 1-6 «الشكل القانوني» في كتيّب خطة المشروع.', 'Think about the advantages and disadvantages of each form of business. When you have made your decision, fill in section 5.1: “Legal form of business” in the Business Plan booklet.') },
    { w: 'radio', path: 'plan.legal.form', label: B('الشكل القانوني للمشروع', 'The business will operate as a'), opts: [
      ['sole', B('مشروع فردي', 'Sole Proprietorship')], ['partner', B('شركة تضامن', 'Partnership')], ['coop', B('تعاونية', 'Cooperative')],
      ['simple', B('شركة بسيطة', 'Simple company'), 'ar'], ['ltd', B('شركة مساهمة محدودة المسؤولية', 'Limited Company')], ['ltdone', B('شركة شخص واحد محدودة المسؤولية', 'One-person limited company'), 'ar'], ['other', B('أخرى', 'Other'), 'en']] },
    line('plan.legal.otherForm', B('شكل آخر (إن وُجد)', 'Other (if any)')),
    area('plan.legal.reason', B('أسباب اختيار هذا الشكل القانوني', 'The reason for choosing this form of business is'), 3),
    grid('plan.legal.owners', [col(B('الاسم', 'Name'), 'line'), col(B('المنصب في المشروع', 'Position in the business'), 'line'), col(B('وصف المهارات', 'Description of skills')), col(B('الخبرة ذات الصلة', 'Relevant experience'))], 2, 6, B('أصحاب المشروع', 'The owners will be'))] };

  A[20] = { label: B('النشاط 20: قائمة المسؤوليات القانونية', 'Activity 20: Legal responsibilities checklist'), ref: ['53', '53'], parts: [
    { w: 'p', x: B('راجع القائمة الآتية وفكّر في المسؤوليات القانونية التي تنطبق على مشروعك وما هو نوع التأمين الذي ستحتاجه. أضف أي بنود تجدها ضرورية.', 'Go through the list below and think about what legal responsibilities apply to your business and what insurance you will need. Add things to the list if necessary.') },
    { w: 'check', base: 'activities.a20.legal', rows: 2, max: 8, cap: B('المسؤوليات القانونية', 'Legal responsibilities'), groups: [
      { h: B('الضرائب', 'TAXES'), items: [B('ضريبة المبيعات أو الضريبة على القيمة المضافة', 'Sales tax or value added tax'), B('ضريبة الدخل الخاصة بالموظفين', 'Employee’s income tax'), B('الضريبة على أرباح المشروع', 'Tax on business profit')] },
      { h: B('التأمين', 'INSURANCE'), items: [B('الممتلكات', 'Property'), B('الأضرار', 'Damage')] },
      { h: B('التراخيص والموافقات', 'LICENCES AND PERMITS'), items: [B('الرخصة التجارية', 'Business licence')] },
      { h: B('الإدارة البيئية', 'ENVIRONMENTAL MANAGEMENT'), items: [B('الرخصة البيئية', 'Environmental licence')] },
      { h: B('الموظفون', 'EMPLOYEES'), items: [B('الحد الأدنى للأجور', 'Minimum wage'), B('الحد الأعلى لساعات العمل اليومية', 'Allowable number of hours an employee can work per day'), B('الأعياد والعطل الرسمية', 'Holidays'), B('الإجازة المرضية', 'Sick leave'), B('السلامة والصحة المهنيتان', 'Occupational safety and health')] }] }] };

  A[21] = { label: B('النشاط 21: المسؤوليات القانونية والتأمين', 'Activity 21: Legal responsibilities and insurance'), ref: ['54', '54'], parts: [
    { w: 'p', x: B('راجع جميع المسؤوليات القانونية وحدّد التأمينات المطلوبة، وأكمل القسم 2-6 «المسؤوليات القانونية والتأمينات المطلوبة» في كتيّب خطة المشروع.', 'Review all of these legal responsibilities and insurance, fill in section 5.2: “Legal responsibilities and insurance” in the Business Plan booklet.') },
    area('plan.legal.resp.taxes', B('الضرائب التي تنطبق على المشروع', 'The following taxes apply to the business'), 3),
    area('plan.legal.resp.regs', B('الأنظمة التي تنطبق على الموظفين', 'The following regulations apply to the employees'), 3),
    grid('plan.legal.resp.licences', [col(B('التراخيص والموافقات المطلوبة', 'Licences and permits'), 'line'), col(B('التكلفة', 'Cost'), 'num', true)], 2, 8, B('التراخيص والموافقات المطلوبة وتكلفتها', 'The business will need the following licences and permits')),
    grid('plan.legal.resp.insurance', [col(B('التأمينات المطلوبة', 'Insurance'), 'line'), col(B('التكلفة', 'Cost'), 'num', true)], 2, 8, B('التأمينات المطلوبة', 'The business will have the following insurance')),
    grid('plan.legal.resp.other', [col(B('مسؤوليات المشروع الأخرى', 'Other legal responsibilities'), 'line'), col(B('التكلفة', 'Cost'), 'num', true)], 2, 8, B('مسؤوليات المشروع الأخرى', 'Other legal responsibilities of the business'))] };

  A[22] = { label: B('النشاط 22: ما تحتاج إلى شرائه', 'Activity 22: What you need to buy'), ref: ['58', '58'], parts: [
    { w: 'p', x: B('فكّر في مشروعك واكتب قائمة بكل ما تحتاج إلى شرائه لبدء مشروعك. (ترجمة أولية: لا يوجد مقابل لهذا النشاط في الإصدار العربي.)', 'Think about your business and list down all things that you need to buy to start your business.') },
    grid('activities.a22.buy', [col(B('الأشياء التي تحتاج إلى شرائها', 'Things need to buy'), 'line'), col(B('المتطلبات', 'Requirements')), col(B('الموردون', 'Suppliers')), col(B('التكاليف', 'Costs'), 'num', true)], 5, 15, B('قائمة المشتريات', 'Things to buy'))] };

  A[23] = { label: B('النشاط 23: النفايات واستراتيجية Rs3', 'Activity 23: Waste and the three “Rs” strategy'), ref: ['61', '61'], parts: [
    { w: 'p', x: B('الآن، فكّر في مشروعك والنفايات التي ينتجها. ما الذي يمكن تقليله وما الذي يمكن إعادة استخدامه أو تدويره أو بيعه كمواد أولية؟ ولأي غرض يمكن إعادة استخدام هذه المواد أو تدويرها؟ أدرج مختلف أنواع النفايات وقدّر كميتها واقترح استراتيجية للتقليل وإعادة الاستخدام وإعادة التدوير (استراتيجية المراحل الثلاث). ثم أكمل القسم (2) «خضرنة المشروع» ضمن كتيّب خطة المشروع العربي.', 'Now think about your business and the waste that is created. What can be reduced and what can be reused, recycled or sold as a raw material? For what purpose can items be reused or recycled? List the waste, estimate the quantity and suggest a strategy to Reduce, Reuse and Recycle (The three “Rs” strategy):') },
    grid('activities.a23.waste', [col(B('النفايات', 'Wastes'), 'line'), col(B('الكمية', 'Quantity'), 'line'), col(B('استراتيجية المراحل الثلاث (التقليل، إعادة الاستخدام، إعادة التدوير)', 'Three “Rs” strategy'))], 5, 12, B('النفايات واستراتيجية Rs3', 'Wastes and the three “Rs” strategy'))] };
})();
