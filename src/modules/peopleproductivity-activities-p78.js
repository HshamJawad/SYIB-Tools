/* IYB People and Productivity – Activities 34–42 (Parts VII–VIII). English wording: ILO 2015 (printed pp. 66–79; answers pp. 72, 81; PDF = printed + 11).
   Arabic: PRELIMINARY translation. Printed model answers exist only for Activities 37 (p. 72), 39 and 41 (p. 81).
   Privacy reminders ({t:'privacy'}) are application text, not manual text. Extends window.SIYB_PP_ACTIVITIES.A. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = (window.SIYB_PP_ACTIVITIES = window.SIYB_PP_ACTIVITIES || { A: {} }).A;
  const fld = (id, rows) => ({ t: 'field', id, rows });
  const p = (ar, en) => ({ t: 'p', x: B(ar, en) });
  const priv = { t: 'privacy' };

  A[34] = { n: 34, part: 'p7', ref: [66, 77], answerRef: null, blocks: [p('ما قيم مشروعك وكيف تبلغها لعاملك؟', 'What are your business values and how do you communicate them to your workers?'), fld('a34.q1', 5)] };
  A[35] = { n: 35, part: 'p7', ref: [67, 78], answerRef: null, blocks: [
    p('ضع مدونة سلوك من قيم المشروع التي حددتها في النشاط السابق.', 'Create a code of conduct from the business values that you have defined in the previous activity.'),
    { t: 'ul', head: B('فيما يلي أمثلة على مدونة السلوك:', 'Here are examples of the code of conduct:'), items: [
      B('يُعامل جميع الناس بالقدر نفسه من الاحترام، بصرف النظر عن عرقهم ودينهم وثقافتهم. ولن يُتسامح مع التمييز والتحرش بأي شكل.', 'All people are treated with the same amount of respect, regardless of their race, religion and culture. Discrimination and harassment in any form will not be tolerated.'),
      B('الابتكار والإبداع مشجَّعان. لا تنتقد أفكار أحد.', 'Innovation and creativity are encouraged. Do not criticize anybody’s ideas.'),
      B('القاعدة الأولى: الزبون دائماً على حق.', 'Rule number one: Customers are always right.'),
      B('كل ما نفعله ينبغي أن يؤدي إلى هدف زيادة الإنتاجية.', 'Everything we do should lead to the goal of increasing productivity.'),
      B('الهدر عدونا. والمحافظة صديقتنا.', 'Waste is our enemy. Conservation is our friend.')] },
    fld('a35.q1', 6)] };
  A[36] = { n: 36, part: 'p7', ref: [68, 79], answerRef: null, blocks: [p('راجع جميع الأنشطة في مشروعك. هل يوجد تمييز؟ وكيف يمكنك معالجته؟', 'Review all the activities in your business. Is there discrimination? How can you remedy it?'), priv, fld('a36.q1', 5)] };
  A[37] = { n: 37, part: 'p7', ref: [70, 81], answerRef: [72, 83], blocks: [
    p('يوجد خلاف بين عامل ذي خبرة لكنه بطيء وعامل جديد لكنه أنشط في مكان عملك. ماذا ستفعل لإدارة هذا الخلاف؟', 'There is a conflict between an experienced, but slow worker and a new, but more active worker in your workplace. What would you do to manage this conflict?'), fld('a37.q1', 5)], answer: [
    p('يمكنك إدارة الخلاف باتخاذ الخطوات التالية:', 'You can manage the conflict by taking the following steps:'),
    { t: 'ol', items: [
      B('الإصغاء بعناية إلى تفسير كل طرف', 'Listen carefully to the explanation from each side'),
      B('تحليل مزايا كل طرف وعيوبه', 'Analyse the advantages and disadvantages of each side'),
      B('التحدث إلى الطرفين المتخاصمين حول كيفية العمل معاً بحيث تعوّض مزايا أحد الطرفين عيوب الآخر. فمثلاً الخبرة ميزة للعامل الأكبر سناً، بينما الحماس والاندفاع ميزة للموظف الأصغر. وإذا استطاعا العمل معاً فستتحول مزاياهما المشتركة إلى إنتاجية أعلى.', 'Talk to the conflicting parties about how to work together so that the advantages of one side can compensate for the disadvantages of the other. For example, experience is an advantage of the older worker, while enthusiasm and drive is an advantage of the younger employee. If they can work together, their mutual advantages will translate into higher productivity.'),
      B('المتابعة للتأكد من عدم تكرار الخلاف', 'Follow up to make sure that conflict does not reoccur')] }] };
  A[38] = { n: 38, part: 'p7', ref: [70, 81], answerRef: null, blocks: [p('هل حدث خلاف في مكان عملك من قبل؟ كيف حللته؟ وهل كان العاملون راضين عن الحل؟', 'Has conflict ever occurred at your workplace? How did you solve it? Were the workers happy with the solution?'), priv, fld('a38.q1', 5)] };
  A[39] = { n: 39, part: 'p8', ref: [75, 86], answerRef: [81, 92], blocks: [p('ما الأسباب الخمسة الأكثر شيوعاً التي تجعل الموظف متعثراً في رأيك؟', 'What do you think are the five most common reasons that an employee is troubled?'), fld('a39.q1', 5)], answer: [
    p('أسباب تعثر الموظفين:', 'The reasons for troubled employees:'),
    { t: 'ul', items: [B('مشكلات مالية', 'Financial problems'), B('مشكلات عاطفية، اكتئاب', 'Emotional problems, depression'), B('إدمان المخدرات أو الكحول', 'Drug or alcohol addiction'), B('مشكلات صحية', 'Health problems'), B('مشكلات عائلية، زيجات أو شراكات غير سعيدة', 'Family problems, unhappy marriages or partnerships')] }] };
  A[40] = { n: 40, part: 'p8', ref: [76, 87], answerRef: null, blocks: [
    p('لقد تعرفت على العلامات. لديك موظف متعثر. فكيف تتعامل مع المشكلة بحيث يحل موظفك مشكلاته ولا يتأثر مشروعك وإنتاجيتك؟', 'You have recognized the signs. You have a troubled employee. So how do you deal with the problem in such a way that your employee resolves the problems and your business and productivity are not affected?'), priv, fld('a40.q1', 6)] };
  A[41] = { n: 41, part: 'p8', ref: [77, 88], answerRef: [81, 92], blocks: [
    p('تخبر الموظفة المتزوجة حديثاً في Hair and Beauty Salon صاحبة الصالون بأن زوجها يضربها بانتظام عندما يعود إلى المنزل مخموراً. وهي لا تريد اللجوء إلى الشرطة لأنها تعتقد أن ذلك سيزيد الأمر سوءاً. وفي الوقت نفسه، يتأثر أداؤها الوظيفي فلا تنجز مهامها في الوقت المحدد ولا تستطيع التركيز. وصاحبة Hair and Beauty Salon قلقة على صحة موظفتها ومهتمة أيضاً بأنها قد تتعرض لحادث إن لم تركز في عملها.', 'The newly married employee of Hair and Beauty Salon tells the owner that she is regularly beaten by her husband when he comes home drunk. She doesn’t want to go to the police as she thinks this will make it worse. Meanwhile, her job performance is suffering, she does not complete her assignments on time and she cannot concentrate. The owner of Hair and Beauty Salon is worried about the health of her employee and also concerned that she may have an accident if she does not concentrate on her job.'),
    p('بماذا تنصح صاحبة Hair and Beauty Salon أن تفعل؟', 'What would you advise the owner of Hair and Beauty Salon to do?'), priv, fld('a41.q1', 6)], answer: [
    p('التعامل مع المشكلات:', 'Dealing with problems:'),
    { t: 'ul', items: [
      B('ينبغي أن تعبّر صاحبة العمل عن قلقها على سلامة الموظفة. وأن تكون منفتحة للإصغاء إلى مشكلات الموظفة وأن توضح أن دورها محاولة المساعدة لا الحكم.', 'The owner should communicate her concern for the employee’s safety. She should be open to listening to the employee’s problems and be clear that her role is to try to help and not to judge.'),
      B('ينبغي أن تحاول صاحبة العمل حمل الموظفة على التوجه إلى خدمة إرشاد و/أو إلى جهة إنفاذ القانون المعنية بالعنف الأسري لطلب المساعدة، وأن تشجعها أيضاً على التركيز على العمل والزبائن.', 'The owner should try to get the employee to go to a counselling service and/or to the law enforcement agency for domestic violence to seek help, and also encourage her to concentrate on the work and the customers.')] }] };
  A[42] = { n: 42, part: 'p8', ref: [79, 90], answerRef: null, blocks: [
    p('ربما مررت بتجربة موظف متعثر، أو ربما لديك حالياً واحد في مشروعك. ماذا فعلت في الماضي أو ماذا تنوي أن تفعل الآن؟', 'You have probably experienced a troubled employee, or perhaps you currently have one employed in your business. What did you do in the past or what do you intend to do now?'), priv, fld('a42.q1', 6)] };
})();
