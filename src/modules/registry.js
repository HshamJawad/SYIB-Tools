/* SIYB Tools module registry.
   Each module registers: id, order (sidebar position), icon, title {ar,en}, the app modes it owns, and either
   - `navTemplate` + `defaultMode` (modules handled by the shell: Business Costing / Training), or
   - `external` { global, scripts, rootSelector, bodyClass, badge, defaultSection } for lazy-loaded modules that expose
     window[global].mount(host) / .open(sectionId) and build their own sub-menu into [data-nav-group="<mode>"].
   To add a future module: add a register() call (and its files to service-worker.js). */
(() => {
  'use strict';
  const modules = [];
  // Sidebar groups: modules with `group: '<id>'` are shown together under one heading (their own sub-menus are unchanged).
  const groups = { iyb: { icon: '▣', title: { ar: 'حسّن مشروعك (IYB)', en: 'Improve Your Business (IYB)' }, desc: { ar: 'أدوات إدارة المشروع القائم: التكاليف والمشتريات والمخزون والتسويق.', en: 'Tools for running an existing business: costs, purchasing and stock, marketing.' } } };
  const registry = {
    register(def) { modules.push(def); modules.sort((a, b) => a.order - b.order); },
    list() { return modules.slice(); },
    group(id) { return groups[id] || null; },
    get(id) { return modules.find((m) => m.id === id) || null; },
    byMode(mode) { return modules.find((m) => m.modes.includes(mode)) || null; }
  };

  registry.register({
    id: 'gyb', order: 1, icon: '✦',
    desc: { ar: 'أنشطة وتمارين لتوليد فكرة مشروعك وتقييمها واختيار الأنسب.', en: 'Activities and exercises to generate, assess and choose your business idea.' },
    title: { ar: 'توليد فكرة مشروعك (GYB)', en: 'Generate Your Business Idea (GYB)' },
    modes: ['gyb'],
    external: {
      global: 'SIYBGyb', rootSelector: '#gybRoot', bodyClass: 'mode-gyb', badge: 'GYB', defaultSection: 'home',
      scripts: ['src/modules/gyb-store.js', 'src/modules/gyb-data.js', 'src/modules/gyb.js']
    }
  });
  registry.register({
    id: 'syb', order: 1.5, icon: '➜',
    desc: { ar: 'ثلاثة عشر قسماً: تقييم جاهزيتك وخطة المشروع وفكرة مشروعك والتسويق والموظفين والتكاليف والتخطيط المالي ورأس المال والخطة التنفيذية للبدء.', en: 'Thirteen parts: assess your readiness, the Business Plan, your business idea, marketing, staff, costing, financial planning, capital and the Action Plan for starting.' },
    title: { ar: 'ابدأ مشروعك (SYB)', en: 'Start Your Business (SYB)' },
    modes: ['syb'],
    external: {
      global: 'SIYBSyb', rootSelector: '#sybRoot', bodyClass: 'mode-syb', badge: 'SYB', defaultSection: 'home',
      scripts: ['src/modules/syb-store.js', 'src/modules/syb-data.js', 'src/modules/syb-content-p1.js', 'src/modules/syb-content-p2.js', 'src/modules/syb-content-p3.js', 'src/modules/syb-content-p4.js', 'src/modules/syb-content-p5.js', 'src/modules/syb-content-p6.js', 'src/modules/syb-activities-p1.js', 'src/modules/syb-activities-p2.js', 'src/modules/syb-activities-p3.js', 'src/modules/syb-activities-p4.js', 'src/modules/syb-activities-p5.js', 'src/modules/syb-activities-p6.js', 'src/modules/syb.js']
    }
  });
  registry.register({
    id: 'costing', order: 2, icon: '▦', group: 'iyb',
    desc: { ar: 'أدوات وأمثلة لاحتساب تكاليف مشروعك، وتمارين تطبيقية على خطوات الاحتساب.', en: 'Tools and examples to calculate your business costs, with practical exercises.' },
    title: { ar: 'احتساب التكاليف', en: 'Cost Calculation' },
    modes: ['business', 'training'], defaultMode: 'business', navTemplate: 'tplCostingNav'
  });
  registry.register({
    id: 'stock', order: 3, icon: '▤', group: 'iyb',
    desc: { ar: 'خطوات الشراء وبطاقات المخزون والجرد وإدارة علاقات المزوّدين، مع أنشطة وتمارين.', en: 'Purchasing steps, stock cards, stocktaking and supplier relations, with activities.' },
    title: { ar: 'المشتريات والمخزون', en: 'Purchasing & Stock' },
    modes: ['stock'],
    external: {
      global: 'SIYBStock', rootSelector: '#psRoot', bodyClass: 'mode-stock', badge: 'PS', defaultSection: 'home',
      scripts: ['src/modules/purchasing-stock-data.js', 'src/modules/purchasing-stock.js']
    }
  });
  registry.register({
    id: 'marketing', order: 4, icon: '◉', group: 'iyb',
    desc: { ar: 'البطاقات الثماني للتسويق: السوق والمنافسون والمنتج والسعر والترويج وخطة التسويق.', en: 'The eight marketing cards: market, competitors, product, price, promotion and plan.' },
    title: { ar: 'التسويق', en: 'Marketing' },
    modes: ['marketing'],
    external: {
      global: 'SIYBMarketing', rootSelector: '#mkRoot', bodyClass: 'mode-marketing', badge: 'MK', defaultSection: 'home',
      scripts: ['src/modules/marketing-store.js', 'src/modules/marketing-data.js', 'src/modules/marketing-content-a.js', 'src/modules/marketing-content-b.js', 'src/modules/marketing-content-c.js', 'src/modules/marketing-content-d.js', 'src/modules/marketing-assess-a.js', 'src/modules/marketing-assess-b.js', 'src/modules/marketing-card8.js', 'src/modules/marketing-glossary.js', 'src/modules/marketing.js']
    }
  });

  registry.register({
    id: 'planning', order: 5, icon: '▨', group: 'iyb',
    desc: { ar: 'خمسة أجزاء وخمس خطط: التحليل والتوقع والمخاطر والمبيعات والإنتاج والأرباح والتدفق النقدي والقروض.', en: 'Five parts and five plans: analysis, forecasting, risk, sales, production, profit, cash flow and loans.' },
    title: { ar: 'التخطيط لمشروعك', en: 'Planning for Your Business' },
    modes: ['planning'],
    external: {
      global: 'SIYBPlanning', rootSelector: '#pypRoot', bodyClass: 'mode-planning', badge: 'PL', defaultSection: 'home',
      scripts: ['src/modules/planning-store.js', 'src/modules/planning-data.js', 'src/modules/planning-calc.js', 'src/modules/planning-assess.js', 'src/modules/planning-content-a.js', 'src/modules/planning-content-b.js', 'src/modules/planning-content-c.js', 'src/modules/planning-content-d.js', 'src/modules/planning-content-e.js', 'src/modules/planning-content-f.js', 'src/modules/planning-content-g.js', 'src/modules/planning-learn.js', 'src/modules/planning-plans.js', 'src/modules/planning-cases.js', 'src/modules/planning.js']
    }
  });

  registry.register({
    id: 'recordkeeping', order: 6, icon: '▦', group: 'iyb',
    desc: { ar: 'ثلاثة أجزاء: مسك سجلات المشروع، ونظام مبسط للسجلات، واستخدام السجلات لتحسين المشروع.', en: 'Three parts: keeping business records, a simple system of records, and using records to improve your business.' },
    title: { ar: 'مسك السجلات', en: 'Record Keeping' },
    modes: ['recordkeeping'],
    external: {
      global: 'SIYBRecordKeeping', rootSelector: '#rkRoot', bodyClass: 'mode-recordkeeping', badge: 'RK', defaultSection: 'home',
      scripts: ['src/modules/recordkeeping-store.js', 'src/modules/recordkeeping-data.js', 'src/modules/recordkeeping-content-intro.js', 'src/modules/recordkeeping-content-part1.js', 'src/modules/recordkeeping-content-part2.js', 'src/modules/recordkeeping-content-part3.js', 'src/modules/recordkeeping-assessments.js', 'src/modules/recordkeeping-activities.js', 'src/modules/recordkeeping-forms.js', 'src/modules/recordkeeping-books.js', 'src/modules/recordkeeping-analysis.js', 'src/modules/recordkeeping-practice-data.js', 'src/modules/recordkeeping-practice.js', 'src/modules/recordkeeping-printforms.js', 'src/modules/recordkeeping-datareport.js', 'src/modules/recordkeeping.js']
    }
  });

  registry.register({
    id: 'peopleproductivity', order: 7, icon: '✦', group: 'iyb',
    desc: { ar: 'تسعة أجزاء: ربط العاملين بالإنتاجية، والتأثير فيها، والتخطيط، والتوظيف، وتشجيع العاملين، ومكان العمل وثقافته، وإدارة مشكلات العاملين، والعلاقات التجارية.', en: 'Nine parts: linking people and productivity, influencing productivity, planning, recruiting, encouraging staff, the workplace and its culture, managing employee complexities, and business relations.' },
    title: { ar: 'العاملون والإنتاجية', en: 'People and Productivity' },
    modes: ['peopleproductivity'],
    external: {
      global: 'SIYBPeopleProductivity', rootSelector: '#ppRoot', bodyClass: 'mode-peopleproductivity', badge: 'PP', defaultSection: 'home',
      scripts: ['src/modules/peopleproductivity-store.js', 'src/modules/peopleproductivity-data.js', 'src/modules/peopleproductivity-content-intro.js', 'src/modules/peopleproductivity-content-part1.js', 'src/modules/peopleproductivity-content-part2.js', 'src/modules/peopleproductivity-activities.js', 'src/modules/peopleproductivity-assessments.js', 'src/modules/peopleproductivity-content-part3.js', 'src/modules/peopleproductivity-content-part4.js', 'src/modules/peopleproductivity-activities-p34.js', 'src/modules/peopleproductivity-assessments-p34.js', 'src/modules/peopleproductivity-content-part5.js', 'src/modules/peopleproductivity-content-part6.js', 'src/modules/peopleproductivity-activities-p56.js', 'src/modules/peopleproductivity-assessments-p56.js', 'src/modules/peopleproductivity-content-part7.js', 'src/modules/peopleproductivity-content-part8.js', 'src/modules/peopleproductivity-activities-p78.js', 'src/modules/peopleproductivity-assessments-p78.js', 'src/modules/peopleproductivity-content-part9.js', 'src/modules/peopleproductivity-content-end.js', 'src/modules/peopleproductivity-activities-p9.js', 'src/modules/peopleproductivity-assessments-p9.js', 'src/modules/peopleproductivity.js']
    }
  });

  registry.register({
    id: 'eyb', order: 8, icon: '⇱',
    desc: { ar: 'استراتيجية نمو لمشروعك القائم: الرؤية والأهداف ومقاييس الأداء، ثم إمكانات النمو وخيارات الاستراتيجية وخريطة الاستراتيجية ونظام المتابعة.', en: 'A growth strategy for your existing business: vision, objectives and performance measures, then growth potential, strategy options, a strategy map and a control system.' },
    title: { ar: 'وسّع عملك (EYB)', en: 'Expand Your Business (EYB)' },
    modes: ['eyb'],
    external: {
      global: 'SIYBEyb', rootSelector: '#eybRoot', bodyClass: 'mode-eyb', badge: 'EYB', defaultSection: 'home',
      scripts: ['src/modules/eyb-store.js', 'src/modules/eyb-data.js', 'src/modules/eyb-content-p1.js', 'src/modules/eyb-content-p2.js', 'src/modules/eyb-content-p3.js', 'src/modules/eyb-content-p4.js', 'src/modules/eyb-content-p5.js', 'src/modules/eyb-content-p6.js', 'src/modules/eyb-activities-p1.js', 'src/modules/eyb-activities-p2.js', 'src/modules/eyb-activities-p3.js', 'src/modules/eyb-activities-p4.js', 'src/modules/eyb-activities-p5.js', 'src/modules/eyb-activities-p6.js', 'src/modules/eyb.js']
    }
  });

  registry.register({
    id: 'help', order: 99, icon: '?',
    desc: { ar: 'معلومات مشتركة عن الأداة: المصدر والترخيص، وبطاقات أخرى لاحقاً.', en: 'Shared information about the tool: source and licence, with more cards to come.' },
    title: { ar: 'المساعدة', en: 'Help' },
    modes: ['help'],
    external: { global: 'SIYBHelp', rootSelector: '#helpRoot', bodyClass: 'mode-help', badge: '?', defaultSection: 'sources', scripts: ['src/modules/help.js'] }
  });

  window.SIYBModules = registry;
})();
