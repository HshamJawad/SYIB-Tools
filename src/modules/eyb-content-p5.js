/* EYB content – Phase 5: Chapter 5 (selecting the right growth strategy).
   Condensed summary written for this application from the ILO manual (2012); Arabic is a PRELIMINARY translation. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const C = window.SIYB_EYB_CONTENT;
  C.c5 = { blocks: [
    { t: 'p', x: B('تساعدك هذه الوحدة على اختيار استراتيجية النمو المناسبة من قائمتك المختصرة. الاستراتيجية المناسبة منسجمة مع رؤيتك وأهدافك، وتبني على ميزتك التنافسية، وتعرّض مشروعك لمخاطر معتدلة، وتترك لك هامشاً للتعامل مع المفاجآت أثناء التنفيذ.', 'This chapter helps you select the right growth strategy from your shortlist. The right strategy is consistent with your vision and objectives, builds on your competitive advantage, exposes the business to moderate risk and leaves room to respond to surprises during implementation.') },
    { t: 'appnote', x: B('التمارين 23 إلى 31 في هذا الفصل. تُحفظ على جهازك فقط. حاسبة فترة الاسترداد وNPV تعرض النتائج ولا تحفظها.', 'Exercises 23 to 31 belong to this chapter. They are saved on your device only. The payback and NPV calculator shows results and does not save them.') },

    { t: 'h2', title: B('5.1 لماذا نختار الاستراتيجية المناسبة؟', '5.1 Why is it important to select the right growth strategy?') },
    { t: 'ul', items: [
      B('لتسهم مبادراتك فعلاً في تحقيق أهدافك ثم رؤيتك.', 'So that your initiatives actually contribute to your objectives and ultimately your vision.'),
      B('لتوزيع الموارد بكفاءة: استراتيجية لا تنسجم مع الأهداف تعني إعادة تخطيط وزيادة في الكلفة والمدة.', 'For efficient use of resources: a strategy that does not fit the objectives means re-planning, higher cost and longer duration.'),
      B('للتحكم في المخاطر الحتمية: الاستراتيجية فعل مخطَّط في مستقبل غير مؤكد، ولا يمكنك تجنب «المفاجآت الحتمية» لكن يمكنك الاستعداد لها.', 'To control inevitable risks: strategy is planned action in an uncertain future; you cannot avoid "inevitable surprises" but you can prepare for many of them.')] },

    { t: 'h2', title: B('5.2 كيف نختار استراتيجية النمو المناسبة؟', '5.2 How to select the right growth strategy') },
    { t: 'flow', name: B('خطوات الاختيار الأربع', 'The four selection steps'),
      ar: ['وحّد خطة العمل لكل استراتيجية مرشَّحة', 'قيّم كل استراتيجية فنياً (الملاءمة والمخاطر)', 'قيّم كل استراتيجية مالياً', 'قارن النتائج واختر الأنسب'],
      en: ['Consolidate the action plan for each candidate strategy', 'Carry out a technical appraisal (fit and risk)', 'Carry out a financial appraisal', 'Compare the results and choose the best'] },

    { t: 'h3', title: B('1) توحيد خطط العمل', '1) Consolidate the action plans') },
    { t: 'p', x: B('اجمع مبادرات التسويق والعمليات والموارد البشرية (الفصل 4) التي تنتمي إلى الاستراتيجية نفسها، ونسّق الأنشطة بين الوظائف. يمكنك إضافة أنشطة من وظائف أخرى مثل المشتريات وإدارة المواد.', 'Pull together the marketing, operations and HRM initiatives (Chapter 4) that belong to the same strategy and synchronise activities across functions. You may add activities from other functions such as procurement or materials management.') },
    { t: 'act', n: 23 },

    { t: 'h3', title: B('2) التقييم الفني', '2) Technical appraisal') },
    { t: 'p', x: B('تُقيَّم كل استراتيجية وفق معيارين: الملاءمة الاستراتيجية ودرجة التعرض للمخاطر.', 'Each strategy is appraised against two criteria: strategic fit and risk exposure.') },
    { t: 'h4', title: B('الملاءمة الاستراتيجية', 'Strategic fit') },
    { t: 'p', x: B('هي مدى انسجام اتجاه الاستراتيجية ودفعها مع رؤيتك. افترض أن كل الاستراتيجيات المرشَّحة متوافقة عموماً، لكن بدرجات: بعضها يطابق الرؤية تماماً وبعضها «يلوي» إطارها. قيّم كل استراتيجية من 1 (ملاءمة ضعيفة) إلى 5 (ملاءمة قوية جداً). مثال: مشروع بناء يقوم عرضه على مساكن منخفضة الكلفة يحتاج غالباً دفعاً نحو «التكلفة» و«التركيز».', 'It is the match between your vision and the thrust and direction of the strategy. Assume all candidates broadly agree with the vision, but to different degrees: some match fully, others "bend" the frame. Score each from 1 (poor fit) to 5 (very strong fit). Example: a builder whose value proposition is low-cost housing would likely need a thrust on "cost" and "focus".') },
    { t: 'act', n: 24 },
    { t: 'h4', title: B('التعرض للمخاطر', 'Risk exposure') },
    { t: 'p', x: B('درجة التعرض للمخاطر تحددها احتمالية الحدث وأثره معاً. اكتب أولاً كل الأحداث السلبية التي تخطر لك (المجتمع، الاقتصاد، السياسة، البيئة، العمل، الحياة الخاصة)، ولا تتفاءل أكثر مما ينبغي، ثم ضع كل حدث في مصفوفة 3×3 لكل استراتيجية.', 'Risk exposure is determined by the likelihood and the impact of an event together. First write down every negative event you can think of (society, economy, politics, environment, business, private life), do not be over-optimistic, then place each event in a 3×3 matrix for each strategy.') },
    { t: 'tbl', cap: B('مصفوفة التعرض للمخاطر', 'Risk exposure matrix'), head: [B('الاحتمالية', 'Probability'), B('أثر منخفض', 'Low impact'), B('أثر متوسط', 'Medium impact'), B('أثر مرتفع', 'High impact')], rows: [
      [B('منخفضة: غير مرجّح', 'Low: not likely'), B('مقبول', 'Acceptable'), B('مقبول', 'Acceptable'), B('راقب', 'Watch')],
      [B('متوسطة: احتمال أكثر من 25%', 'Medium: more than 25% chance'), B('مقبول', 'Acceptable'), B('منطقة خطر', 'Danger zone'), B('منطقة خطر', 'Danger zone')],
      [B('مرتفعة: قريب الحدوث، أكثر من 50%', 'High: very soon, more than 50% chance'), B('راقب', 'Watch'), B('منطقة خطر', 'Danger zone'), B('منطقة خطر', 'Danger zone')]] },
    { t: 'note', x: B('الأحداث ذات الاحتمال والأثر المتوسطين أو المرتفعين قد تُفشل الاستراتيجية. بعدها قيّم كل استراتيجية من 1 (أعلى تعرض للمخاطر) إلى 5 (أدنى تعرض). التعرض المرتفع لا يعني رفض الاستراتيجية، فكثيراً ما تحمل وعداً بعوائد أعلى، لكنه يتطلب مبادرات لتخفيف المخاطر ترفع الكلفة وتدخل في التقييم المالي.', 'Events with medium or high probability and medium or high impact can derail the strategy. Then score each strategy from 1 (highest risk exposure) to 5 (lowest). High exposure does not mean rejecting a strategy, as it often promises higher returns, but it calls for risk-mitigation initiatives that raise cost and belong in the financial appraisal.') },
    { t: 'act', n: 25 },

    { t: 'h3', title: B('3) التقييم المالي', '3) Financial appraisal') },
    { t: 'p', x: B('الاستثمار في النمو يعني التزام مال الآن لقاء منافع تأتي على سنوات. التقييم المالي «فحص واقعية»: هل تحقق الخطة معايير أهدافك المالية، وهل يمكن توظيف المال في مكان آخر بالمخاطرة نفسها وعائد أعلى؟ وهو يُظهر أثر الاستثمار على التدفق النقدي، فالاستثمار المربح جداً الذي يُجهد مالية المشروع قد يعرّضه كله للخطر. للتقييم خمس خطوات:', 'Investing in growth commits money now for benefits spread over years. A financial appraisal is a "reality check": does the plan meet the benchmark of your financial objectives, and could the money earn more elsewhere at equal risk? It shows the effect on cash flow, since even a very profitable investment that strains the business finances can put the whole business at risk. It has five steps:') },
    { t: 'flow', name: B('خطوات التقييم المالي', 'Steps of the financial appraisal'),
      ar: ['أعدّ خطة الاستثمار', 'توقّع أوضاعك المالية', 'احسب فترة الاسترداد', 'احسب صافي القيمة الحالية', 'احسب نسب الاستثمار الرئيسية'],
      en: ['Prepare an investment plan', 'Forecast your finances', 'Calculate the payback period', 'Calculate the net present value', 'Calculate key investment ratios'] },
    { t: 'h4', title: B('خطة الاستثمار', 'Investment plan') },
    { t: 'p', x: B('تحدد خطة الاستثمار رأس المال اللازم لتنفيذ الاستراتيجية ومتى يخرج المال. تتألف من استثمارات لمرة واحدة (عمليات، تسويق، موارد بشرية، أخرى) ومتطلبات رأس مال عامل، موزعة على خمس سنوات (أو أكثر)، ويُستخرج منها إجمالي رأس المال المطلوب. ارجع إلى خطة العمل الموحَّدة لتقدير الاحتياج.', 'The investment plan quantifies the capital needed to implement the strategy and when the money goes out. It has once-off investments (operations, marketing, human resources, other) and working capital requirements, spread over five years (or more), giving total capital required. Refer to the consolidated action plan to assess the need.') },
    { t: 'act', n: 26 },
    { t: 'h4', title: B('التوقعات المالية', 'Financial forecasts') },
    { t: 'p', x: B('قائمة الأرباح والخسائر المتوقعة (الإيرادات والمصروفات) والميزانية المتوقعة (الأصول والخصوم والاحتياطيات) تبيّنان وضعك المالي المرجَّح في كل سيناريو. اعتمد على سجلاتك السابقة ونتائج تحليل السوق في الفصل 2. وإن أظهرت التوقعات أن أهدافك لا تتحقق فراجع هل أهدافك مرتفعة أكثر مما ينبغي أم الاستراتيجية غير مثلى. يمكن لمحاسب مشروعك مساعدتك.', 'A profit and loss forecast (income and expenditure) and a balance sheet forecast (assets, liabilities and reserves) show your likely financial position in each scenario. Use your past records and the market analysis of Chapter 2. If the forecasts show your objectives cannot be met, check whether the objectives are too high or the strategy is not optimal. Your business accountant can help.') },
    { t: 'act', n: 27 },
    { t: 'h4', title: B('فترة الاسترداد', 'Payback period') },
    { t: 'p', x: B('هي عدد السنوات اللازمة لاسترداد الاستثمار الأولي من التدفقات النقدية المتوقعة. إن كان التدفق السنوي ثابتاً: فترة الاسترداد = الاستثمار الأولي ÷ صافي التدفق النقدي السنوي (مثال: 2,000,000 ÷ 500,000 = 4 سنوات). وإن لم يكن ثابتاً تُجمَّع التدفقات سنة بعد سنة حتى يُسترد الاستثمار.', 'It is the number of years needed to recover the original investment from expected cash flows. With even annual flows: payback = original investment ÷ net annual cash flow (example: 2,000,000 ÷ 500,000 = 4 years). With uneven flows, accumulate the annual inflows until the investment is recovered.') },
    { t: 'note', x: B('فترة الاسترداد مفيدة لإدارة النقد لكنها لا تدل على الربحية الحقيقية لأنها تتجاهل ما يأتي بعد الاسترداد. تستعملها المشاريع غالباً كشرط مقيِّد، فترفض مثلاً ما يزيد عن ثلاث سنوات لأن المال يبقى مجمداً والمخاطرة تكبر.', 'Payback is useful for cash management but says nothing about real profitability because it ignores income after recovery. Businesses mostly use it as a restrictive criterion, for instance rejecting projects beyond about three years because capital stays tied up and risk grows.') },
    { t: 'h4', title: B('صافي القيمة الحالية (NPV)', 'Net present value (NPV)') },
    { t: 'p', x: B('يقوم على «القيمة الزمنية للنقود»: المال اليوم أغلى من المبلغ نفسه غداً، لأن للمشروع كلفة في الحصول على رأس المال (فائدة القروض وعائد المساهمين). لذلك تُخصم التدفقات المستقبلية بكلفة رأس المال لتصبح قابلة للمقارنة مع استثمار اليوم.', 'It rests on the "time value of money": cash today is worth more than the same amount later, because raising capital has a cost (loan interest and return to shareholders). Future cash flows are therefore discounted at the cost of capital so they are comparable with today\'s investment.') },
    { t: 'flow', name: B('خطوات حساب NPV', 'Steps to calculate NPV'),
      ar: ['قدّر حجم التدفقات النقدية وتوقيتها', 'احسب متوسط كلفة رأس المال المرجَّح لمشروعك', 'اخصم التدفقات المستقبلية بتلك الكلفة', 'قرّر: تنفيذ الاستثمار أم لا'],
      en: ['Assess the size and timing of the cash flows', 'Calculate your weighted average cost of capital', 'Discount the future cash flows with that cost', 'Decide whether to implement the investment'] },
    { t: 'tbl', cap: B('قراءة نتيجة NPV', 'Reading the NPV result'), head: [B('النتيجة', 'Result'), B('المعنى', 'Meaning'), B('القرار', 'Decision')], rows: [
      [B('سالب', 'Negative'), B('القيمة الحالية للتدفقات أقل من الاستثمار: خسارة', 'Present value of inflows is below the investment: a loss'), B('لا تنفّذ', 'Do not implement')],
      [B('قريب من الصفر', 'About zero'), B('تكفي التدفقات لتغطية الاستثمار والفائدة والعائد المطلوب على الأسهم', 'Inflows cover the investment, interest and required equity return'), B('قد يستحق التنفيذ مع حذر شديد من الافتراضات', 'May be worth doing, but check assumptions very carefully')],
      [B('موجب', 'Positive'), B('القيمة الحالية للتدفقات أكبر من الاستثمار', 'Present value of inflows exceeds the investment'), B('نفّذ', 'Implement')]] },
    { t: 'note', x: B('الصعوبة في تقدير الكلفة والإيرادات بواقعية. الاستثمارات تكلّف عادةً أكثر من المخطط، والإيرادات تتأخر، وخطر الإفراط في التفاؤل قائم لأنك تريد للمشروع أن يبدو جذاباً. تتبّع الأداء الفعلي سنة بعد سنة لتبني خبرتك في التقدير.', 'The hard part is estimating cost and revenue realistically. Investments tend to cost more than planned, revenues come later, and there is a risk of over-optimism because you want the project to look attractive. Track the performance actually achieved year by year to build your forecasting experience.') },
    { t: 'act', n: 28 },
    { t: 'h4', title: B('نسب الاستثمار الرئيسية', 'Key investment ratios') },
    { t: 'p', x: B('تُستعمل نسب الفصل 2 نفسها على أرقامك المتوقعة: السيولة (نسبة التداول وصافي التدفق النقدي)، والربحية (هامش صافي الربح، والعائد على حقوق الملكية والأصول)، وهيكل رأس المال (الدين إلى الأصول والحاجة إلى تمويل خارجي طويل أو قصير الأجل). تبيّن هل سيحافظ المشروع على تدفق نقدي موجب أثناء التوسع.', 'The Chapter 2 ratios are applied to your forecast figures: liquidity (current ratio, net cash flow), profitability (net profit margin, return on equity and on assets) and capital structure (debt to assets, need for long- or short-term external finance). They show whether the business can keep a positive cash flow during expansion.') },
    { t: 'act', n: 29 },

    { t: 'h3', title: B('4) المقارنة والاختيار', '4) Compare the results and choose') },
    { t: 'p', x: B('ضع نتائج التقييمين الفني والمالي لكل استراتيجية في جدول واحد. الاستراتيجية المثالية: ملاءمة قوية، ومخاطر محدودة، وNPV أكبر من صفر، وفترة استرداد قصيرة، وعوائد تحقق أهداف المساهمين، ولا تستنزف التدفق النقدي، ويمكن تمويل جزء من استثمارها من حقوق الملكية. فالمشروع المثقل بالديون أو الذي تضيق سيولته أكثر عرضة للصدمات ولعروض الاستحواذ.', 'Put the technical and financial results of each strategy in one grid. The ideal strategy has strong fit, limited risk, an NPV above zero, a short payback period, returns that meet shareholder objectives, does not drain cash flow, and can be partly financed from equity. A business with heavy debt or tight cash is more exposed to shocks and takeover bids.') },
    { t: 'act', n: 30 },
    { t: 'tbl', cap: B('ماذا تفعل إذا لم يكن الخيار واضحاً؟', 'What to do if the choice is not clear'), head: [B('الوضع', 'Situation'), B('الإجراء', 'Action')], rows: [
      [B('لا خيار يحقق أهدافك المالية وغير المالية', 'No option meets your financial and non-financial objectives'), B('ارجع إلى مصفوفة الاستراتيجيات واختر سيناريوهات بديلة', 'Return to the growth strategy matrix and choose alternative scenarios')],
      [B('كل الخيارات دون أهدافك المالية', 'All options fall short of financial objectives'), B('راجع كلفة الأنشطة أو ابحث عن سيناريوهات بديلة', 'Review the cost of activities or brainstorm alternative scenarios')],
      [B('أهداف مالية محققة وملاءمة جيدة لكن مخاطر مرتفعة', 'Financial objectives met, good fit, but high risk'), B('قرّر هل تقبل هذه «المقامرة»؛ وإلا أضف مبادرات لتخفيف المخاطر (مرتبطة بهدف ومؤشر وميزانية) أو ابحث عن بدائل', 'Decide whether you accept the gamble; otherwise add risk-mitigation initiatives (tied to an objective, indicator and budget) or look for alternatives')],
      [B('أهداف مالية محققة ومخاطر منخفضة لكن ملاءمة ضعيفة', 'Financial objectives met, low risk, but poor fit'), B('ارجع إلى المصفوفة. لا تخلط الوسيلة بالغاية: إطار الاستراتيجية هو ما يحدد اتجاه النمو', 'Return to the matrix. Do not confuse means and ends: the strategy framework sets the direction of growth')],
      [B('أهداف مالية محققة ومخاطر منخفضة لكن ملاءمة متوسطة', 'Financial objectives met, low risk, but moderate fit'), B('ابحث عن سيناريوهات جديدة أو حسّن أهدافك ومقاييس أدائك', 'Brainstorm new scenarios or refine your objectives and performance measures')]] },
    { t: 'flow', name: B('حلقة التعلم المتكررة في تطوير الاستراتيجية', 'The recursive learning loop of strategy development'),
      ar: ['حدّد الرؤية والأهداف', 'حلّل إمكانات النمو', 'قيّم أفضل طرق النمو', 'نفّذ الاستراتيجية', 'تابع وقيّم ثم راجع الرؤية والأهداف'],
      en: ['Set the vision and goals', 'Analyse the growth potential', 'Assess how best to grow', 'Execute the strategy', 'Monitor and evaluate, then revisit vision and goals'] },
    { t: 'p', x: B('الأهداف تحدد شكل الاستراتيجية، لكن الخطة التفصيلية قد تنعكس على الأهداف، فعدّل أهدافك ومقاييسك وقيمك المستهدفة في ضوء دراسات الجدوى.', 'Goals shape the strategy, but the detailed game plan can feed back into the goals, so refine your objectives, measures and targets in the light of your feasibility studies.') },
    { t: 'act', n: 31 },
    { t: 'sum', items: [
      B('الاستراتيجية المناسبة منسجمة مع الرؤية وتبني على الميزة التنافسية وتحمل مخاطر معتدلة.', 'The right strategy fits the vision, builds on the competitive advantage and carries moderate risk.'),
      B('اختر بأربع خطوات: توحيد الخطط، تقييم فني، تقييم مالي، مقارنة.', 'Select in four steps: consolidate plans, technical appraisal, financial appraisal, comparison.'),
      B('التقييم الفني: الملاءمة من 1 إلى 5 وتعرض المخاطر من 1 إلى 5 عبر مصفوفة الاحتمال والأثر.', 'Technical appraisal: fit from 1 to 5 and risk exposure from 1 to 5 via a probability-impact matrix.'),
      B('التقييم المالي: خطة استثمار، توقعات مالية، فترة استرداد، NPV، نسب مالية.', 'Financial appraisal: investment plan, forecasts, payback period, NPV, financial ratios.'),
      B('NPV السالب يعني عدم التنفيذ، والموجب يعني التنفيذ إن كانت التقديرات واقعية.', 'A negative NPV means do not implement; a positive one means implement if the estimates are realistic.'),
      B('بعد الاختيار حدّث أهدافك ومقاييسك وقيمك المستهدفة.', 'After choosing, refine your objectives, measures and targets.')] }
  ] };
})();
