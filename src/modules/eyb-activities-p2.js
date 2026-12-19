/* EYB activities – Phase 2: Exercises 5–15 (Chapter 2). Learner entries only. Structure follows the manual's Chapter 2 exercises and templates
   (customer segmentation matrix, customer-centred KSF, competitor chart, industry-competition KSF, STEEP, stakeholder analysis, financial ratios,
   strengths and weaknesses checklist, core competencies, KSF match, attractiveness / competitiveness matrix, consolidated vision and goals).
   Wording written for this application; Arabic is a PRELIMINARY translation. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = window.SIYB_EYB_ACTIVITIES.A;
  const area = (path, label, rows) => ({ w: 'area', path, label, rows: rows || 3 });
  const grid = (base, cols, rows, max, cap) => ({ w: 'grid', base, cols, rows, max, cap });
  const col = (h, k) => ({ h, k: k || 'area' });

  A[5] = { label: B('التمرين 5: منتجاتي', 'Exercise 5: My products'), parts: [
    { w: 'p', x: B('كم منتجاً أو مجموعة منتجات مختلفة يقدّمها مشروعك حالياً؟ اذكرها؛ ستُجري التحليل لكل منها.', 'How many distinct products or product groups does your business offer now? List them; you will run the analysis for each.') },
    area('activities.e5.products', B('يقدّم مشروعي حالياً المنتجات أو المجموعات التالية…', 'My business currently offers the following distinct products or product groups…'), 4)] };

  A[6] = { label: B('التمرين 6: تقسيم الزبائن', 'Exercise 6: Customer segmentation'), parts: [
    { w: 'p', x: B('حدّد متغيرات التقسيم المناسبة لزبائنك الحاليين والمحتملين، وسجّل شرائحهم. وصِف كل شريحة: من هم، وكم مرة يشترون، وكم يستطيعون أو يرغبون أن يدفعوا، وما اعتباراتهم الرئيسية. أنجز جدولاً لكل منتج.', 'Identify the variables that fit your existing and potential customers and record their segments. Describe each: who they are, how often they buy, how much they can or will pay and their key buying considerations. Complete one table per product.') },
    area('activities.e6.product', B('المنتج / المجموعة التي أحلّلها', 'Product / group I am analyzing'), 1),
    area('activities.e6.variables', B('متغيرات التقسيم التي اخترتها وسبب اختيارها', 'The segmentation variables I chose and why'), 2),
    grid('activities.e6.seg', [col(B('الشريحة', 'Segment'), 'line'), col(B('حالي / محتمل', 'Existing / prospective'), 'line'), col(B('معدل الشراء', 'Usage rate'), 'line'), col(B('الفائدة الرئيسية (جودة / سعر)', 'Main benefit (quality / price)'), 'line'), col(B('حساسية السعر', 'Price sensitivity'), 'line'), col(B('وصف الشريحة', 'Description'), 'area')], 5, 10, B('مصفوفة تقسيم الزبائن', 'Customer segmentation matrix')),
    area('activities.e6.core', B('ما الحاجة الفعلية (لا المعلنة فقط) لكل شريحة؟ وهل تتغير مع الموسم؟ وهل تختلف بين النساء والرجال؟', 'What is each segment\u2019s actual need (not only the stated one)? Does it change with season? Does it differ between women and men?'), 4)] };

  A[7] = { label: B('التمرين 7: عوامل النجاح المرتبطة بالزبون', 'Exercise 7: Customer-centred key success factors'), parts: [
    { w: 'p', x: B('لكل شريحة صِف ماذا ولماذا وكم مرة يشترون (أو لماذا لا يشترون)، ثم حدّد حتى خمسة عوامل نجاح تتطلبها هذه الشريحة.', 'For each segment describe what, how often and why they buy (or why they do not), then state up to five success factors the segment requires.') },
    grid('activities.e7.ksf', [col(B('الشريحة', 'Segment'), 'line'), col(B('ماذا؟ كم مرة؟ لماذا؟ (أو لماذا لا يشترون؟)', 'What, how often, why? (or why not?)'), 'area'), col(B('عوامل النجاح (حتى خمسة)', 'Key success factors (up to five)'), 'area')], 5, 10, B('عوامل النجاح المرتبطة بالزبون', 'Customer-centred KSF'))] };

  A[8] = { label: B('التمرين 8: تحليل المنافسة', 'Exercise 8: Competition analysis'), parts: [
    { w: 'h', x: B('القوى الخمس في قطاعي', 'The five forces in my industry') },
    area('activities.e8.entrants', B('تهديد الداخلين الجدد (حسب العوامل المذكورة)', 'Threat of new entrants (use the factors listed)'), 3),
    area('activities.e8.suppliers', B('قوة الموردين التفاوضية', 'Bargaining power of suppliers'), 3),
    area('activities.e8.buyers', B('قوة المشترين التفاوضية', 'Bargaining power of buyers'), 3),
    area('activities.e8.substitutes', B('تهديد المنتجات البديلة', 'Threat of substitutes'), 3),
    area('activities.e8.rivalry', B('مستوى التنافس بين المنافسين', 'Level of competitor rivalry'), 3),
    { w: 'h', x: B('مخطط تحليل أهم منافس', 'Competitor analysis chart for my main competitor') },
    area('activities.e8.cap', B('قدراته التنظيمية', 'Organizational capabilities'), 2),
    area('activities.e8.targets', B('مستهدفات أدائه', 'Performance targets'), 2),
    area('activities.e8.strategy', B('استراتيجيته الحالية', 'Current strategy'), 2),
    area('activities.e8.perception', B('نظرته إلى نفسه وإلى السوق', '(Self-)perceptions'), 2),
    area('activities.e8.reaction', B('ملف رد الفعل: حركاته المحتملة وكيف سيرد على توسّعي', 'Reaction profile: likely moves and how it would react to my expansion'), 3),
    { w: 'h', x: B('عوامل النجاح المرتبطة بالمنافسة (كرّر لكل شريحة رئيسية)', 'Competition-related KSF (repeat for each main segment)') },
    area('activities.e8.k_entrants', B('عامل النجاح لمواجهة تهديد الداخلين الجدد', 'KSF to beat the threat of new entrants'), 2),
    area('activities.e8.k_suppliers', B('عامل النجاح للحد من قوة الموردين', 'KSF to check the bargaining power of suppliers'), 2),
    area('activities.e8.k_buyers', B('عامل النجاح للحد من قوة المشترين', 'KSF to check the bargaining power of buyers'), 2),
    area('activities.e8.k_substitutes', B('عامل النجاح لمواجهة تهديد البدائل', 'KSF to beat the threat of substitutes'), 2),
    area('activities.e8.k_rivalry', B('عامل النجاح لتعزيز موقعي في التنافس', 'KSF to expand my ground in the rivalry'), 2)] };

  A[9] = { label: B('التمرين 9: تحليل STEEP وأصحاب المصلحة', 'Exercise 9: STEEP and stakeholder analysis'), parts: [
    { w: 'p', x: B('اكتب لكل قوة الفرص والتهديدات وما ستفعله حيالها.', 'For each force write the opportunities and threats and what you will do about them.') },
    area('activities.e9.s', B('القوى الاجتماعية والثقافية', 'Socio-cultural forces'), 3), area('activities.e9.t', B('القوى التقنية', 'Technological forces'), 3), area('activities.e9.e1', B('القوى البيئية', 'Ecological forces'), 3), area('activities.e9.e2', B('القوى الاقتصادية', 'Economic forces'), 3), area('activities.e9.p', B('القوى السياسية والقانونية', 'Political / legal forces'), 3),
    grid('activities.e9.sh', [col(B('صاحب المصلحة', 'Stakeholder'), 'line'), col(B('أهميته لمشروعي (عالية / متوسطة / منخفضة، وصداقة أم عداء)', 'Relevance to me (high / medium / low; friendly or hostile)'), 'area'), col(B('ما يتوقعه مني', 'What it expects from me'), 'area'), col(B('ما أستفيده منه', 'What I gain from it'), 'area'), col(B('ما قد يفعله إن لم تتحقق توقعاته', 'What it may do if expectations fail'), 'area')], 6, 12, B('تحليل أصحاب المصلحة', 'Stakeholder analysis')),
    area('activities.e9.impl', B('الدلالات الاستراتيجية: القدرات اللازمة لتناول الفرص والتهديدات أعلاه', 'Strategic implications: capabilities needed to handle the opportunities and threats above'), 4)] };

  A[10] = { label: B('التمرين 10: الأداء المالي', 'Exercise 10: Financial performance'), parts: [
    { w: 'p', x: B('أدخل أرقام آخر سنة مالية لمشروعك؛ تُحسب النسب الخمس تلقائياً (النتائج لا تُحفظ، وأرقامك تُحفظ على جهازك فقط). قارنها بسنواتك السابقة وبالقطاع.', 'Enter the figures of your latest financial year; the five ratios are calculated automatically (results are not saved; your figures stay on your device). Compare them with earlier years and with your industry.') },
    { w: 'ratios', base: 'activities.e10' },
    area('activities.e10.read', B('هل وضعي المالي سليم ويدعم النمو؟ ما الذي ينبغي معالجته أولاً؟', 'Is my financial position healthy and does it support growth? What should be fixed first?'), 4)] };

  const GROUPS = [
    { k: 'fin', h: B('الموارد المالية', 'Financial resources'), items: [B('من العمليات', 'From operations'), B('القدرة على استخدام الدين والأسهم', 'Ability to use debt and equity financing'), B('علاقات المستثمرين', 'Investor relations')] },
    { k: 'prod', h: B('مرافق الإنتاج', 'Production facilities'), items: [B('هيكل التكلفة', 'Cost structure'), B('مرونة العمليات الإنتاجية', 'Flexible production operations'), B('المعدات', 'Equipment'), B('الوصول إلى المواد الخام', 'Access to raw materials'), B('الطاقة الإنتاجية', 'Production capacity'), B('الإنتاج النظيف', 'Clean production')] },
    { k: 'hr', h: B('الموارد البشرية', 'Human resources'), items: [B('جودة الإدارة العليا', 'Quality of top management'), B('جودة المديرين التنفيذيين', 'Quality of line managers'), B('الثقافة', 'Culture'), B('النهج الاستراتيجي في الإدارة', 'Strategic approach to management'), B('الروح الريادية', 'Entrepreneurial thrust'), B('التخطيط والتشغيل المنهجيان', 'Systematic planning and operations'), B('العاملون ذوو المهارات التقنية', 'Technically skilled staff'), B('اتجاهات العاملين وحماسهم', 'Workforce attitude and motivation')] },
    { k: 'mkt', h: B('برنامج التسويق', 'Marketing programme'), items: [B('خصائص المنتج وتمييزه', 'Product characteristics / differentiation'), B('شهرة العلامة', 'Brand name recognition'), B('اتساع خط المنتجات', 'Breadth of the product line'), B('التوجّه نحو الزبون', 'Customer orientation'), B('التقسيم والتركيز', 'Segmentation / focus'), B('نظام التوزيع', 'Distribution system'), B('علاقة تجار التجزئة', 'Retailer relationship'), B('مهارات الإعلان والترويج', 'Advertising / promotion skills'), B('فريق المبيعات', 'Sales force'), B('خدمة الزبون ودعم المنتج', 'Customer service / product support'), B('نظام معلومات السوق', 'Market information system')] },
    { k: 'img', h: B('صورة الشركة والموقع والبحث والتطوير', 'Company image, location and R&D'), items: [B('سمعة جودة المنتج', 'Product quality reputation'), B('سمعة الشركة', 'Company reputation'), B('الموقع ملائم للموردين', 'Location convenient for suppliers'), B('الموقع قريب من الزبائن استراتيجياً', 'Location strategically close to customers'), B('القدرة على ابتكار المنتجات والعمليات', 'Product / production process innovation capability')] },
    { k: 'oth', h: B('أخرى', 'Other'), items: [B('العلاقات مع المجتمع', 'Community relations'), B('العلاقات مع الحكومة المحلية', 'Relations with local government')] }
  ];
  A[11] = { label: B('التمرين 11: نقاط القوة والضعف', 'Exercise 11: Strengths and weaknesses'), parts: [
    { w: 'p', x: B('قيّم كل مجال مقارنة بمتوسط منافسيك في القطاع. إن احتجت مجالاً خاصاً بقطاعك فاكتبه في المربع أدناه.', 'Rate each area against the average of your competitors in the industry. If your industry needs an area of its own, write it in the box below.') },
    { w: 'sw', base: 'activities.e11', cap: B('قائمة نقاط القوة والضعف', 'Strengths and weaknesses checklist'), groups: GROUPS },
    area('activities.e11.extra', B('مجالات إضافية خاصة بقطاعي وتقييمها', 'Extra areas specific to my industry and their rating'), 3)] };

  A[12] = { label: B('التمرين 12: كفاءاتي الجوهرية', 'Exercise 12: My core competencies'), parts: [
    { w: 'p', x: B('ارجع إلى نتائج الأداء المالي ونقاط القوة والضعف. أي قوة تنفرد بها وبنيتها داخلياً فهي كفاءة جوهرية.', 'Refer back to your financial performance and strengths and weaknesses. Any strength that is unmatched and built in-house is a core competency.') },
    area('activities.e12.core', B('الكفاءات الجوهرية لمشروعي', 'Core competencies of my business'), 5),
    area('activities.e12.weak', B('نقاط الضعف في مشروعي', 'Weaknesses of my business'), 4)] };

  A[13] = { label: B('التمرين 13: مطابقة عوامل النجاح بكفاءاتي', 'Exercise 13: Matching KSF with my competencies'), parts: [
    { w: 'p', x: B('لكل منتج أو قطاع، ضع عوامل النجاح الرئيسية (من التمارين 7 و8 و9) مقابل كفاءاتك الجوهرية. التطابق ميزة تنافسية؛ وغياب الكفاءة عيب يحتاج مبادرة.', 'For each product or industry, set the KSF (from Exercises 7, 8 and 9) against your core competencies. A match is a competitive advantage; a missing competency is a disadvantage needing an initiative.') },
    area('activities.e13.product', B('المنتج / القطاع', 'Product / industry'), 1),
    grid('activities.e13.match', [col(B('عامل النجاح في القطاع', 'KSF of the industry'), 'area'), col(B('كفاءتي الجوهرية المقابلة', 'My matching core competency'), 'area'), col(B('النتيجة (ميزة / عيب / لا شيء)', 'Result (advantage / disadvantage / none)'), 'line')], 8, 15, B('مطابقة عوامل النجاح بالكفاءات', 'KSF versus core competencies'))] };

  A[14] = { label: B('التمرين 14: مصفوفة الجاذبية والقدرة', 'Exercise 14: Attractiveness / ability matrix'), parts: [
    { w: 'p', x: B('اكتب منتجاتك أو قطاعاتك، وصنّف لكل منها جاذبية القطاع وقدرة مشروعك على المنافسة. يظهر الموقع تلقائياً. ركّز نموك على منتجات «استثمر ونمّ».', 'List your products or industries and rate each for industry attractiveness and your ability to compete. The position appears automatically. Focus growth on “invest / grow” products.') },
    { w: 'pos', base: 'activities.e14.pos', rows: 6, nameLabel: B('المنتج / القطاع', 'Product / industry'), cap: B('مصفوفة جاذبية القطاع وقدرة مشروعي', 'Industry attractiveness and business competitiveness') },
    area('activities.e14.focus', B('المنتج / الشريحة ذات أفضل إمكانات نمو ولماذا', 'The product / segment with the best growth potential and why'), 3)] };

  A[15] = { label: B('التمرين 15: رؤيتي وأهدافي بعد التحليل', 'Exercise 15: My vision and goals after the analysis'), parts: [
    { w: 'p', x: B('راجع مسودة رؤيتك (التمرين 1) وأهدافك ومقاييسك (التمارين 2–4) في ضوء ميزتك التنافسية، ثم اكتب النسخة الموحّدة.', 'Review your draft vision (Exercise 1) and your objectives and measures (Exercises 2–4) in light of your competitive advantage, then write the consolidated version.') },
    area('activities.e15.vision', B('رؤية شركتي الموحّدة هي أن…', 'My consolidated draft company vision is to…'), 4),
    grid('activities.e15.goals', [col(B('الهدف', 'Objective'), 'area'), col(B('المقياس', 'Measure'), 'area'), col(B('السنة 1', 'Year 1'), 'line'), col(B('السنة 2', 'Year 2'), 'line'), col(B('السنة 3', 'Year 3'), 'line'), col(B('السنة 4', 'Year 4'), 'line'), col(B('السنة 5', 'Year 5'), 'line')], 8, 15, B('الأهداف الموحّدة ومستهدفات الأداء', 'Consolidated business goals and performance targets'))] };
})();
