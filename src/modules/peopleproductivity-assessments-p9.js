/* IYB People and Productivity – Assessment 9 (Part IX). English: ILO 2015 (printed p. 93, PDF 104; key p. 103, PDF 114). Arabic: PRELIMINARY translation.
   Printed key: Assessment 9 = 1 c, 2 a, 3 b. No pass mark, score or certificate is defined by the manual and none is invented. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const S = (window.SIYB_PP_ASSESSMENTS = window.SIYB_PP_ASSESSMENTS || { S: {} }).S;
  const q = (stem, opts, key) => ({ stem, o: opts.map((o, i) => B('أبج'[i] + '. ' + o[0], 'abc'[i] + '. ' + o[1])), key });
  S[9] = { n: 9, part: 'p9', ref: [93, 104], keyRef: [103, 114], title: B('الجزء التاسع – ما الإجابة الصحيحة؟', 'Part IX – Which one is correct?'),
    intro: B('أنهيت للتو الجزء التاسع من هذا الدليل. أنجز التمرين أدناه لتتحقق من فهمك. أنهِ التمرين قبل مقارنة إجاباتك بتلك الواردة في الصفحة 103.', 'You have just completed Part IX of this manual. Do the exercise below to check your understanding. Finish the exercise before comparing your answers with those on page 103.'),
    instr: B('ما الإجابة الصحيحة؟ ضع دائرة حول النهاية الصحيحة أو الأفضل لكل جملة.', 'Which one is correct? Circle the correct or best ending for each sentence.'),
    q: [
      q(B('1. للحفاظ على علاقة جيدة مع الموردين ينبغي أن…', '1. To maintain a good relationship with suppliers, you should…'), [['تتصل بهم كل يوم.', 'contact them every day.'], ['تزورهم بانتظام.', 'visit them regularly.'], ['تدفع لهم في الوقت المحدد.', 'pay them on time.']], 2),
      q(B('2. يمكن أن يكون المشروع جاراً جيداً من خلال…', '2. A business can be a good neighbour by…'), [['العناية بتقليل الهدر والتخلص منه بمسؤولية.', 'taking care to minimize waste and to dispose of it responsibly.'], ['إلقاء التحية دائماً على الناس.', 'always greeting people.'], ['تقديم الهدايا في الأعياد.', 'giving gifts on holidays.']], 0),
      q(B('3. العلاقات الجيدة مع المنافسين مهمة لأن…', '3. Good relations with competitors are important because…'), [['وإلا فلن يهتموا ببيع بضائعهم لك.', 'otherwise they will not be interested in selling their goods to you.'], ['يمكنكم مساعدة بعضكم بعضاً والتعلم من بعضكم.', 'you can help and learn from each other.'], ['سيرغبون في مشاركتك السوق.', 'they would want to share the market with you.']], 1)
    ] };
})();
