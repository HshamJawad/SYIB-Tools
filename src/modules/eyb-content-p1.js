/* EYB content – Phase 1: About the EYB programme and Chapter 1 (Why am I in business?).
   Condensed summary written for this application from "Expand Your Business: A training manual" (ILO 2012); short descriptive excerpts only,
   source indicated in Help. The Arabic text is a PRELIMINARY translation (no Arabic edition was supplied) and is not reviewed by the ILO.
   Case-study data (Mega Juice Industries, "MJI") are brief excerpts from the manual's running example. Block types are rendered by eyb.js. */
window.SIYB_EYB_CONTENT = window.SIYB_EYB_CONTENT || {};
(() => {
  const B = (ar, en) => ({ ar, en });
  const C = window.SIYB_EYB_CONTENT;

  C.intro = { blocks: [
    { t: 'h2', title: B('لمن هذا البرنامج وما هدفه؟', 'Who is the programme for and what is its aim?') },
    { t: 'p', x: B('«وسّع عملك» (EYB) برنامج تدريب على إدارة الأعمال لأصحاب المشاريع الطامحين إلى النمو، ممن يملكون أو يديرون مشروعاً قائماً منذ سنة على الأقل ويعمل فيه من 5 إلى 100 عامل، ويبحثون عن إرشاد استراتيجي وتخطيط لتوسيعه.', 'Expand Your Business (EYB) is a business management training package for growth-oriented entrepreneurs who own or manage a business that has existed for at least one year, employs between 5 and 100 people and seeks strategic advice on how to expand.') },
    { t: 'p', x: B('هدف التدريب أن تنهي الدورة وقد أعددت استراتيجية نمو قابلة للتنفيذ، وأصبحت مهيّأ لقيادة تنفيذها. والبرنامج مناسب للتصنيع والتجارة والخدمات على حد سواء.', 'The aim is that by the end you have developed a feasible growth strategy and are prepared to steer its implementation. It suits manufacturing, trade and service businesses alike.') },
    { t: 'h2', title: B('الأسئلة الأربعة للبرنامج', 'The four questions of the programme') },
    { t: 'ul', items: [
      B('الفصل 1 — لماذا أنا في العمل؟', 'Chapter 1 — Why am I in business?'),
      B('الفصل 2 — ما إمكانات نمو مشروعي؟', 'Chapter 2 — What is the growth potential of my business?'),
      B('الفصل 3 إلى 5 — كيف أنمّي مشروعي؟ (استراتيجيات النمو، والمبادرات الوظيفية، واختيار الاستراتيجية)', 'Chapters 3 to 5 — How can I grow my business? (growth strategies, functional initiatives, selecting a strategy)'),
      B('الفصل 6 — كيف أجعل استراتيجية النمو قابلة للتنفيذ؟', 'Chapter 6 — How can I make my growth strategy actionable?')] },
    { t: 'note', x: B('يقوم البرنامج على فكرة «النمو المستدام»: لا ينجح المشروع على المدى الطويل إلا إذا لبّى احتياجات أصحاب المصلحة (العاملين والزبائن والمجتمع والمستثمرين) وحافظ على البيئة، إلى جانب تحقيق الأرباح.', 'The programme rests on “sustainable enterprise growth”: in the long run a business succeeds only if it serves its stakeholders (staff, customers, community, investors) and respects the environment, as well as making a profit.') },
    { t: 'h2', title: B('كيف تستخدم هذه الوحدة؟', 'How to use this module') },
    { t: 'ul', items: [
      B('اتبع الفصول بالترتيب: كل فصل يبني على نتائج الفصل الذي قبله.', 'Follow the chapters in order: each one builds on the results of the one before.'),
      B('أنجز التمارين على مشروعك أنت؛ تُحفظ إجاباتك على هذا الجهاز فقط.', 'Do the exercises on your own business; your entries are saved on this device only.'),
      B('تظهر «دراسة الحالة» عن شركة افتراضية هي «ميغا جوس للصناعات» (MJI) كمثال يوضّح كل خطوة.', 'A case study of a fictional company, “Mega Juice Industries” (MJI), illustrates each step.'),
      B('احتفظ بنسخة احتياطية من لوحة «بياناتي» في الصفحة الرئيسية للوحدة.', 'Keep a backup from the “My data” panel on the module overview.')] },
    { t: 'h2', title: B('مسار تقديم الخدمة', 'The delivery road map') },
    { t: 'flow', name: B('خطوات دورة الخدمة في EYB', 'Steps of the EYB service cycle'),
      ar: ['إحاطة تعريفية بالخدمة لاتخاذ قرار الشراء عن علم', 'تحليل الاحتياجات التدريبية لتجميعك مع مشاركين مشابهين وتكييف التدريب', 'الدورة التدريبية', 'جلسات إرشاد فردية', 'ربطك (عند الطلب) بمقدّمي خدمات تطوير الأعمال وبالمستثمرين المحتملين', 'متابعة وتقييم الرضا والأثر لتحسين الخدمة'],
      en: ['Product briefing so you can make an informed buying decision', 'Training Needs Analysis, to group you with similar participants and tailor the training', 'The training course', 'Individual counselling sessions', 'On request, links to other business development service providers and potential investors', 'Monitoring and evaluation of satisfaction and impact to refine the service'] }
  ] };

  C.c1 = { blocks: [
    { t: 'p', x: B('يساعدك هذا الفصل على تحديد سبب وجودك في العمل: رؤية مشروعك وغايته الجوهرية وأهدافك العريضة، ثم صياغة أهداف قابلة للقياس واختيار مقاييس أداء ومستهدفات لها.', 'This chapter helps you define why you are in business: your vision, the core purpose and broad goals of the business, then measurable objectives with performance measures and targets.') },
    { t: 'appnote', x: B('تسلسل الفصل: الرؤية (التمرين 1) ← الأهداف (التمرين 2) ← مقاييس الأداء (التمرين 3) ← المستهدفات (التمرين 4). تُستخدم نتائجها في الفصول التالية.', 'Order of the chapter: vision (Exercise 1) → objectives (Exercise 2) → performance measures (Exercise 3) → targets (Exercise 4). The results are used in later chapters.') },

    { t: 'h2', title: B('1.1 راجع رؤية مشروعك', '1.1 Review your business vision') },
    { t: 'p', x: B('رؤية المشروع صورة لمستقبل مرغوب: لماذا يوجد مشروعك، وماذا يقدّم، ولمن، وإلى أين يريد أن يصل، وأي قيم تقوده. وتدخل فيها أحلامك الشخصية وظروف أسرتك ومجتمعك.', 'A business vision is a picture of a desirable future: why your business exists, what it offers, to whom, where it wants to go and which values drive it. Your personal dreams and your family and community circumstances belong in it.') },
    { t: 'ul', head: B('فوائد وجود رؤية:', 'A vision helps you to:'), items: [
      B('تحديد جوهر مشروعك والحفاظ على كفاءاته الجوهرية', 'define the core of the business and protect its core competencies'),
      B('إلهام العاملين وأصحاب المصلحة بغاية تستحق الجهد', 'inspire staff and stakeholders with a worthwhile purpose'),
      B('إعطاء جهد النمو اتجاهاً واضحاً', 'give your growth effort a direction'),
      B('تحديد مجالات تطوّرك الشخصي اللازمة لتحقيق الرؤية', 'identify the personal development areas your vision requires')] },
    { t: 'note', x: B('عندما ينمو المشروع يزداد الضغط على قدراتك الإدارية والتشغيلية والتسويقية والمالية. وقد تواجه رائدات الأعمال تحديات إضافية (التعليم، الشبكات، المسؤوليات الأسرية، الوصول إلى المعلومات)؛ انتبه إليها حتى لا تحدّ من طموح رؤيتك.', 'Growth puts extra pressure on your management, operations, marketing and financial skills. Women entrepreneurs may face added challenges (education, networks, family duties, access to information); be aware of them so they do not limit your vision.') },
    { t: 'h3', title: B('أركان الرؤية الأربعة', 'The building blocks of a vision') },
    { t: 'flow', name: B('خطوات مراجعة رؤية مشروعك', 'Steps to review your vision'),
      ar: ['حدّد الغاية الجوهرية لوجود مشروعك (الرسالة)', 'حدّد القيم الجوهرية', 'حدّد هدفاً طموحاً', 'اجمع ذلك في بيان رؤية واحد'],
      en: ['Define the core purpose of your business (the mission)', 'Define the core values', 'Define an ambitious goal', 'Consolidate them into one vision statement'] },
    { t: 'h3', title: B('1) الغاية الجوهرية (الرسالة)', '1) Core purpose (mission)') },
    { t: 'p', x: B('الرسالة هي سبب وجود مشروعك؛ أقصر أمداً وأكثر تحديداً من الرؤية. أجب عن ثلاثة أسئلة: لماذا أنا في العمل؟ ما هو مشروعي؟ من هم زبائني؟', 'The mission is the reason your business exists; it is shorter-term and more concrete than the vision. Answer three questions: Why am I in business? What is my business? Who are my customers?') },
    { t: 'ul', items: [
      B('لماذا أنا في العمل؟ لكسب المال، أم لتحقيق هدف شخصي، أم لتحسين معيشة أسرتك والمجتمع، أم لمزيج منها؟ للمشاريع أهداف مالية (عائد أفضل من أفضل بديل استثماري، أو تغطية التكاليف على الأقل في المشاريع غير الربحية) وأهداف غير مالية تتصل بالمجتمع والبيئة وأصحاب المصلحة.', 'Why am I in business? To make money, to reach a personal goal, to improve the livelihood of your family and society, or a mix? Businesses have financial goals (a return better than the best alternative investment, or at least covering costs for not-for-profits) and non-financial goals linked to society, the environment and stakeholders.'),
      B('ما هو مشروعي؟ ما السلع والخدمات والقطاع؟ وهل هي ما تريد تقديمه مستقبلاً، أم تلمح فرصاً في قطاعات أو منتجات أخرى؟ إن كنت تنوي دخول قطاعات جديدة فاذكر ذلك في الرسالة.', 'What is my business? Which goods, services and industry? Are they what you want to offer in future, or do you see opportunities in other industries or products? If you intend to enter new ones, say so in the mission.'),
      B('من هم زبائني؟ حالياً ومستقبلاً، وأي حاجات لهم تلبّي؟ فكّر في الفروق بين الجنسين: كثيراً ما تتخذ النساء قرارات الشراء في الأسرة، وقد يكون المشتري غير المستخدم النهائي (مثل الأهل والألعاب).', 'Who are my customers? Today and in future, and which of their needs do you meet? Think about gender differences: women often make household purchase decisions, and the buyer may not be the end user (parents and toys).')] },
    { t: 'p', x: B('وازن بين الأبعاد الثلاثة للتنافسية المنظومية: العائد المالي للمساهمين، والإنصاف الاجتماعي، والاستدامة البيئية. تختلف الأولويات من مشروع إلى آخر، لكن لا ينبغي إهمال أي بعد منها، فمن يتجاهل المنظومات المرتبطة بمشروعه (العمالة والبيئة والمجتمع) يعرّض بقاءه على المدى الطويل للخطر.', 'Balance the three dimensions of systemic competitiveness: shareholder value, social equity and environmental sustainability. Emphasis differs from business to business, but none should be ignored; a business that ignores the systems it depends on (labour, environment, community) puts its long-term survival at risk.') },
    { t: 'h3', title: B('2) القيم الجوهرية', '2) Core values') },
    { t: 'p', x: B('القيم مبادئ ثابتة توجّه «طريقة عملك»، مثل: رضا الزبون، الجودة، الالتزام بالمواعيد، الموثوقية، الأمانة، العدالة، الابتكار، رضا العاملين، الالتزام بالمعايير البيئية. اختر القيم التي يقدّرها زبائنك، وأبقِ القائمة قصيرة؛ فقائمة شاملة تفقد معناها، وقيمة واحدة مثل «لا عيوب في المنتج» قد تترك أقوى انطباع.', 'Core values are lasting principles that guide “the way you do business”, such as customer satisfaction, quality, punctuality, reliability, honesty, fairness, innovation, staff satisfaction and environmental compliance. Choose the values your customers care about and keep the list short; an all-inclusive list loses meaning, and a single value such as “zero defects” can leave the strongest impression.') },
    { t: 'h3', title: B('3) الهدف الطموح', '3) Ambitious goal') },
    { t: 'p', x: B('هدف واضح وملهم يرسم الأفق، مثل أن تصبح الرائد في السوق الوطني أو أن تحقق نمواً سنوياً مضاعفاً. هو ليس مؤشر أداء محدداً، ولا ينبغي أن يكون بعيداً عن الواقع حتى لا يفقد معناه؛ انطلق من وضع مشروعك اليوم.', 'A clear, compelling aspiration that marks the horizon, such as becoming the market leader or achieving double-digit annual sales growth. It is not a concrete benchmark, and it should not be so unrealistic that it loses meaning; start from where your business is today.') },
    { t: 'h3', title: B('4) بيان الرؤية', '4) The vision statement') },
    { t: 'ul', head: B('نصائح لصياغة بيان الرؤية:', 'Tips for composing the statement:'), items: [
      B('موجز: لا يزيد على جملتين قصيرتين', 'Brief: no more than two short sentences'),
      B('مترابط: يربط الغاية والمنتجات والقيم بالزبائن', 'Concise: link purpose, products and values to your customers'),
      B('متسلسل: ابدأ بالغاية ثم الهدف الطموح ثم المنتجات والزبائن والقيم', 'Clear flow: purpose first, then the ambitious goal, products, customers and values'),
      B('سهل الفهم: تجنّب المصطلحات التقنية والاختصارات', 'Easy to understand: avoid technical language and abbreviations'),
      B('خاص بك: لا تكتب عبارة تشمل كل شيء', 'Specific: avoid an all-inclusive statement')] },
    { t: 'ex', name: B('دراسة حالة: ميغا جوس للصناعات (MJI)', 'Case study: Mega Juice Industries (MJI)'),
      story: B('صاغت MJI رؤيتها هكذا: «أن نصبح شركة منافسة دولياً تلبّي طلب المستهلكين في أفريقيا على عصير الفاكهة ومنتجات الفاكهة المصنّعة عالية الجودة، مع ضمان عوائد جذابة للمساهمين. ونقرّ بمسؤوليتنا الاجتماعية تجاه رفاه عامليها ومجتمعنا وبيئتنا.» (ترجمة أولية)', 'MJI worded its vision as: “To become an internationally competitive company that meets the demand of consumers in Africa for high quality fruit juice and other processed fruit products while ensuring attractive returns for our shareholders. We acknowledge our social responsibility to the welfare of our employees, our society and our environment …”'),
      rows: [[B('الغاية', 'Purpose'), [B('تلبية طلب المستهلكين على عصير فاكهة عالي الجودة', 'Meet consumer demand for high quality fruit juice')]], [B('الهدف الطموح', 'Ambitious goal'), [B('شركة منافسة دولياً', 'An internationally competitive company')]], [B('القيم', 'Values'), [B('الجودة، العوائد الجذابة، المسؤولية الاجتماعية والبيئية', 'Quality, attractive returns, social and environmental responsibility')]]] },
    { t: 'act', n: 1 },

    { t: 'h2', title: B('1.2 حسّن أهداف مشروعك', '1.2 Refine your business objectives') },
    { t: 'p', x: B('الهدف التجاري يصف ما يجب أن تحققه بالضبط لتتحقق رؤيتك. تستمد الأهداف من الرؤية وتحدد أولويات مشروعك، وتشكّل معاً «أعمدة» إطار استراتيجيتك. لكل مشروع أهداف تُسيّر عمله اليومي وإن لم تُكتب، والمطلوب هنا كتابتها ومراجعتها في ضوء طموح النمو.', 'A business objective describes exactly what you need to achieve to fulfil your vision. Objectives draw on the vision, set your priorities and together form the pillars of your strategy framework. Every business already has objectives guiding daily work even if unwritten; here you write and review them in light of your growth ambition.') },
    { t: 'flow', name: B('خطوتا تحسين الأهداف', 'Two steps to refine objectives'),
      ar: ['راجع نطاق الأهداف التي تستخدمها المشاريع الأخرى', 'ضع أهدافاً تناسب رؤية مشروعك'],
      en: ['Screen the range of objectives other businesses use', 'Set objectives that fit your own vision'] },
    { t: 'h3', title: B('أهداف مالية وغير مالية', 'Financial and non-financial objectives') },
    { t: 'tbl', cap: B('مجموعات الأهداف (بوصلة الأهداف) مع أمثلة', 'Groups of objectives (the objective navigator) with examples'),
      head: [B('المجموعة', 'Group'), B('تتصل بـ', 'Relates to'), B('أمثلة', 'Examples')], rows: [
      [B('مالية', 'Financial'), B('أولويات مهمة للأداء المالي', 'Priorities critical for financial performance'), B('عوائد جذابة، أرباح مرتفعة، هياكل تكلفة منخفضة، حصة سوقية متنامية', 'Attractive returns, high profits, low cost structures, growing market share')],
      [B('الناس (أصحاب المصلحة)', 'People (stakeholders)'), B('الزبائن والعاملون والمستثمرون والمجتمع والأسرة', 'Customers, employees, investors, community and family'), B('علاقات وثيقة مع الزبائن، سمعة جيدة في المجتمع، ثقة الأسرة، عاملون متحمسون', 'Close customer relations, good community reputation, family trust, motivated staff')],
      [B('العمليات', 'Processes'), B('كيف تحوّل المدخلات إلى مخرجات', 'How inputs are turned into outputs'), B('جودة شاملة، إنتاج أنظف، التسليم في الوقت المحدد، منتجات آمنة بيئياً', 'Total quality, clean production, just-in-time delivery, environmentally safe products')],
      [B('التعلّم', 'Learning'), B('قدرة المشروع على التكيّف وتحسين الاتصال والعمليات باستمرار', 'The business’s capacity to adapt and keep improving communication and processes'), B('عاملون مؤهلون ومخوَّلون، إدارة منهجية للمعرفة، معدل ابتكار مرتفع', 'Qualified and empowered staff, systematic knowledge management, high innovation rate')]] },
    { t: 'p', x: B('الأهداف المالية والأهداف غير المالية مترابطة بعلاقات سببية دائرية: الأداء المالي الجيد شرط لإعادة الاستثمار في تدريب العاملين، والعاملون المؤهلون ركيزة للأداء المالي. ولا تنسَ أهداف الأسرة والرفاه؛ فالأسرة طرف معني في مشروعك، فاكتب كيف سيسهم مشروعك في رفاهها وصِغ لذلك مؤشرات قابلة للقياس.', 'Financial and non-financial objectives are linked by circular cause-and-effect: good financial results make it possible to reinvest in staff training, and qualified staff are key to good financial results. Do not forget family and welfare objectives; your family is an interested party, so state how the business will contribute to its wellbeing and define measurable indicators.') },
    { t: 'h3', title: B('اجعل أهدافك SMART', 'Make your objectives SMART') },
    { t: 'tbl', head: [B('الحرف', 'Letter'), B('المعنى', 'Meaning')], rows: [
      [B('محدد (Specific)', 'Specific'), B('بلغة واضحة يفهمها الجمهور المستهدف', 'Worded clearly so the target audience understands it')],
      [B('قابل للقياس (Measurable)', 'Measurable'), B('يمكن ربطه بمؤشر أو أكثر لقياس التقدم', 'One or more indicators can quantify or qualify progress')],
      [B('قابل للتحقيق (Attainable)', 'Attainable'), B('ممكن التنفيذ في سياق مشروعك وقطاعك', 'Feasible in your business and industry context')],
      [B('واقعي (Realistic)', 'Realistic'), B('لا يتجاوز ما يمكن تحقيقه فعلاً', 'Not beyond what can really be achieved')],
      [B('محدد بزمن (Time bound)', 'Time bound'), B('يتضمن الموعد النهائي لتحقيقه', 'States the deadline for reaching it')]] },
    { t: 'p', x: B('مثال: «تحقيق عائد على حقوق الملكية بنسبة 20% فأكثر ونمو أرباح حقيقي بمتوسط 5% سنوياً أو أفضل».', 'Example: “to achieve return on equity at 20% or above and real earnings growth averaging 5% or better annually”.') },
    { t: 'etbl', name: B('دراسة حالة MJI: الأهداف المختارة', 'MJI case study: the objectives chosen'), d: {
      ar: { head: ['الهدف', 'النوع'], rows: [['عائد جذاب', 'مالي'], ['أرباح مرتفعة', 'مالي'], ['هياكل تكلفة منخفضة', 'مالي'], ['رضا مرتفع للزبائن', 'غير مالي – الناس'], ['علاقات وثيقة مع زبائن الأعمال', 'غير مالي – الناس'], ['سمعة جيدة في المجتمع', 'غير مالي – الناس'], ['كفاءة تشغيلية عالية', 'غير مالي – العمليات'], ['التركيز على جودة المنتج', 'غير مالي – العمليات'], ['علاقات وثيقة مع الموردين', 'غير مالي – العمليات'], ['إنتاج أنظف', 'غير مالي – العمليات'], ['عاملون مؤهلون', 'غير مالي – التعلّم'], ['عاملون متحمسون', 'غير مالي – التعلّم'], ['قدرة ابتكار عالية', 'غير مالي – التعلّم']] },
      en: { head: ['Objective', 'Type'], rows: [['Attractive return', 'Financial'], ['High profits', 'Financial'], ['Low cost structures', 'Financial'], ['High customer satisfaction', 'Non-financial – people'], ['Close relationships with business customers', 'Non-financial – people'], ['Good community reputation', 'Non-financial – people'], ['High operational efficiency', 'Non-financial – processes'], ['Emphasis on quality products', 'Non-financial – processes'], ['Close relationships with suppliers', 'Non-financial – processes'], ['Clean production', 'Non-financial – processes'], ['Qualified workers', 'Non-financial – learning'], ['Motivated workers', 'Non-financial – learning'], ['High innovation capacity', 'Non-financial – learning']] } } },
    { t: 'act', n: 2 },

    { t: 'h2', title: B('1.3 اضبط مقاييس الأداء', '1.3 Align your performance measures') },
    { t: 'p', x: B('مقياس الأداء (مؤشر الأداء الرئيسي، KPI) يكمّم أو يصف هدفاً من أهدافك. مثلاً إن كان هدفك «التركيز على الجودة» فمقياس مثل «معدل عيوب المنتج» يخبرك بمدى تقدمك. ولكل مقياس عتبة أداء (مستهدف) تُقيَّم على أساسها النتائج. «ما يُقاس يُنجَز»: الناس يؤدون وفق ما يُقاسون به.', 'A performance measure (key performance indicator, KPI) quantifies or describes progress towards an objective. If “emphasis on quality” is an objective, a measure such as “product defect rate” shows how you are doing. Each measure needs a performance threshold (target) against which results are judged. “What gets measured gets done”: people perform on what they are measured against.') },
    { t: 'flow', name: B('ثلاث خطوات لضبط المقاييس', 'Three steps to align your measures'),
      ar: ['راجع المقاييس الشائعة التي تستخدمها المشاريع', 'اختر المقاييس التي تناسب أهدافك', 'ضع عتبة أداء (مستهدفاً) لكل مقياس'],
      en: ['Screen the measures businesses commonly use', 'Select measures that fit your objectives', 'Set a performance threshold for each measure'] },
    { t: 'h3', title: B('1) أنواع المقاييس', '1) Types of measures') },
    { t: 'tbl', cap: B('أنواع المقاييس: ما لها وما عليها', 'Types of measures: strengths and weaknesses'),
      head: [B('النوع', 'Type'), B('الميزة', 'Strength'), B('العيب', 'Weakness')], rows: [
      [B('وصفي (بالكلمات)', 'Verbal (qualitative)'), B('يلتقط ما يصعب تكميمه مثل الثقافة والرضا', 'Captures what is hard to quantify, such as culture and satisfaction'), B('يفسّره الناس تفسيرات مختلفة', 'People interpret words differently')],
      [B('رقم مطلق', 'Absolute number'), B('سهل الفهم (مثل صافي الربح)', 'Easy to understand (e.g. net profit)'), B('لا يضع الأداء في سياقه', 'Does not put performance in context')],
      [B('نسبة', 'Ratio'), B('تحلّل الأداء في سياقه', 'Analyses performance in context'), B('بعض النسب المالية تحتاج شرحاً', 'Some financial ratios need explaining')],
      [B('مؤشر مركّب', 'Index'), B('يلخص عدة جوانب في رقم واحد', 'Sums up several aspects in one figure'), B('معادلته صعبة الفهم ومعناه غير مباشر', 'The formula is hard to grasp and the meaning indirect')],
      [B('مقياس متأخر (Lag)', 'Lag measure'), B('بياناته متاحة لأنها عن الماضي', 'Data is available because it is about the past'), B('لا يتنبأ بالمستقبل', 'Does not predict the future')],
      [B('مقياس قائد (Lead)', 'Lead measure'), B('يبيّن ما تفعله اليوم لتكون «جاهزاً للمستقبل»', 'Shows what you do today to be “fit for the future”'), B('العلاقة بين النشاط والنتيجة قد تكون ضعيفة', 'The link between activity and outcome can be weak')],
      [B('مالي / غير مالي / هجين', 'Financial / non-financial / hybrid'), B('المالي يركز على النتيجة النهائية، وغير المالي يوضح العوامل المولّدة لها، والهجين يربط بينهما', 'Financial focuses on the bottom line, non-financial shows the drivers of value, hybrid links the two'), B('المالي غالباً متأخر، وغير المالي قد يقل دقة', 'Financial is mostly lagging; non-financial can be less precise')]] },
    { t: 'p', x: B('أمثلة على المقاييس حسب أربعة منظورات: المالي (العائد على حقوق الملكية، هامش صافي الربح، الحصة السوقية)، والناس (رضا الزبائن، الزبائن المفقودون، دوران العاملين، الغياب)، والعمليات (إنتاجية العامل، معدل العيوب، التسليم في الوقت، الهدر)، والتعلّم (أيام التدريب، الإنفاق على البحث والتطوير، عدد الاقتراحات لكل عامل).', 'Examples by four perspectives: finance (return on equity, net profit margin, market share), people (customer satisfaction, customers lost, staff turnover, absenteeism), processes (labour productivity, defect rate, on-time delivery, wastage) and learning (training days, R&D expense, suggestions per employee).') },
    { t: 'h3', title: B('2) اختر المقاييس المناسبة', '2) Select the right measures') },
    { t: 'ul', head: B('معايير المقياس الجيد:', 'Criteria for a strong measure:'), items: [
      B('استراتيجي: يخبرك بالنتائج لا بالمخرجات فقط', 'Strategic: tells you about outcomes, not only outputs'),
      B('مركّز: يمس صميم ما يهم مشروعك', 'Focused: gets to the core of what matters to your business'),
      B('قابل للنسب: يعود التغيّر فيه إلى مبادراتك لا إلى شيء آخر', 'Attributable: changes can be traced to your initiatives'),
      B('محايد: لا يحمل رسائل مشحونة', 'Neutral: does not send value-laden messages'),
      B('شفاف: يعني ما يبدو أنه يعنيه', 'Transparent: means what it appears to mean'),
      B('عملي واقتصادي: جهد جمع بياناته متناسب مع قيمته', 'Feasible and economic: data effort is proportionate to its value'),
      B('قابل للتكرار: يمكن تكرار جمع البيانات بالمعنى نفسه', 'Repeatable: data can be collected again with the same meaning'),
      B('موثوق: يعطي نتائج متسقة', 'Reliable: gives consistent results'),
      B('صادق (valid): يعكس ما حدث فعلاً', 'Valid: reflects what actually happened')] },
    { t: 'ul', head: B('نصائح لاختيار قائمة مقاييسك:', 'Tips for shortlisting:'), items: [
      B('اجعل العدد محدوداً: مقياس واحد على الأقل وثلاثة على الأكثر لكل هدف', 'Limit the number: at least one and at most three measures per objective'),
      B('انتبه للسرية: بعض المقاييس حساسة إن شاركتها مع الآخرين', 'Consider confidentiality: some measures are sensitive if shared'),
      B('اجمع مقاييس قائدة ومتأخرة («المرآة الخلفية» و«الأضواء الأمامية»)', 'Combine lead and lag measures (the “rear mirror” and the “front lights”)'),
      B('راعِ العلاقات السببية بين المقاييس', 'Consider cause-and-effect relations between measures'),
      B('اجمع كمياً ونوعياً، على أن يكون الأغلب كمياً', 'Combine quantitative and qualitative, mostly quantitative'),
      B('فضّل النسب على الأرقام المطلقة غالباً', 'Prefer ratios to absolute numbers in most cases'),
      B('استخدم بيانات مالية وغير مالية، وانتبه للمقاييس الهجينة', 'Draw on financial and non-financial data, with attention to hybrid measures')] },
    { t: 'etbl', name: B('دراسة حالة MJI: أمثلة من المقاييس والمستهدفات (2012 ← 2016)', 'MJI case study: sample measures and targets (2012 → 2016)'), d: {
      ar: { head: ['الهدف', 'المقياس', '2012', '2013', '2014', '2015', '2016'], rows: [['عائد جذاب', 'العائد السنوي على الأصول %', '15', '15', '20', '25', '25'], ['أرباح مرتفعة', 'هامش صافي الربح %', '4', '4', '5', '6', '7'], ['رضا الزبائن', 'نسبة رضا الزبائن %', '85', '90', '90', '90', '90'], ['التركيز على الجودة', 'نسبة رفض الزبائن للشحنات %', '5', '5', '5', '3', '2'], ['إنتاج أنظف', 'معدل إعادة تدوير زيت الآلات %', '0', '25', '50', '75', '100']] },
      en: { head: ['Objective', 'Measure', '2012', '2013', '2014', '2015', '2016'], rows: [['Attractive returns', 'Annual return on assets %', '15', '15', '20', '25', '25'], ['High profits', 'Net profit margin %', '4', '4', '5', '6', '7'], ['High customer satisfaction', 'Customer satisfaction rate %', '85', '90', '90', '90', '90'], ['Emphasis on quality', 'Product rejection rate %', '5', '5', '5', '3', '2'], ['Cleaner production', 'Recycling rate, machine oil %', '0', '25', '50', '75', '100']] } } },
    { t: 'act', n: 3 },
    { t: 'h3', title: B('3) ضع عتبة أداء لكل مقياس', '3) Set a performance threshold for each measure') },
    { t: 'p', x: B('العتبة هي المستهدف الذي يُقاس به تحقق الهدف. وهناك طريقتان شائعتان لتحديدها:', 'The threshold is the target against which achievement of an objective is judged. Two approaches are common:') },
    { t: 'ul', items: [
      B('التنبؤ (Forecasting): تحليل أدائك السابق لاستقراء المستقبل. نتائجه واقعية لأنها قائمة على بيانات، لكنه يفترض أن «العمل يسير كالمعتاد». ولتعويض ذلك ضع سيناريو «أفضل حالة» (تنجح استراتيجية النمو) و«أسوأ حالة» (تفشل) ليتكوّن «ممر مستهدفات» تختار منه.', 'Forecasting: analyse past performance to project the future. Results are realistic because they rest on data, but it assumes “business as usual”. To compensate, build a “better-case” (growth strategy succeeds) and a “worse-case” (it fails) scenario to form a target corridor.'),
      B('المقارنة المرجعية (Benchmarking): مقارنة أدائك بجهة أفضل (خارجية: منافس أو رائد القطاع، أو داخلية: أفضل وحدة أو أفضل نتيجة سابقة). تتيح طموحاً أكبر، لكنها قد تكون بعيدة المنال.', 'Benchmarking: compare your performance with a better one (external: a competitor or industry leader; internal: your best unit or best-ever result). It allows more stretch but may prove unrealistic.')] },
    { t: 'flow', name: B('خطوات عملية لتحديد المستهدفات', 'Practical steps to set targets'),
      ar: ['حلّل أداءك السابق واتجاهاته', 'استقرئ الأداء المستقبلي وفق ثلاثة سيناريوهات: أفضل حالة، واستمرار المعتاد، وأسوأ حالة', 'قارن أداءك بمعيار القطاع المحلي (أو منافسيك، أو أفضل نتيجة سابقة لك) لتعرف «فجوة الأداء»', 'حدّد مستهدفات واقعية وطموحة تقع بين «استمرار المعتاد» و«أفضل حالة»'],
      en: ['Analyse your past performance and its trends', 'Project future performance in three scenarios: better case, business as usual and worse case', 'Compare with the local industry benchmark (or competitors, or your best-ever result) to see the “performance gap”', 'Set targets that are realistic yet ambitious, between “business as usual” and the “better case”'] },
    { t: 'note', x: B('إن كان سد الفجوة يتطلب جهداً يفوق قدرتك، راجع افتراضات «أفضل حالة» أو مدّد الإطار الزمني أو أعد النظر في الأهداف الاستراتيجية.', 'If closing the gap would overstretch the business, review the assumptions of the better case, extend the timeline, or revisit your strategic objectives.') },
    { t: 'act', n: 4 },
    { t: 'sum', items: [
      B('الرؤية = الغاية الجوهرية + القيم الجوهرية + هدف طموح، في جملتين قصيرتين', 'Vision = core purpose + core values + an ambitious goal, in two short sentences'),
      B('الأهداف تترجم الرؤية إلى أولويات: مالية، وغير مالية (الناس والعمليات والتعلّم)، وتُصاغ بمعايير SMART', 'Objectives turn the vision into priorities: financial and non-financial (people, processes, learning), written to SMART criteria'),
      B('لكل هدف مقياس أداء واحد إلى ثلاثة، تجمع بين القائد والمتأخر والكمّي والنوعي', 'Each objective gets one to three performance measures, mixing lead and lag, quantitative and qualitative'),
      B('لكل مقياس مستهدف واقعي وطموح من التنبؤ والمقارنة المرجعية', 'Each measure gets a realistic yet ambitious target from forecasting and benchmarking')] }
  ] };
})();
