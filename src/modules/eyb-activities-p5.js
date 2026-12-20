/* EYB activities – Phase 5: Exercises 23–31 (Chapter 5). Learner entries only; wording written for this application; Arabic preliminary.
   Payback / NPV results and column totals are display-only (never stored). */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = window.SIYB_EYB_ACTIVITIES.A;
  const col = (h, k, sum) => ({ h, k: k || 'area', sum: !!sum });
  const area = (path, label, rows) => ({ w: 'area', path, label, rows: rows || 3 });
  const p = (ar, en) => ({ w: 'p', x: B(ar, en) });
  const S3 = [1, 2, 3];
  const sLab = (i) => B('الاستراتيجية ' + i, 'Strategy ' + i);
  const yrs = () => [1, 2, 3, 4, 5].map((i) => col(B('السنة ' + i, 'Year ' + i), 'num', true));
  const yrsPlain = () => [1, 2, 3, 4, 5].map((i) => col(B('السنة ' + i, 'Year ' + i), 'num'));
  const score = (path, label) => ({ w: 'radio', path, label, opts: [['one', B('1', '1')], ['two', B('2', '2')], ['three', B('3', '3')], ['four', B('4', '4')], ['five', B('5', '5')]] });

  A[23] = { label: B('التمرين 23: خطة العمل الموحَّدة', 'Exercise 23: Consolidated action plan'), parts: [
    p('لكل استراتيجية مرشَّحة اجمع مبادرات التسويق والعمليات والموارد البشرية في خطة واحدة، وأضف أنشطة من وظائف أخرى إن لزم.', 'For each candidate strategy, pull the marketing, operations and HRM initiatives into one plan and add activities from other functions if needed.'),
    ...S3.map((i) => ({ w: 'grid', base: 'activities.e23.s' + i, rows: 5, max: 15, cap: B('خطة العمل الموحَّدة، الاستراتيجية ' + i, 'Consolidated action plan, strategy ' + i),
      cols: [col(B('الوظيفة', 'Function'), 'line'), col(B('المبادرة', 'Initiative'), 'area'), col(B('الهدف / المؤشر', 'Objective / indicator'), 'area'), col(B('الأنشطة', 'Activities'), 'area'), col(B('الموعد', 'By when'), 'line'), col(B('المسؤول', 'By whom'), 'line'), col(B('الميزانية', 'Budget'), 'num', true)] }))] };

  A[24] = { label: B('التمرين 24: الملاءمة الاستراتيجية', 'Exercise 24: Strategic fit'), parts: [
    p('ارجع إلى رؤيتك (التمرين 1) واسأل: إلى أي مدى تحقق كل استراتيجية مرشَّحة أهدافك النهائية؟ اكتب السبب ثم اختر الدرجة: 1 ملاءمة ضعيفة، 5 ملاءمة قوية جداً.', 'Go back to your vision (Exercise 1) and ask to what extent each candidate strategy meets your ultimate goals. Write the reason and choose a score: 1 poor fit, 5 very strong fit.'),
    ...S3.flatMap((i) => [{ w: 'h', x: sLab(i) }, area('activities.e24.s' + i + '.why', B('سبب التقييم', 'Reason for the score'), 3), score('activities.e24.s' + i + '.fit', B('درجة الملاءمة', 'Fit score'))])] };

  const lv = (ar, en) => B(ar, en);
  A[25] = { label: B('التمرين 25: المخاطر وتعرّض كل استراتيجية', 'Exercise 25: Risks and exposure of each strategy'), parts: [
    p('اكتب الأحداث التي قد تضرّ نمو مشروعك، ثم ضع أحداث كل استراتيجية في مصفوفة الاحتمال والأثر، وأعطِ الاستراتيجية درجة من 1 (أعلى تعرض للمخاطر) إلى 5 (أدنى تعرض).', 'List the events that could harm your growth, then place each strategy\'s events in the probability-impact matrix and score the strategy from 1 (highest risk exposure) to 5 (lowest).'),
    { w: 'mat', base: 'activities.e25.brain', cap: B('أحداث قد تضر نمو مشروعي', 'Events that might harm my growth'), rows: [B('المجتمع', 'Society'), B('الاقتصاد', 'Economy'), B('السياسة', 'Politics'), B('البيئة', 'Environment'), B('العمل', 'Business'), B('الحياة الخاصة', 'Private life')], cols: [B('الأحداث', 'Events')] },
    ...S3.flatMap((i) => [{ w: 'mat', base: 'activities.e25.s' + i, cap: B('مصفوفة المخاطر، الاستراتيجية ' + i, 'Risk matrix, strategy ' + i), rows: [lv('احتمال منخفض', 'Low probability'), lv('احتمال متوسط', 'Medium probability'), lv('احتمال مرتفع', 'High probability')], cols: [lv('أثر منخفض', 'Low impact'), lv('أثر متوسط', 'Medium impact'), lv('أثر مرتفع', 'High impact')] }, score('activities.e25.s' + i + '.risk', B('درجة التعرض للمخاطر، الاستراتيجية ' + i + ' (1 أعلى تعرض، 5 أدنى تعرض)', 'Risk exposure score, strategy ' + i + ' (1 highest exposure, 5 lowest)'))])] };

  A[26] = { label: B('التمرين 26: خطة الاستثمار', 'Exercise 26: Investment plan'), parts: [
    p('لكل استراتيجية اكتب بنود الاستثمار لمرة واحدة ورأس المال العامل لكل سنة (بنفس العملة). تُحسب المجاميع تلقائياً.', 'For each strategy enter the once-off investment items and the working capital for each year (same currency). Totals are calculated automatically.'),
    ...S3.flatMap((i) => [{ w: 'grid', base: 'activities.e26.s' + i + '.once', rows: 5, max: 14, cap: B('استثمارات لمرة واحدة، الاستراتيجية ' + i, 'Once-off investments, strategy ' + i), cols: [col(B('البند (عمليات / تسويق / موارد بشرية / أخرى)', 'Item (operations / marketing / HR / other)'), 'line'), ...yrs()] },
      { w: 'grid', base: 'activities.e26.s' + i + '.wc', rows: 5, max: 14, cap: B('رأس المال العامل، الاستراتيجية ' + i, 'Working capital, strategy ' + i), cols: [col(B('البند', 'Item'), 'line'), ...yrs()] }])] };

  A[27] = { label: B('التمرين 27: التوقعات المالية', 'Exercise 27: Financial forecasts'), parts: [
    p('لكل استراتيجية أعدّ قائمة أرباح وخسائر متوقعة وميزانية متوقعة لخمس سنوات. اكتب البنود التي تناسب مشروعك (مثل المبيعات وتكلفة البضاعة والمصاريف وصافي الربح / النقد والأصول والخصوم وحقوق الملكية).', 'For each strategy draw up a five-year profit and loss forecast and balance sheet forecast. Enter the items that suit your business (such as sales, cost of goods, expenses, net profit / cash, assets, liabilities, equity).'),
    ...S3.flatMap((i) => [{ w: 'grid', base: 'activities.e27.s' + i + '.pl', rows: 8, max: 16, cap: B('قائمة الأرباح والخسائر المتوقعة، الاستراتيجية ' + i, 'Profit and loss forecast, strategy ' + i), cols: [col(B('البند', 'Item'), 'line'), ...yrsPlain()] },
      { w: 'grid', base: 'activities.e27.s' + i + '.bs', rows: 8, max: 16, cap: B('الميزانية المتوقعة، الاستراتيجية ' + i, 'Balance sheet forecast, strategy ' + i), cols: [col(B('البند', 'Item'), 'line'), ...yrsPlain()] }]),
    area('activities.e27.assume', B('الافتراضات التي بنيت عليها التوقعات', 'The assumptions behind my forecasts'), 4)] };

  A[28] = { label: B('التمرين 28: فترة الاسترداد وNPV', 'Exercise 28: Payback period and NPV'), parts: [
    p('أدخل لكل استراتيجية الاستثمار الأولي وكلفة رأس المال وصافي التدفق النقدي السنوي؛ تُحسب فترة الاسترداد وNPV تلقائياً (لا تُحفظ النتائج).', 'For each strategy enter the original investment, the cost of capital and the net annual cash flow; payback and NPV are calculated automatically (results are not saved).'),
    ...S3.map((i) => ({ w: 'appr', base: 'activities.e28.s' + i, cap: B('الاستراتيجية ' + i, 'Strategy ' + i) }))] };

  const ratioRows = [B('نسبة التداول', 'Current ratio'), B('صافي التدفق النقدي', 'Net cash flow'), B('هامش صافي الربح', 'Net profit margin'), B('العائد على حقوق الملكية', 'Return on equity'), B('العائد على الأصول', 'Return on assets'), B('نسبة الدين إلى الأصول', 'Debt to asset ratio'), B('الحاجة إلى تمويل خارجي طويل / قصير الأجل', 'Need for external finance, long / short term')];
  A[29] = { label: B('التمرين 29: النسب المالية الرئيسية', 'Exercise 29: Key financial ratios'), parts: [
    p('لكل استراتيجية سجّل النسب المتوقعة لكل سنة (راجع الفصل 2 لطريقة حسابها).', 'For each strategy record the forecast ratios for each year (see Chapter 2 for how to calculate them).'),
    ...S3.map((i) => ({ w: 'mat', base: 'activities.e29.s' + i, cap: B('النسب المالية، الاستراتيجية ' + i, 'Financial ratios, strategy ' + i), rows: ratioRows, cols: [1, 2, 3, 4, 5].map((y) => B('السنة ' + y, 'Year ' + y)) }))] };

  A[30] = { label: B('التمرين 30: شبكة تقييم استراتيجيات النمو', 'Exercise 30: Growth strategy assessment grid'), parts: [
    p('ضع نتائج التقييمين الفني والمالي لكل استراتيجية جنباً إلى جنب، ثم اختر الاستراتيجية الأفضل إجمالاً.', 'Put the technical and financial results of each strategy side by side, then choose the best strategy overall.'),
    { w: 'mat', base: 'activities.e30.grid', cap: B('شبكة التقييم', 'Assessment grid'), rows: [B('الملاءمة الاستراتيجية (1–5)', 'Strategic fit (1–5)'), B('المخاطر (1 مرتفعة – 5 منخفضة)', 'Risk (1 high – 5 low)'), B('إجمالي الاستثمار المطلوب', 'Total required investment'), B('NPV', 'NPV'), B('فترة الاسترداد', 'Payback period'), B('النسب المالية الرئيسية', 'Key financial ratios'), B('الحاجة إلى تمويل خارجي', 'Need for external finance')], cols: [B('الاستراتيجية 1', 'Strategy 1'), B('الاستراتيجية 2', 'Strategy 2'), B('الاستراتيجية 3', 'Strategy 3')] },
    area('activities.e30.choice', B('الاستراتيجية التي اخترتها ولماذا', 'The strategy I choose and why'), 4),
    area('activities.e30.next', B('إن لم يكن أي خيار مناسباً: ما الذي سأعيد النظر فيه (بدائل، كلفة الأنشطة، مبادرات تخفيف المخاطر، الأهداف)؟', 'If no option is suitable: what will I revisit (alternatives, activity costs, risk-mitigation initiatives, objectives)?'), 3)] };

  A[31] = { label: B('التمرين 31: القائمة النهائية لأهداف مشروعي', 'Exercise 31: Final list of my business objectives'), parts: [
    p('بعد اختيارك الاستراتيجية، راجع الأهداف التي وضعتها في التمرينين 2 و3 وعدّلها لتعكس اختيارك.', 'After choosing, review the objectives you drafted in Exercises 2 and 3 and refine them to reflect your choice.'),
    { w: 'grid', base: 'activities.e31.obj', rows: 6, max: 15, cap: B('القائمة النهائية للأهداف', 'Final list of objectives'), cols: [col(B('الهدف', 'Objective'), 'area'), col(B('المقياس', 'Measure'), 'area'), ...[1, 2, 3, 4, 5].map((y) => col(B('الهدف السنة ' + y, 'Target year ' + y), 'line'))] }] };
})();
