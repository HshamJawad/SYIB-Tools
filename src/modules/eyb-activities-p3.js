/* EYB activities – Phase 3: Exercises 16–17 (Chapter 3). Learner entries only; wording written for this application; Arabic preliminary. */
(() => {
  const B = (ar, en) => ({ ar, en });
  const A = window.SIYB_EYB_ACTIVITIES.A;
  A[16] = { label: B('التمرين 16: مصفوفة استراتيجيات النمو لمشروعي', 'Exercise 16: My growth strategy matrix'), parts: [
    { w: 'p', x: B('انطلق من الميزة التنافسية لمشروعك واكتب في كل خانة فكرة نمو ممكنة تجمع بين الاتجاه (الأعمدة) والدفع (الصفوف). يمكنك ترك خانات فارغة.', 'Take the competitive advantage of your business as a starting point and write in each cell a possible growth idea combining the direction (columns) and the thrust (rows). You may leave cells empty.') },
    { w: 'mat', base: 'activities.e16.m', cap: B('مصفوفة استراتيجيات النمو', 'Growth strategy matrix'), rows: [B('التكلفة', 'Cost'), B('التمييز', 'Differentiation'), B('التركيز', 'Focus')], cols: [B('اختراق السوق', 'Market penetration'), B('تطوير السوق', 'Market development'), B('تطوير المنتج', 'Product development'), B('تنويع المنتجات', 'Product diversification')] }] };
  A[17] = { label: B('التمرين 17: قائمتي المختصرة', 'Exercise 17: My shortlist'), parts: [
    { w: 'p', x: B('اختر من المصفوفة ثلاثة خيارات أو أربعة تبدو أنسب لميزتك التنافسية وأهدافك، واذكر لكل منها سبب اختيارها ومخاطرتها الرئيسية. ستُقيَّم هذه القائمة في الفصل 5.', 'Choose three or four options from the matrix that best fit your competitive advantage and objectives, and state why you chose each and its main risk. This list will be evaluated in Chapter 5.') },
    { w: 'grid', base: 'activities.e17.short', rows: 4, max: 6, cap: B('قائمة استراتيجيات النمو المرشّحة', 'Shortlist of candidate growth strategies'), cols: [{ h: B('الاستراتيجية (اتجاه + دفع)', 'Strategy (direction + thrust)'), k: 'area' }, { h: B('لماذا تناسب مشروعي؟', 'Why it fits my business'), k: 'area' }, { h: B('المخاطرة الرئيسية', 'Main risk'), k: 'area' }] }] };
})();
