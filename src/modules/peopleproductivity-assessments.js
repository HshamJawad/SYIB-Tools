/* IYB People and Productivity – Assessments 1–2 (Parts I–II). English: ILO 2015 (printed pp. 7, 15–16; key on p. 103, PDF 114). Arabic: PRELIMINARY translation.
   Printed key: Assessment 1 = 1 b, 2 c, 3 c.  Assessment 2 = 1 c, 2 a, 3 a. No pass mark, score threshold or certificate is defined by the manual and none is invented. */
window.SIYB_PP_ASSESSMENTS = (() => {
  const B = (ar, en) => ({ ar, en });
  const S = {};
  S[1] = { n: 1, part: 'p1', ref: [7, 18], keyRef: [103, 114], title: B('الجزء الأول – ما الإجابة الصحيحة؟', 'Part I – Which one is correct?'),
    intro: B('أنهيت للتو الجزء الأول من هذا الدليل. أنجز التمرين أدناه لتتحقق من فهمك. أنهِ التمارين قبل مقارنة إجاباتك بتلك الواردة في الصفحة 103.', 'You have just completed Part I of this manual. Do the exercise below to check your understanding. Finish the exercises before comparing your answers with those on page 103.'),
    instr: B('ما الإجابة الصحيحة؟ ضع دائرة حول النهاية الصحيحة أو الأفضل لكل جملة.', 'Which one is correct? Circle the correct or best ending for each sentence.'),
    q: [
      { stem: B('1. تُحسب إنتاجية المشروع بـ…', '1. The productivity of a business is found by…'), o: [B('أ. قسمة كمية المخرجات على كمية المدخلات.', 'a. dividing the amount of output by the amount of input.'), B('ب. قسمة القيمة الإجمالية للمخرجات على القيمة الإجمالية للمدخلات.', 'b. dividing the total value of the output by the total value of the input.'), B('ج. قسمة القيمة الإجمالية للمدخلات على القيمة الإجمالية للمخرجات.', 'c. dividing the total value of the input by the total value of the output.')], key: 1 },
      { stem: B('2. يمكن زيادة الإنتاجية بـ…', '2. Productivity can be increased by…'), o: [B('أ. زيادة المخرجات والمدخلات.', 'a. increasing output and input.'), B('ب. خفض المخرجات وزيادة المدخلات.', 'b. decreasing output and increasing input.'), B('ج. زيادة المخرجات وخفض المدخلات.', 'c. increasing output and decreasing input.')], key: 2 },
      { stem: B('3. يمكن أن يؤثر العاملون سلباً في الإنتاجية إذا…', '3. People can influence productivity negatively if…'), o: [B('أ. أُسندت إليهم مهام أقل.', 'a. they are given less tasks.'), B('ب. حصلوا على إجازات أكثر.', 'b. they have more holidays.'), B('ج. لم يكونوا متحمسين لأداء العمل جيداً.', 'c. they are not motivated to work well.')], key: 2 }
    ] };
  S[2] = { n: 2, part: 'p2', ref: [15, 26], keyRef: [103, 114], title: B('الجزء الثاني – ما الإجابة الصحيحة؟', 'Part II – Which one is correct?'),
    intro: B('أنهيت للتو الجزء الثاني من هذا الدليل. أنجز التمرين أدناه لتتحقق من فهمك. أنهِ التمارين قبل مقارنة إجاباتك بتلك الواردة في الصفحة 103.', 'You have just completed Part II of this manual. Do the exercise below to check your understanding. Finish the exercises before comparing your answers with those on page 103.'),
    instr: B('ما الإجابة الصحيحة؟ ضع دائرة حول النهاية الصحيحة أو الأفضل لكل جملة.', 'Which one is correct? Circle the correct or best ending for each sentence.'),
    q: [
      { stem: B('1. تشمل عوامل الإنتاجية الداخلية المشكلات أو القضايا التي يمكن أن يؤثر فيها…', '1. Internal productivity factors include problems or issues that can be influenced by…'), o: [B('أ. الاقتصاد الوطني.', 'a. the national economy.'), B('ب. المنافسة.', 'b. the competition.'), B('ج. صاحب المشروع.', 'c. the business owner.')], key: 2 },
      { stem: B('2. تُستخدم مؤشرات الإنتاجية من أجل…', '2. Productivity indicators are used to….'), o: [B('أ. قياس تغيرات الإنتاجية.', 'a. measure changes of productivity.'), B('ب. الدلالة على نمو المشروع.', 'b. indicate the business growth.'), B('ج. فحص مخرجات العاملين.', 'c. check the workers’ output.')], key: 0 },
      { stem: B('3. متابعة مؤشرات الإنتاجية تعني…', '3. Monitoring of productivity indicators means…'), o: [B('أ. قياس مؤشرات الإنتاجية وتقييم ما إذا كانت الإنتاجية في ازدياد أو انخفاض.', 'a. measuring productivity indicators and assessing whether the productivity is increasing or decreasing.'), B('ب. اتخاذ جميع الإجراءات الممكنة لزيادة الإنتاجية.', 'b. undertaking all possible measures to increase the productivity.'), B('ج. إيجاد المشكلات أو القضايا التي تقلل الإنتاجية.', 'c. finding problems or issues that reduce the productivity.')], key: 0 }
    ] };
  return { S };
})();
