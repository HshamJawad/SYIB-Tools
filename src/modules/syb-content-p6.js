/* SYB content – Phase 6: Part XIII Starting the Business (English manual pp. 101–105) and the Business Plan booklet section
   (Executive summary and section 1, English booklet ILO 2015). The Arabic text is a PRELIMINARY translation from the English
   (the Arabic edition extract has no matching section 11 text), flagged in each part. Activities: syb-activities-p6.js (33–35). */
(() => {
  const B = (ar, en) => ({ ar, en });
  const C = window.SIYB_SYB_CONTENT = window.SIYB_SYB_CONTENT || {};
  const note = B('ملاحظة: النص العربي لهذا الجزء ترجمة أولية من الإنجليزية تحتاج إلى مراجعة لغوية.', 'Note: the Arabic text of this part is a preliminary translation from the English and needs a language review.');
  C.p13 = { blocks: [
    { t: 'appnote', x: note },
    { t: 'h2', title: B('1. هل أنت جاهز لبدء مشروعك؟', '1. Are you ready to start your business?') },
    { t: 'p', x: B('يساعدك هذا الجزء على تقييم خططك واستعداداتك لمشروعك الجديد. وبعد ذلك يحين وقت القرار: هل تبدأ مشروعك الخاص أم لا. مرّ على أسئلة قائمة التحقق وضع علامة «نعم» أو «لا» لكل سؤال. وإذا لم تكن متأكداً من الإجابة فاختر «لا».', 'This part will help you to evaluate your plans and preparations for your new business. After that, it is time to decide whether or not you should start your own business. Go through the questions in the checklist. Tick either “YES” or “NO” for each question. If you are not sure about the answer, tick NO.') },
    { t: 'act', n: 33 },
    { t: 'h2', title: B('2. أبدأ أم لا؟', '2. Start or not?') },
    { t: 'p', x: B('بعد أن تجيب عن كل الأسئلة وتعدّ إجابات «نعم» و«لا»، انظر إلى الجدول التالي، فهو يساعدك على تقييم مدى فعالية استعداداتك لبدء مشروعك.', 'When you have answered all the questions and counted the number of “YES” and “NO” answers, look at the table below. It will help you to assess the efficacy of the preparations you have made to start your business.') },
    { t: 'tbl', cap: B('تفسير عدد إجابات «نعم»', 'Number of “YES” answers'), head: [B('عدد إجابات «نعم»', 'Number of “YES” answers'), B('التفسير', 'Meaning')], rows: [
      [B('24', '24'), B('أنت مستعد جيداً وربما عليك المضي في بدء مشروعك.', 'You are well prepared and should probably go ahead and start your business.')],
      [B('11–22', '11-22'), B('عليك تحليل أسباب إجابتك بـ«لا» عن بعض الأسئلة وتحديد ما يجب فعله لتتمكن من الإجابة بـ«نعم» عن كل الأسئلة بصدق وارتياح.', 'You should analyze the reasons that you answered “NO” to some questions and decide what you need to do so that you can honestly and comfortably answer ‘YES’ to all the questions.')],
      [B('0–10', '0-10'), B('سيكون بدء مشروعك الجديد محفوفاً بالمخاطر. عليك العودة والبدء من أول خطة المشروع، وربما تحتاج إلى تغيير فكرة مشروعك.', 'It would be very risky to start your new business. You should go back and start from the beginning of your Business Plan. Maybe you need to change your business idea.')]] },
    { t: 'note', x: B('الجدول المطبوع في الدليل الإنجليزي يذكر الفئات 24 و11–22 و0–10 ولا يذكر النتيجة 23؛ تُعامل هنا ضمن الفئة الوسطى، ويلزم التحقق من النسخة المطبوعة.', 'The printed English table lists 24, 11-22 and 0-10 and does not list a score of 23; it is treated here as the middle band and should be checked against the printed manual.') },
    { t: 'p', x: B('إذا بقيت استعدادات لم تُنجز أو قضايا لم تُدرس جيداً فعليك العودة إلى خطة مشروعك وحلّها. فإذا بدأت مشروعك دون الاستعدادات اللازمة ازداد خطر الفشل.', 'If there are still preparations which have not been made and issues that are not properly thought through, you should go back and work on your Business Plan to resolve them. If you start your business without the necessary preparations, you will increase the risk of failure.') },
    { t: 'h2', title: B('3. هل تحتاج إلى معلومات أخرى لإكمال خطة مشروعك؟', '3. Do you need more information to complete your Business Plan?') },
    { t: 'p', x: B('بحسب نتيجتك قد تحتاج إلى تنمية معرفتك بإدارة الأعمال لإعداد خطة مشروعك، وقد تحتاج إلى معلومات إضافية. استشر أصحاب الأعمال من حولك. فكّر في المعلومات التي قد تحتاجها واملأ الخطة التنفيذية في الصفحة التالية.', 'Depending on your score, you may need to develop more knowledge of business management to do your Business Plan for which you may need more information. Consult business people around you. Think about what information you might need and fill in the Action Plan on the next page.') },
    { t: 'h2', title: B('4. عرض خطة المشروع والدفاع عنها', '4. Presenting and defending your Business Plan') },
    { t: 'p', x: B('بعد أن تكمل خطة مشروعك قد تحتاج إلى عرضها على شركاء محتملين وممولين وجهات معنية أخرى والدفاع عن منطلقاتها وجدواها. والهدف الرئيسي من العرض أن تقيّم الجهات المهتمة ما إذا كنت قد فكرت في كل الاحتمالات عند تنفيذ فكرة مشروعك، ويتيح لها أن تسألك وتسمع إجاباتك لتقرر بنفسها هل تفهم مفهوم مشروعك حقاً وتثق بنجاحه. وستساعدك النصائح التالية على الاستعداد:', 'Once you have completed your Business Plan, you may need to present it to potential partners, financiers and other relevant stakeholders and to defend the premise and viability of the plans for your business idea. The main objective of a Business Plan presentation is for the interested stakeholders to assess whether you have considered every eventuality in the implementation of your business idea. It also allows the stakeholders an opportunity to question your ideas and to listen to your answers so that they can decide for themselves if you truly understand your business concept and have confidence in its success. The following tips will help you to prepare for your presentation:') },
    { t: 'ul', items: [
      B('اعرف جمهورك: للشركاء والممولين والجهات المعنية مصالح تجارية يحمونها. استعد بمعلومات كافية عن توقعاتهم ومواقفهم ومعرفتهم.', 'Know your audience: Partners, financiers and other stakeholders have their own business interests to protect. You need to prepare with adequate information about their expectations, attitudes and knowledge.'),
      B('تأكد من أن المعلومات التي أعددتها دقيقة وجيدة النوعية.', 'Ensure that the information you have prepared is both accurate and good quality.'),
      B('اجعل شروحاتك بسيطة وقصيرة وممتعة.', 'Keep your explanations simple, short and interesting.'),
      B('جهّز وسائل إيضاح بصرية لتأكيد نقطة ما، لكن لا تبالغ في استخدامها.', 'Be prepared with visual aids that can be used to emphasize a point, but do not over use them.'),
      B('استعد للإجابة عن الأسئلة، وافهم أسئلتهم دليلاً على اهتمامهم بفكرة مشروعك. ويجب أن تتحمل خطة مشروعك التدقيق.', 'Be prepared to answer questions. Interpret their questions as an indication of interest in your business idea. Your Business Plan should be able to withstand scrutiny.'),
      B('إذا لم تكن متأكداً من جواب سؤال فلا تخف أن تقول «لا أعرف»، ووعد بالرد عليهم بجواب عند الاقتضاء.', 'If you are not sure of an answer to a question, do not be afraid to say “I do not know”. If it is appropriate, promise to get back them with an answer.')] },
    { t: 'h2', title: B('5. الخطة التنفيذية لبدء مشروعك', '5. Action Plan for starting your business') },
    { t: 'p', x: B('عندما تجيب بثقة بـ«نعم» عن كل أسئلة القسم السابق يحين وقت المباشرة الفعلية بالمشروع. استخدم الخطة التنفيذية في كتيّب خطة المشروع لتنظيم نفسك: اكتب تحت كل عنوان ما عليك فعله ومن يجب أن تتصل به ومتى ستفعله. واستخدم خطة مشروعك قدر الإمكان قائمة تحقق، وتحقق بانتظام من أنك ما زلت على المسار.', 'When you have confidently answered yes to all the questions in the previous section, it is time to go ahead and actually start the business. Use the Action Plan in the Business Plan booklet to organize yourself. Fill in everything you need to do under each heading, who you should contact and when you will do it. Use your Business Plan as often as possible as a checklist and check regularly whether you are still on track.') },
    { t: 'act', n: 34 }
  ] };

  C.bp = { blocks: [
    { t: 'appnote', x: B('ملاحظة: تسميات هذا القسم من كتيّب خطة المشروع الإنجليزي (ILO 2015) وترجمتها العربية أولية. ما تكتبه هنا يُحفظ على هذا الجهاز فقط، وتُملأ أقسام الكتيّب الأخرى من خلال أنشطة الأجزاء المقابلة.', 'Note: the labels of this section follow the English Business Plan booklet (ILO 2015); the Arabic translation is preliminary. What you write here is saved on this device only, and the other booklet sections are filled in through the activities of the matching parts.') },
    { t: 'h2', title: B('الملخص التنفيذي', 'Executive summary') },
    { t: 'p', x: B('الملخص التنفيذي صفحة واحدة تلخّص مشروعك في بداية خطة المشروع. عبّئ بياناته بعد أن تنتهي من بقية أقسام الخطة.', 'The executive summary is one page at the start of the Business Plan that sums up your business. Fill it in once you have worked through the other sections.') },
    { t: 'act', n: 35 },
    { t: 'h2', title: B('فهرس أقسام الكتيّب ومكان تعبئتها', 'Booklet sections and where they are filled in') },
    { t: 'tbl', cap: B('أقسام كتيّب خطة المشروع', 'Business Plan booklet sections'), head: [B('قسم الكتيّب', 'Booklet section'), B('يُعبَّأ في', 'Filled in at')], rows: [
      [B('الملخص التنفيذي', 'Executive summary'), B('هذه الصفحة (النشاط 35)', 'This page (Activity 35)')],
      [B('1. فكرة المشروع', '1. Business idea'), B('الجزء I، النشاط 4', 'Part I, Activity 4')],
      [B('2.1–2.8 بحث السوق وخطة التسويق، 3. تقدير المبيعات', '2.1–2.8 Market research and Marketing Plan, 3. Sales estimation'), B('الجزء IV، الأنشطة 5–17', 'Part IV, Activities 5–17')],
      [B('4.1–4.2 الهيكل التنظيمي والعاملون وتكاليفهم', '4.1–4.2 Organization structure, Staff requirements and costs'), B('الجزءان V وVI، الأنشطة 18–20', 'Parts V and VI, Activities 18–20')],
      [B('5.1–5.2 الشكل القانوني والمسؤوليات القانونية والتأمين', '5.1–5.2 Legal form, Legal responsibilities and insurance'), B('الجزء VI، النشاطان 19 و21', 'Part VI, Activities 19 and 21')],
      [B('6.1–6.6 احتساب التكلفة', '6.1–6.6 Costing forms'), B('الجزء IX، النشاطان 24 و25', 'Part IX, Activities 24 and 25')],
      [B('7.1–7.4 خطط المبيعات والتكاليف والأرباح والتدفق النقدي', '7.1–7.4 Sales, Cost, Profit and Cash Flow Plans'), B('الجزء X، النشاطان 26 و27', 'Part X, Activities 26 and 27')],
      [B('8. رأس المال اللازم للبدء', '8. Required start-up capital'), B('الجزء XI، النشاط 30', 'Part XI, Activity 30')],
      [B('9.1–9.2 مصادر رأس المال وجدول سداد القرض', '9.1–9.2 Sources of start-up capital, Loan repayment schedule'), B('الجزء XII، النشاط 32', 'Part XII, Activity 32')]] },
    { t: 'note', x: B('لطباعة الكتيّب كاملاً أو حفظه بصيغة PDF افتح صفحة «خطة المشروع المجمّعة» من القائمة.', 'To print the whole booklet or save it as a PDF, open the “Compiled Business Plan” page from the menu.') }
  ] };
})();
