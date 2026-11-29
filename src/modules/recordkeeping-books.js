/* IYB Record Keeping - Phase 4: the seven additional record books (Asset Register, Salary Register, Inventory Record, Detailed Cost Record,
   Loan Record, Creditors' Record, Tax Payable Record). Columns follow the English manual, pp.31-41 (Reliable Tailors examples).
   ONLY formulas the manual states are automated: depreciation per year = cost / years to be used; accumulated = per year x years used;
   remaining = cost - accumulated (p.32); Salary Register total = wages + benefits + insurance, production labour = direct + indirect (pp.34-36);
   running balances of Inventory / Loan / Creditors / Tax Payable records (pp.36-41); column totals of the Detailed Cost Record.
   NO interest, tax-rate, inventory-valuation or cost-allocation formula is assumed. Arabic is a PRELIMINARY translation.
   Stored under the module's own key: books.<id>.{seq, s (settings), rows.r<n>}. Scoped under .rk-root. */
(() => {
  'use strict';
  const store = window.SIYBRecordKeepingStore; const F = window.SIYBRKForms; if (!store || !F || !F.h) return;
  const { get, num, isObj, c100, esc, X, T, B, nextSeq, MSG, norm } = F.h;
  const { fmt, parseMoney, parseDate, validateRow, addRow, brb } = F;

  const M = {
    need: B('هذا الحقل مطلوب.', 'This field is required.'),
    money: B('أدخل مبلغاً صحيحاً (صفر أو أكثر، رقمان عشريان كحد أقصى).', 'Enter a valid amount (zero or more, at most two decimals).'),
    int: B('أدخل عدداً صحيحاً.', 'Enter a whole number.'),
    life: B('عدد السنوات يجب أن يكون من 1 إلى 99.', 'Years to be used must be from 1 to 99.'),
    used: B('السنوات المستخدمة يجب ألا تتجاوز السنوات المقدّرة للاستخدام.', 'Years used must not be more than the years to be used.'),
    either: B('أدخل الأجور/المزايا/التأمين، أو المجموع فقط، وليس كليهما.', 'Enter wages / benefits / insurance, or the total only, not both.'),
    nopay: B('أدخل مبلغاً أكبر من صفر في أحد الحقول.', 'Enter an amount greater than zero in one of the amount fields.'),
    one: B('أدخل مبلغاً في «وارد» أو في «صادر»، وليس في كليهما.', 'Enter an amount in “In” or in “Out”, not in both.'),
    any: B('أدخل مبلغاً أكبر من صفر في عمود واحد على الأقل.', 'Enter an amount greater than zero in at least one column.'),
    label: B('اكتب اسم الشهر أو الفترة.', 'Enter the month or period.'),
    dupe: B('سُجِّل هذا الشهر في السجل الأساسي من قبل. غيّر الاسم أو احذف القيد هناك أولاً.', 'This month was already recorded in the Basic Record Book. Change the name or delete that entry first.'),
    zero: B('لا مبلغ للتسجيل (المجموع صفر).', 'Nothing to record (the total is zero).')
  };
  const sel = (arr) => arr.map((a) => [a[0], B(a[1], a[2])]);
  const TXT = (k, ar, en, extra) => Object.assign({ k, l: B(ar, en), type: 'text' }, extra || {});
  const DATE = () => ({ k: 'date', l: B('التاريخ', 'Date'), type: 'date', req: 1, ph: '10/11' });
  const VOUCH = () => TXT('voucher', 'رقم المستند', 'Voucher No.');
  const DET = () => TXT('details', 'التفاصيل', 'Details', { req: 1 });
  const AMT = (k, ar, en, extra) => Object.assign({ k, l: B(ar, en), type: 'money' }, extra || {});

  /* ---------- pure engines (cents) ---------- */
  function assetCalc(rows) {
    const tot = { cost: 0, yearly: 0, acc: 0, rem: 0 };
    const lines = rows.map((r) => {
      const cost = c100(r.cost); const life = Math.max(1, r.life | 0); const used = Math.max(0, r.used | 0);
      const yearly = Math.round(cost / life); const acc = used >= life ? cost : yearly * used; const rem = cost - acc;
      tot.cost += cost; tot.yearly += yearly; tot.acc += acc; tot.rem += rem; return { row: r, yearly, acc, rem };
    });
    return { lines, tot };
  }
  const PROD = ['direct', 'indirect', 'prod'];
  const rowTotal = (r) => { const p = c100(r.wages) + c100(r.benefits) + c100(r.insurance); return p > 0 ? p : c100(r.total); };
  function salaryCalc(rows) {
    const g = { direct: 0, indirect: 0, prod: 0, nonprod: 0 };
    const lines = rows.map((r) => { const t = rowTotal(r); g[r.group] = (g[r.group] || 0) + t; return { row: r, total: t }; });
    const labour = PROD.reduce((s, k) => s + g[k], 0); const total = labour + g.nonprod;
    return { lines, g, labour, nonprod: g.nonprod, total };
  }
  function invCalc(rows, open) {
    let bal = c100(open); let tin = 0; let tout = 0;
    const lines = rows.map((r) => { const i = c100(r.in); const o = c100(r.out); bal += i - o; tin += i; tout += o; return { row: r, bal }; });
    return { lines, tin, tout, bal, open: c100(open) };
  }
  const COSTK = ['dm1', 'dm2', 'dm3', 'dl1', 'dl2', 'dl3', 'ind', 'ovh'];
  function costCalc(rows) {
    const tot = {}; COSTK.forEach((k) => { tot[k] = 0; });
    const lines = rows.map((r) => { let rt = 0; COSTK.forEach((k) => { const c = c100(r[k]); tot[k] += c; rt += c; }); return { row: r, total: rt }; });
    const prod = [1, 2, 3].map((i) => tot['dm' + i] + tot['dl' + i]);
    return { lines, tot, prod, total: COSTK.reduce((s, k) => s + tot[k], 0) };
  }
  /** ledger: rows with kind; incKind raises the balance, any other kind lowers it */
  function ledgerCalc(rows, incKind) {
    let bal = 0; let inc = 0; let dec = 0;
    const lines = rows.map((r) => { const a = c100(r.amount); if (r.kind === incKind) { bal += a; inc += a; } else { bal -= a; dec += a; } return { row: r, bal }; });
    return { lines, inc, dec, bal };
  }

  /* ---------- book specs ---------- */
  const LEDGER_COLS = (incLbl, decLbl) => [
    { l: B('التاريخ', 'Date'), v: (x) => x.row.date }, { l: B('التفاصيل', 'Details'), v: (x) => x.row.details }, { l: B('رقم المستند', 'Voucher No.'), v: (x) => x.row.voucher },
    { l: incLbl, n: 1, v: (x, s, spec) => (x.row.kind === spec.inc ? fmt(c100(x.row.amount)) : ''), t: (c) => fmt(c.inc) },
    { l: decLbl, n: 1, v: (x, s, spec) => (x.row.kind !== spec.inc ? fmt(c100(x.row.amount)) : ''), t: (c) => fmt(c.dec) },
    { l: B('الرصيد', 'Balance'), n: 1, v: (x) => fmt(x.bal, true), t: (c) => fmt(c.bal, true), strong: 1 }];
  const ledgerFields = (kinds, extra) => [DATE(), DET(), VOUCH(), { k: 'kind', l: B('نوع القيد', 'Entry type'), type: 'sel', opts: sel(kinds) }].concat(extra || []);

  const SPECS = {
    asset: {
      t: B('سجل الأصول', 'Asset Register'), cap: B('سجل الأصول', 'ASSET REGISTER'), pg: '31–34',
      intro: B('سجّل كل آلة أو معدة أو أثاث يُستخدم مدة طويلة. التكلفة دون ضريبة القيمة المضافة. الأداة تطبّق القواعد المذكورة في الدليل فقط: الإهلاك السنوي = التكلفة ÷ عدد السنوات المقدّرة؛ الإهلاك المتراكم = الإهلاك السنوي × السنوات المستخدمة؛ القيمة المتبقية = التكلفة − الإهلاك المتراكم. يُحدَّث السجل سنوياً.', 'Record every machine, piece of equipment or furniture used for a long time. Cost excludes VAT. The tool applies only the rules the manual states: depreciation per year = cost ÷ years to be used; accumulated depreciation = depreciation per year × years used; remaining value = cost − accumulated depreciation. The register is updated yearly.'),
      note: B('عدد السنوات المستخدمة تُدخله أنت ولا تحسبه الأداة من التواريخ، لأن الدليل يعدّ سنة الشراء سنة كاملة في مثال «Reliable Tailors» (ص 32) بينما تحسب إجابة النشاط 6 سنة واحدة من كانون الأول 2013 إلى كانون الأول 2014 (ص 48). عند تحديث السجل سنوياً دوّن الإهلاك السنوي كقيد واحد في «النفقات العامة» في السجل الأساسي كآخر قيد في السنة (ص 34): استخدم نوع المعاملة «إهلاك» هناك.', 'You enter the years used yourself; the tool does not work them out from dates, because the manual counts the year of purchase as a full year in the Reliable Tailors example (p. 32) while the Activity 6 answer counts one year from December 2013 to December 2014 (p. 48). When you update the register each year, write the yearly depreciation as one amount under Overhead Expenses in the Basic Record Book as the last entry of the year (p. 34): use the “Depreciation” transaction type there.'),
      set: [{ k: 'asOf', l: B('التاريخ (حتى تاريخ)', 'Date (as at)'), type: 'date', ph: '31/12/2013' }],
      fields: () => [TXT('name', 'اسم الأصل', 'Name of asset', { req: 1 }), TXT('serial', 'الرقم التسلسلي', 'Serial number'), TXT('year', 'سنة الشراء', 'Year bought', { ph: '2011' }),
        AMT('cost', 'تكلفة الشراء (دون ضريبة القيمة المضافة)', 'Cost of purchase (VAT excluded)', { req: 1, pos: 1 }),
        { k: 'life', l: B('السنوات المقدّرة للاستخدام', 'Years to be used'), type: 'int', req: 1, min: 1, max: 99, err: M.life },
        { k: 'used', l: B('السنوات المستخدمة حتى الآن', 'Years used so far'), type: 'int', req: 1, min: 0, max: 99 }],
      check: (r, e) => { if (r.life >= 1 && r.used > r.life) e.used = M.used; },
      calc: (rows) => assetCalc(rows),
      cols: [{ l: B('اسم الأصل (1)', 'Name of asset (1)'), v: (x) => x.row.name }, { l: B('الرقم التسلسلي (2)', 'Serial number (2)'), v: (x) => x.row.serial }, { l: B('سنة الشراء (3)', 'Year bought (3)'), v: (x) => x.row.year },
        { l: B('تكلفة الشراء (4)', 'Cost of purchase (4)'), n: 1, v: (x) => fmt(c100(x.row.cost)), t: (c) => fmt(c.tot.cost) }, { l: B('السنوات المقدّرة (5)', 'Years to be used (5)'), n: 1, v: (x) => String(x.row.life) },
        { l: B('الإهلاك السنوي (6)', 'Depreciation per year (6)'), n: 1, v: (x) => fmt(x.yearly), t: (c) => fmt(c.tot.yearly) }, { l: B('السنوات المستخدمة', 'Years used'), n: 1, v: (x) => String(x.row.used) },
        { l: B('الإهلاك المتراكم (7)', 'Accumulated depreciation (7)'), n: 1, v: (x) => fmt(x.acc), t: (c) => fmt(c.tot.acc) }, { l: B('القيمة المتبقية (8)', 'Remaining value (8)'), n: 1, v: (x) => fmt(x.rem), t: (c) => fmt(c.tot.rem) }],
      prev: (r) => { if (!(r.cost > 0) || !(r.life >= 1)) return ''; const c = assetCalc([r]).lines[0]; return `${X('الإهلاك السنوي: ', 'Depreciation per year: ')}<bdi>${fmt(c.yearly)}</bdi> · ${X('المتراكم: ', 'Accumulated: ')}<bdi>${fmt(c.acc)}</bdi> · ${X('المتبقي: ', 'Remaining: ')}<bdi>${fmt(c.rem)}</bdi>`; },
      post: (r) => ({ type: 'asset', base: r.cost, plusVat: 1, fields: ['date', 'voucher', 'where', 'vat'], label: B('تسجيل الشراء في السجل الأساسي', 'Record the purchase in the Basic Record Book'), details: r.name })
    },
    salary: {
      t: B('سجل الأجور', 'Salary Register'), cap: B('سجل الأجور', 'SALARY REGISTER'), pg: '34–36',
      intro: B('اكتب كل العاملين بمن فيهم أنت. الإجمالي = الأجور + المزايا + التأمين (أو أدخل الإجمالي فقط). يُسجَّل في السجل الأساسي يوم الدفع: العمالة الإنتاجية (المباشرة + غير المباشرة) في «تكاليف العمالة»، وغير الإنتاجية في «النفقات العامة». من يعمل في أكثر من وظيفة يُقسَّم أجره على بنود حسب نسبة الوقت.', 'List everyone working in the business, including yourself. Total = wages + benefits + insurance (or enter the total only). On payday write in the Basic Record Book: production labour (direct + indirect) under “Labour Costs” and non-production labour under “Overhead Expenses”. Pay of someone with more than one function is split into separate lines by the proportion of time spent.'),
      note: B('يُسجَّل أجر كل شهر في سجل مستقل: بعد تسجيل الدفع في السجل الأساسي امسح السجل أو ابدأ الشهر التالي بقيود جديدة. ما يُسجَّل في السجل الأساسي نسخة منفصلة ولا يتغيّر إذا عدّلت هذا السجل لاحقاً. الدليل يستخدم «الضمان الاجتماعي والصحي» في المثال و«المزايا والتأمين» في النموذج الفارغ؛ تعرض الأداة الأعمدة الثلاثة.', 'Each month’s pay is kept in its own register: after recording payday in the Basic Record Book, clear the register or start the next month with new entries. What is recorded in the Basic Record Book is a separate copy and does not change if you edit this register later. The manual uses “Social and Health Insurance” in the example and “Benefits and Insurance” in the blank form; the tool shows all three columns.'),
      set: [{ k: 'mode', l: B('نوع النشاط', 'Type of business'), type: 'sel', opts: sel([['multi', 'منتجات أو خدمات متعددة (مباشرة / غير مباشرة / غير إنتاجية)', 'Multiple products or services (Direct / Indirect / Non-production)'], ['single', 'منتج أو خدمة واحدة (إنتاجية / غير إنتاجية)', 'Single product or service (Production / Non-production)'], ['trade', 'تجارة (جميع العاملين غير إنتاجيين)', 'Wholesale or retail (all Non-production)']]) },
        TXT('period', 'الشهر', 'Month', { ph: 'September' })],
      groups: { multi: ['direct', 'indirect', 'nonprod'], single: ['prod', 'nonprod'], trade: ['nonprod'] },
      gl: { direct: B('عمالة مباشرة', 'Direct Labour'), indirect: B('عمالة غير مباشرة', 'Indirect Labour'), prod: B('عمالة إنتاجية', 'Production Labour'), nonprod: B('عمالة غير إنتاجية', 'Non-Production Labour') },
      fields: (s) => [TXT('name', 'الاسم والعمل', 'Name (and job)', { req: 1 }),
        { k: 'group', l: B('المجموعة', 'Group'), type: 'sel', opts: SPECS_GROUPS(s.mode), valid: ['direct', 'indirect', 'prod', 'nonprod'] },
        AMT('wages', 'الأجور', 'Wages'), AMT('benefits', 'المزايا', 'Benefits'), AMT('insurance', 'الضمان الاجتماعي والصحي / التأمين', 'Social and Health Insurance / Insurance'),
        AMT('total', 'الإجمالي فقط (إن لم تفصّل)', 'Total only (if you do not split)')],
      check: (r, e) => { const p = r.wages + r.benefits + r.insurance; if (p > 0 && r.total > 0) e.total = M.either; else if (!(p > 0) && !(r.total > 0)) e.wages = M.nopay; },
      calc: (rows) => salaryCalc(rows),
      warn: (x, c, s) => (SPECS.salary.groups[s.mode].includes(x.row.group) ? [] : [X('هذه المجموعة لا تنتمي إلى نوع النشاط المختار', 'This group does not belong to the selected type of business')]),
      cols: [{ l: B('الاسم', 'Name'), v: (x) => x.row.name }, { l: B('المجموعة', 'Group'), v: (x) => T(SPECS.salary.gl[x.row.group]) },
        { l: B('الأجور', 'Wages'), n: 1, v: (x) => (x.row.wages ? fmt(c100(x.row.wages)) : '') }, { l: B('المزايا', 'Benefits'), n: 1, v: (x) => (x.row.benefits ? fmt(c100(x.row.benefits)) : '') },
        { l: B('الضمان / التأمين', 'Insurance'), n: 1, v: (x) => (x.row.insurance ? fmt(c100(x.row.insurance)) : '') }, { l: B('الإجمالي', 'Total'), n: 1, v: (x) => fmt(x.total), t: (c) => fmt(c.total), strong: 1 }],
      prev: (r) => { const t = rowTotal(r); return t > 0 ? `${X('الإجمالي: ', 'Total: ')}<bdi>${fmt(t)}</bdi>` : ''; }
    },
    inventory: {
      t: B('سجل المخزون', 'Inventory Record'), cap: B('سجل المخزون', 'INVENTORY RECORD'), pg: '36–37',
      intro: B('للمواد التي تُشترى لتُستخدم أو تُباع على مدى عدة أشهر. لا تُسجَّل تكلفة المواد إلا عند الاستخدام. عمود «الرصيد» يبيّن قيمة المخزون في وقت معيّن. القيم بالمبلغ النقدي كما في الدليل (دون ضريبة القيمة المضافة).', 'For materials bought to be used or sold over several months. Material Costs are recorded only when the material is used. The “Balance” column shows what the stock is worth at a given time. Values are money amounts as in the manual (VAT excluded).'),
      note: B('لا تفترض الأداة طريقة تقييم للمخزون (مثل الوارد أولاً صادر أولاً)؛ الرصيد = الرصيد المنقول + الوارد − الصادر. عند الاستخدام نهاية الشهر خذ القيمة من بطاقة المخزون (Stock Card).', 'The tool assumes no stock-valuation method (such as FIFO); balance = brought-forward balance + In − Out. At month end take the value of the material used from the Stock Card.'),
      set: [TXT('item', 'اسم المادة / المخزون (اختياري)', 'Item / stock name (optional)'), { k: 'open', l: B('الرصيد المنقول (B/f)', 'Balance brought forward (B/f)'), type: 'money' }],
      fields: () => [DATE(), DET(), VOUCH(), AMT('in', 'وارد (In)', 'In'), AMT('out', 'صادر (Out)', 'Out')],
      check: (r, e) => { if ((r.in > 0) === (r.out > 0)) e.in = M.one; },
      calc: (rows, s) => invCalc(rows, s.open),
      warn: (x) => (x.bal < 0 ? [X('رصيد المخزون سالب', 'Stock balance below zero')] : []),
      cols: [{ l: B('التاريخ', 'Date'), v: (x) => x.row.date }, { l: B('التفاصيل', 'Details'), v: (x) => x.row.details }, { l: B('رقم المستند', 'Voucher No.'), v: (x) => x.row.voucher },
        { l: B('وارد', 'In'), n: 1, v: (x) => (x.row.in ? fmt(c100(x.row.in)) : ''), t: (c) => fmt(c.tin) }, { l: B('صادر', 'Out'), n: 1, v: (x) => (x.row.out ? fmt(c100(x.row.out)) : ''), t: (c) => fmt(c.tout) },
        { l: B('الرصيد', 'Balance'), n: 1, v: (x) => fmt(x.bal, true), t: (c) => fmt(c.bal, true), strong: 1 }],
      post: (r) => (r.in > 0 ? { type: 'stockbuy', base: r.in, plusVat: 1, fields: ['date', 'voucher', 'where', 'vat'], label: B('تسجيل الشراء في السجل الأساسي', 'Record the purchase in the Basic Record Book') }
        : { type: 'stockused', base: r.out, fields: ['date', 'voucher'], label: B('تسجيل المواد المستخدمة في السجل الأساسي', 'Record the material used in the Basic Record Book') })
    },
    cost: {
      t: B('سجل التكاليف التفصيلي', 'Detailed Cost Record'), cap: B('سجل التكاليف التفصيلي', 'DETAILED COST RECORD'), pg: '37–38',
      intro: B('لمن ينتج عدة منتجات أو خدمات ويريد معرفة تكلفة كل منها. سجّل المواد المباشرة والعمالة المباشرة لكل منتج على حدة، والنفقات التصنيعية غير المباشرة، والنفقات العامة. تجمع الأداة كل عمود فقط ولا توزّع أي تكلفة بين المنتجات.', 'For makers of several products or services who want to know what each costs. Record Direct Material Costs and Direct Labour Costs separately for each product, plus Indirect Manufacturing Expenses and Overhead Expenses. The tool only adds up each column; it does not allocate any cost between products.'),
      note: B('وضع المبلغ في العمود الصحيح قرارك أنت. في مثال الدليل (ص 38) يصعب من النص المطبوع تحديد عمود «القماش القطني الأسود 2,000» بدقة؛ راجع الصفحة المطبوعة.', 'Putting each amount in the right column is your decision. In the manual’s example (p. 38) the column of “Black cotton drill 2,000” cannot be read with certainty from the printed text; check the printed page.'),
      set: [TXT('p1', 'المنتج الأول', 'Product 1', { ph: 'A' }), TXT('p2', 'المنتج الثاني', 'Product 2', { ph: 'B' }), TXT('p3', 'المنتج الثالث', 'Product 3', { ph: 'C' })],
      fields: (s) => { const P = (i) => s['p' + i] || X('منتج ' + 'ABC'[i - 1], 'Product ' + 'ABC'[i - 1]); return [DATE(), DET(), VOUCH(),
        AMT('dm1', 'مواد مباشرة – ' + P(1), 'Direct material – ' + P(1)), AMT('dm2', 'مواد مباشرة – ' + P(2), 'Direct material – ' + P(2)), AMT('dm3', 'مواد مباشرة – ' + P(3), 'Direct material – ' + P(3)),
        AMT('dl1', 'عمالة مباشرة – ' + P(1), 'Direct labour – ' + P(1)), AMT('dl2', 'عمالة مباشرة – ' + P(2), 'Direct labour – ' + P(2)), AMT('dl3', 'عمالة مباشرة – ' + P(3), 'Direct labour – ' + P(3)),
        AMT('ind', 'نفقات تصنيعية غير مباشرة', 'Indirect manufacturing expenses'), AMT('ovh', 'النفقات العامة', 'Overhead expenses')]; },
      check: (r, e) => { if (!COSTK.some((k) => r[k] > 0)) e.dm1 = M.any; },
      calc: (rows) => costCalc(rows),
      cols: (s) => { const P = (i) => s['p' + i] || X('منتج ' + 'ABC'[i - 1], 'Product ' + 'ABC'[i - 1]); const m = (k, a, e) => ({ l: B(a, e), n: 1, v: (x) => (x.row[k] ? fmt(c100(x.row[k])) : ''), t: (c) => fmt(c.tot[k]) });
        return [{ l: B('التاريخ', 'Date'), v: (x) => x.row.date }, { l: B('التفاصيل', 'Details'), v: (x) => x.row.details }, { l: B('رقم المستند', 'Voucher No.'), v: (x) => x.row.voucher },
          m('dm1', 'مواد مباشرة ' + P(1), 'Direct material ' + P(1)), m('dm2', 'مواد مباشرة ' + P(2), 'Direct material ' + P(2)), m('dm3', 'مواد مباشرة ' + P(3), 'Direct material ' + P(3)),
          m('dl1', 'عمالة مباشرة ' + P(1), 'Direct labour ' + P(1)), m('dl2', 'عمالة مباشرة ' + P(2), 'Direct labour ' + P(2)), m('dl3', 'عمالة مباشرة ' + P(3), 'Direct labour ' + P(3)),
          m('ind', 'نفقات تصنيعية غير مباشرة', 'Indirect manufacturing'), m('ovh', 'النفقات العامة', 'Overhead'), { l: B('إجمالي القيد', 'Row total'), n: 1, v: (x) => fmt(x.total), t: (c) => fmt(c.total), strong: 1 }]; },
      prev: (r) => { const t = COSTK.reduce((s, k) => s + c100(r[k]), 0); return t > 0 ? `${X('إجمالي القيد: ', 'Row total: ')}<bdi>${fmt(t)}</bdi>` : ''; }
    },
    loan: {
      t: B('سجل القروض', 'Loan Record'), cap: B('سجل القروض', 'LOAN RECORD'), pg: '39', inc: 'loan',
      intro: B('القرض مال يدخل المشروع ولا يأتي من المبيعات. سجّل القرض عند استلامه، ثم كل دفعة تسدّد من أصل القرض. الرصيد = ما يدين به مشروعك حالياً للآخرين.', 'A loan is money coming into the business, but not from sales. Record the loan when you receive it, then every payment of the loan’s principal. The balance = what your business currently owes to others.'),
      note: B('الفائدة تُدخلها أنت كما في مستند البنك؛ لا تحسب الأداة فائدة. دفعة القرض في السجل الأساسي = الأصل + الفائدة، ولا تُكتب في «النفقات العامة» إلا الفائدة (ص 39).', 'You enter the interest as shown on the bank’s document; the tool calculates no interest. In the Basic Record Book a loan payment = principal + interest, and only the interest is written under Overhead Expenses (p. 39).'),
      set: [TXT('lender', 'المُقرِض (اختياري)', 'Lender (optional)')],
      fields: () => ledgerFields([['loan', 'قرض مستلَم', 'Loan received'], ['paid', 'مبلغ مدفوع (من أصل القرض)', 'Amount paid (principal)']], [AMT('amount', 'المبلغ', 'Amount', { req: 1, pos: 1 }), AMT('interest', 'فائدة الدفعة (للدفعات فقط)', 'Interest on this payment (payments only)')]),
      cols: null, calc: (rows) => ledgerCalc(rows, 'loan'),
      warn: (x) => (x.bal < 0 ? [X('المدفوع أكبر من القرض', 'Paid is more than the loan')] : []),
      post: (r) => (r.kind === 'loan' ? { type: 'loanin', base: r.amount, fields: ['date', 'voucher', 'where'], label: B('تسجيل القرض في السجل الأساسي', 'Record the loan in the Basic Record Book') }
        : { type: 'loanpay', base: r.amount, interest: r.interest, fields: ['date', 'voucher', 'where'], label: B('تسجيل الدفعة في السجل الأساسي', 'Record the payment in the Basic Record Book') })
    },
    creditor: {
      t: B('سجل الدائنين', 'Creditors’ Record'), cap: B('سجل الدائنين', 'CREDITORS’ RECORD'), pg: '39–40', inc: 'purchase',
      intro: B('الدائنون من تدين لهم بمال. سجّل كل مشتريات بالأجل من الفاتورة، ثم كل دفعة تسدّدها للمورّد. الرصيد = ما يدين به مشروعك للموردين.', 'Creditors are people to whom you owe money. Record every purchase on credit from the invoice, then every payment to the supplier. The balance = what your business owes to its suppliers.'),
      note: B('عند الدفع للمورّد يُسجَّل في السجل الأساسي «النقد الصادر» و«تكاليف المواد» (ص 40). لا يذكر الدليل معالجة ضريبة القيمة المضافة لهذه الدفعات، لذا لا تفترض الأداة شيئاً بشأنها.', 'When you pay the supplier, the Basic Record Book gets “Cash out” and “Material Costs” (p. 40). The manual does not state how VAT is treated on these payments, so the tool assumes nothing about it.'),
      set: [],
      fields: () => ledgerFields([['purchase', 'مشتريات بالأجل', 'Credit purchase'], ['paid', 'مبلغ مدفوع', 'Amount paid']], [AMT('amount', 'المبلغ', 'Amount', { req: 1, pos: 1 })]),
      cols: null, calc: (rows) => ledgerCalc(rows, 'purchase'),
      warn: (x) => (x.bal < 0 ? [X('المدفوع أكبر من المشتريات بالأجل', 'Paid is more than the credit purchases')] : []),
      post: (r) => (r.kind === 'paid' ? { type: 'purchase', base: r.amount, cat: 'material', fields: ['date', 'voucher', 'where'], label: B('تسجيل الدفعة في السجل الأساسي', 'Record the payment in the Basic Record Book') } : null)
    },
    tax: {
      t: B('سجل الضرائب المستحقة', 'Tax Payable Record'), cap: B('سجل الضرائب المستحقة', 'TAX PAYABLE RECORD'), pg: '40–41', inc: 'tax',
      intro: B('اكتب مبلغ الضريبة المستحقة في عمود «الضريبة المستحقة»، وعند الدفع اكتب المبلغ في «المبلغ المدفوع». الرصيد = ما يدين به مشروعك للحكومة.', 'Write the amount of tax to be paid in the “Tax payable” column; when you pay, write it in “Amount paid”. The balance = the tax your business owes the government.'),
      note: B('لا تفترض الأداة أي معدل ضريبة ولا قاعدة محلية ولا تحسب الضريبة؛ أدخل المبالغ كما تحددها سلطة الضرائب في بلدك. حساب الضريبة المستحقة من سجلاتك موضوع الجزء التالي من الدليل.', 'The tool assumes no tax rate and no local rule and does not calculate tax; enter the amounts as your tax authority sets them. Calculating the tax payable from your records is the subject of the next part of the manual.'),
      set: [],
      fields: () => ledgerFields([['tax', 'ضريبة مستحقة', 'Tax payable'], ['paid', 'مبلغ مدفوع', 'Amount paid']], [AMT('amount', 'المبلغ', 'Amount', { req: 1, pos: 1 })]),
      cols: null, calc: (rows) => ledgerCalc(rows, 'tax'),
      warn: (x) => (x.bal < 0 ? [X('المدفوع أكبر من الضريبة المستحقة', 'Paid is more than the tax payable')] : []),
      post: (r) => (r.kind === 'paid' ? { type: 'tax', base: r.amount, fields: ['date', 'voucher', 'where'], label: B('تسجيل الدفع في السجل الأساسي', 'Record the payment in the Basic Record Book') } : null)
    }
  };
  function SPECS_GROUPS(mode) { const G = { direct: B('عمالة مباشرة', 'Direct Labour'), indirect: B('عمالة غير مباشرة', 'Indirect Labour'), prod: B('عمالة إنتاجية', 'Production Labour'), nonprod: B('عمالة غير إنتاجية', 'Non-Production Labour') }; const m = mode === 'single' ? ['prod', 'nonprod'] : mode === 'trade' ? ['nonprod'] : ['direct', 'indirect', 'nonprod']; return m.map((k) => [k, G[k]]); }
  const ORDER = ['asset', 'salary', 'inventory', 'cost', 'loan', 'creditor', 'tax'];
  ORDER.forEach((id) => { SPECS[id].id = id; });
  SPECS.loan.cols = LEDGER_COLS(B('القرض', 'Loan'), B('المبلغ المدفوع', 'Amount paid')).concat([{ l: B('فائدة الدفعة', 'Interest'), n: 1, v: (x) => (x.row.kind === 'paid' && x.row.interest ? fmt(c100(x.row.interest)) : '') }]);
  SPECS.creditor.cols = LEDGER_COLS(B('مشتريات بالأجل', 'Credit purchase'), B('المبلغ المدفوع', 'Amount paid'));
  SPECS.tax.cols = LEDGER_COLS(B('الضريبة المستحقة', 'Tax payable'), B('المبلغ المدفوع', 'Amount paid'));
  const TABS = ORDER.map((id) => [id, SPECS[id].t]);
  const has = (id) => ORDER.includes(id);
  const colsOf = (spec, s) => (typeof spec.cols === 'function' ? spec.cols(s) : spec.cols);

  /* ---------- store access ---------- */
  function readSet(spec) {
    const o = get('books.' + spec.id, {}); const s = isObj(o) && isObj(o.s) ? o.s : {}; const out = {};
    spec.set.forEach((f) => { const v = s[f.k]; out[f.k] = f.type === 'money' ? num(v) : f.type === 'sel' ? (f.opts.some((q) => q[0] === v) ? v : f.opts[0][0]) : String(v ?? ''); });
    return out;
  }
  function readRows(spec, s) {
    const o = get('books.' + spec.id, {}); const rs = isObj(o) && isObj(o.rows) ? o.rows : {}; const fs = spec.fields(s || readSet(spec));
    return Object.entries(rs).filter(([, r]) => isObj(r)).map(([id, r]) => {
      const row = { id, n: num(r.n), posted: typeof r.posted === 'string' ? r.posted : '' };
      fs.forEach((f) => { const v = r[f.k]; const ok = f.valid || (f.opts ? f.opts.map((q) => q[0]) : null); row[f.k] = f.type === 'money' || f.type === 'int' ? num(v) : f.type === 'sel' ? (ok.includes(v) ? v : ok[0]) : String(v ?? ''); });
      return row;
    }).sort((a, b) => a.n - b.n);
  }
  const salaryPosts = () => { const o = get('books.salary.posts', {}); return isObj(o) ? Object.entries(o).filter(([, p]) => isObj(p)).map(([id, p]) => ({ id, n: num(p.n), label: String(p.label || ''), brb: String(p.brb || '') })).sort((a, b) => a.n - b.n) : []; };
  const brbHas = (id) => !!id && brb().rows.some((r) => r.id === id);

  /* ---------- validation ---------- */
  function validate(spec, draft, s) {
    const errs = {}; const row = {};
    spec.fields(s).forEach((f) => {
      const raw = String(draft[f.k] ?? '').trim();
      switch (f.type) {
        case 'text': if (f.req && !raw) errs[f.k] = M.need; row[f.k] = raw; break;
        case 'date': { if (!raw) { if (f.req) errs[f.k] = MSG.date; row[f.k] = ''; } else { const d = parseDate(raw); if (!d) errs[f.k] = MSG.date; row[f.k] = d || ''; } break; }
        case 'money': { if (raw === '') { if (f.req) errs[f.k] = f.pos ? MSG.amt0 : M.need; row[f.k] = 0; break; } const v = parseMoney(raw); if (v === null || (f.pos && v <= 0)) errs[f.k] = f.pos ? MSG.amt0 : M.money; row[f.k] = v || 0; break; }
        case 'int': { const t = norm(raw); if (t === '') { if (f.req) errs[f.k] = M.need; row[f.k] = 0; break; } const okk = /^\d{1,4}$/.test(t) && (f.min == null || +t >= f.min) && (f.max == null || +t <= f.max); if (!okk) errs[f.k] = f.err || M.int; row[f.k] = okk ? +t : 0; break; }
        case 'sel': { const ok = f.valid || f.opts.map((q) => q[0]); row[f.k] = ok.includes(raw) ? raw : f.opts[0][0]; break; }
        default: break;
      }
    });
    if (spec.id === 'loan' && row.kind !== 'paid') row.interest = 0;
    if (spec.check) spec.check(row, errs);
    return { errors: errs, row };
  }
  /** Build the Basic Record Book draft for a post and validate it with the Phase 3 engine. */
  function buildPost(spec, row, pd, b) {
    const p = spec.post(row); if (!p) return null;
    const err = {}; let vat = 0;
    if (p.plusVat && b.vat) { const v = parseMoney(pd.vat, true); if (v === null) err.vat = MSG.vat; else vat = v; }
    const amountC = c100(p.base) + c100(vat) + c100(p.interest || 0);
    const draft = { type: p.type, where: pd.where === 'bank' ? 'bank' : 'cash', cat: p.cat || 'material', date: pd.date, voucher: pd.voucher, details: row.details || row.name || '', amount: String(amountC / 100), vat: p.plusVat && b.vat ? String(vat) : '', labour: '', interest: p.interest ? String(p.interest) : '', src: 'bk:' + spec.id + ':' + row.id };
    const v = validateRow(draft, b.vat); Object.assign(err, v.errors); return { errors: err, row: v.row };
  }

  /* ---------- UI ---------- */
  const UI = {};
  const S = (id) => (UI[id] = UI[id] || { draft: {}, errors: {}, edit: null, del: null, clear: null, post: null, pd: {}, pe: {}, notice: '', seterr: '', pay: { draft: {}, err: {} } });
  const iid = (k) => 'rk-bk-' + k;
  const sid = (k) => 'rk-bks-' + k;
  function fld(f, val, err, pre) {
    const id = (pre || 'rk-bk-') + f.k; const a = f.type === 'money' ? 'inputmode="decimal" ' : f.type === 'int' ? 'inputmode="numeric" ' : f.type === 'date' ? 'inputmode="numeric" ' : '';
    const ph = f.ph ? `placeholder="${esc(f.ph)}" ` : '';
    const ctl = f.type === 'sel'
      ? `<select id="${id}" data-bk-f="${f.k}"${f.rerender ? ' data-bk-rerender="1"' : ''}>${f.opts.map((o) => `<option value="${o[0]}"${(val || f.opts[0][0]) === o[0] ? ' selected' : ''}>${esc(T(o[1]))}</option>`).join('')}</select>`
      : `<input id="${id}" data-bk-f="${f.k}" type="text" ${a}${ph}autocomplete="off" value="${esc(val ?? '')}"${err ? ` aria-invalid="true" aria-describedby="${id}-e"` : ''}>`;
    return `<div class="rk-fld"><label for="${id}">${esc(T(f.l))}</label>${ctl}${err ? `<span class="rk-ferr" id="${id}-e" role="alert">${esc(T(err))}</span>` : ''}</div>`;
  }
  const dispVal = (f, v) => (f.type === 'money' || f.type === 'int' ? (v ? String(v) : (f.type === 'int' && f.req ? '0' : '')) : String(v ?? ''));
  function settingsHtml(spec, s) {
    if (!spec.set.length) return '';
    const S1 = S(spec.id);
    return `<fieldset class="rk-set"><legend>${X('إعدادات هذا السجل', 'Settings of this record')}</legend><div class="rk-frow">${spec.set.map((f) => {
      const id = sid(f.k); const v = s[f.k];
      if (f.type === 'sel') return `<div class="rk-fld"><label for="${id}">${esc(T(f.l))}</label><select id="${id}" data-bk-set="${f.k}">${f.opts.map((o) => `<option value="${o[0]}"${v === o[0] ? ' selected' : ''}>${esc(T(o[1]))}</option>`).join('')}</select></div>`;
      return `<div class="rk-fld"><label for="${id}">${esc(T(f.l))}</label><input id="${id}" type="text" data-bk-set="${f.k}" ${f.type === 'money' ? 'inputmode="decimal" ' : ''}${f.ph ? `placeholder="${esc(f.ph)}" ` : ''}autocomplete="off" value="${f.type === 'money' ? (v ? esc(String(v)) : '') : esc(v)}"></div>`;
    }).join('')}</div><p class="rk-small rk-ferr" id="rk-bk-seterr" role="alert">${esc(S1.seterr)}</p></fieldset>`;
  }
  function formHtml(spec, s) {
    const U = S(spec.id); const fs = spec.fields(s); const d = U.draft;
    const prev = spec.prev ? spec.prev(validate(spec, d, s).row) : '';
    return `<form class="rk-form" data-bk-form="1" novalidate aria-labelledby="rk-bk-h"><h4 id="rk-bk-h">${U.edit ? X('تعديل قيد', 'Edit an entry') : X('إضافة قيد', 'Add an entry')}</h4>
      <div class="rk-frow">${fs.map((f) => fld(f, d[f.k], U.errors[f.k])).join('')}</div>
      ${spec.prev ? `<div class="rk-prev" id="rk-bk-prev" role="status" aria-live="polite">${prev}</div>` : ''}
      <div class="rk-actions"><button type="submit" class="rk-btn primary" data-bk-act="save">${U.edit ? X('حفظ التعديل', 'Save changes') : X('إضافة إلى السجل', 'Add to the record')}</button>${U.edit ? `<button type="button" class="rk-btn" data-bk-act="cancel">${X('إلغاء', 'Cancel')}</button>` : ''}</div></form>`;
  }
  function tableHtml(spec, s, calc) {
    const cols = colsOf(spec, s); const U = S(spec.id); const wi = spec.id === 'asset' || spec.id === 'salary' ? 0 : 1;
    const head = cols.map((c) => `<th scope="col">${esc(T(c.l))}</th>`).join('') + `<th scope="col">${X('إجراء', 'Actions')}</th>`;
    const dupV = {}; if (calc.lines.length && calc.lines[0].row.voucher !== undefined) calc.lines.forEach((x) => { if (x.row.voucher) dupV[x.row.voucher] = (dupV[x.row.voucher] || 0) + 1; });
    const body = calc.lines.map((x) => {
      const r = x.row; const w = (spec.warn ? spec.warn(x, calc, s) : []).slice(); if (r.voucher && dupV[r.voucher] > 1) w.push(X('رقم المستند مكرر', 'Duplicate voucher number'));
      const label = r.details || r.name || '';
      const p = spec.post ? spec.post(r) : null; const done = r.posted && brbHas(r.posted);
      const acts = U.del === r.id ? `<button type="button" class="rk-btn danger" data-bk-act="del-yes" data-id="${r.id}">${X('تأكيد الحذف', 'Confirm delete')}</button><button type="button" class="rk-btn" data-bk-act="del-no">${X('إلغاء', 'Cancel')}</button>`
        : `<button type="button" class="rk-btn" data-bk-act="edit" data-id="${r.id}" aria-label="${esc(X('تعديل: ', 'Edit: ') + label)}">${X('تعديل', 'Edit')}</button><button type="button" class="rk-btn" data-bk-act="del" data-id="${r.id}" aria-label="${esc(X('حذف: ', 'Delete: ') + label)}">${X('حذف', 'Delete')}</button>`
          + (p ? (done ? `<span class="rk-ok rk-small">✓ ${X('مسجَّل في السجل الأساسي', 'Recorded in the Basic Record Book')}</span>` : `<button type="button" class="rk-btn" data-bk-act="post" data-id="${r.id}" aria-label="${esc(T(p.label) + ': ' + label)}">${X('نقل إلى السجل الأساسي', 'Send to Basic Record Book')}</button>`) : '');
      return `<tr data-row="${r.id}">${cols.map((c, i) => `<td${c.n ? ' class="rk-num"' : ''}>${c.n ? esc(c.v(x, s, spec)) : esc(c.v(x, s, spec))}${i === wi ? (w.length ? `<div class="rk-warn" role="note">⚠ ${esc(w.join(' · '))}</div>` : '') : ''}</td>`).join('')}<td class="rk-rowact">${acts}</td></tr>`;
    }).join('');
    const hasT = cols.some((c) => c.t); const first = cols.findIndex((c) => c.t);
    const foot = hasT ? `<tr class="rk-tot"><th scope="row" colspan="${first}">${X('المجموع', 'Total')}</th>${cols.slice(first).map((c) => `<td class="rk-num">${c.t ? (c.strong ? `<strong>${esc(c.t(calc, s))}</strong>` : esc(c.t(calc, s))) : ''}</td>`).join('')}<td></td></tr>` : '';
    const open = spec.id === 'inventory' && (s.open || '') ? `<tr class="rk-bf"><td></td><td>${X('رصيد منقول (B/f)', 'B/f')}</td><td></td><td></td><td></td><td class="rk-num">${fmt(c100(s.open))}</td><td></td></tr>` : '';
    return `<div class="rk-tablewrap" role="region" tabindex="0" aria-label="${esc(T(spec.cap))}"><table class="rk-table rk-bk-table"><caption>${esc(T(spec.cap))}${spec.id === 'asset' && s.asOf ? ' – ' + X('بتاريخ ', 'Date: ') + esc(s.asOf) : ''}${spec.id === 'salary' && s.period ? ' – ' + esc(s.period) : ''}</caption><thead><tr>${head}</tr></thead><tbody>${open}${body || `<tr><td colspan="${cols.length + 1}" class="rk-empty">${X('لا قيود بعد.', 'No entries yet.')}</td></tr>`}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table></div>`;
  }
  function postPanel(spec, s) {
    const U = S(spec.id); if (!U.post) return '';
    const row = readRows(spec, s).find((r) => r.id === U.post); const p = row && spec.post(row); if (!p) return '';
    const b = brb(); const pd = U.pd; const pe = U.pe;
    const where = `<div class="rk-fld"><label for="rk-bk-p-where">${X('طريقة الدفع / الاستلام', 'Paid / received')}</label><select id="rk-bk-p-where" data-bk-p="where"><option value="cash"${pd.where !== 'bank' ? ' selected' : ''}>${X('نقداً', 'Cash')}</option><option value="bank"${pd.where === 'bank' ? ' selected' : ''}>${X('عبر المصرف', 'Bank')}</option></select></div>`;
    const tx = (k, ar, en, ph) => `<div class="rk-fld"><label for="rk-bk-p-${k}">${X(ar, en)}</label><input id="rk-bk-p-${k}" data-bk-p="${k}" type="text" ${k === 'date' ? 'inputmode="numeric" ' : k === 'vat' ? 'inputmode="decimal" ' : ''}${ph ? `placeholder="${ph}" ` : ''}autocomplete="off" value="${esc(pd[k] ?? '')}"${pe[k] ? ` aria-invalid="true" aria-describedby="rk-bk-p-${k}-e"` : ''}>${pe[k] ? `<span class="rk-ferr" id="rk-bk-p-${k}-e" role="alert">${esc(T(pe[k]))}</span>` : ''}</div>`;
    const sum = c100(p.base) + (p.interest ? c100(p.interest) : 0);
    return `<div class="rk-post" id="rk-bk-post"><h4>${esc(T(p.label))}</h4><p class="rk-small">${X('المبلغ الأساسي: ', 'Base amount: ')}<bdi>${fmt(sum)}</bdi>${p.plusVat ? ' ' + X('(يُضاف إليه مبلغ ضريبة القيمة المضافة إن وُجد)', '(the VAT amount, if any, is added)') : ''}. ${X('يُنشأ قيد منفصل لا يتغيّر إن عدّلت هذا السجل لاحقاً.', 'A separate entry is created that does not change if you edit this record later.')}</p>
      <div class="rk-frow">${p.fields.includes('date') ? tx('date', 'التاريخ', 'Date', '10/11') : ''}${p.fields.includes('voucher') ? tx('voucher', 'رقم المستند', 'Voucher No.') : ''}${p.fields.includes('where') ? where : ''}${p.fields.includes('vat') && b.vat ? tx('vat', 'ضريبة القيمة المضافة (مبلغ)', 'VAT (amount)') : ''}</div>
      ${pe.other ? `<p class="rk-ferr" role="alert">${esc(T(pe.other))}</p>` : ''}<div class="rk-actions"><button type="button" class="rk-btn primary" data-bk-act="post-go">${X('تسجيل في السجل الأساسي', 'Record in the Basic Record Book')}</button><button type="button" class="rk-btn" data-bk-act="post-cancel">${X('إلغاء', 'Cancel')}</button></div></div>`;
  }
  function salaryExtra(s, calc) {
    const U = S('salary'); const g = calc.g; const L = (k) => T(SPECS.salary.gl[k]);
    const modeKeys = SPECS.salary.groups[s.mode];
    const lines = modeKeys.map((k) => `<li>${esc(L(k))}: <bdi>${fmt(g[k] || 0)}</bdi></li>`).join('');
    const posts = salaryPosts(); const pay = U.pay; const b = brb();
    const pf = (k, ar, en, ph) => `<div class="rk-fld"><label for="rk-bk-y-${k}">${X(ar, en)}</label><input id="rk-bk-y-${k}" data-bk-y="${k}" type="text" ${k === 'date' ? 'inputmode="numeric" ' : ''}${ph ? `placeholder="${ph}" ` : ''}autocomplete="off" value="${esc(pay.draft[k] ?? '')}"${pay.err[k] ? ` aria-invalid="true" aria-describedby="rk-bk-y-${k}-e"` : ''}>${pay.err[k] ? `<span class="rk-ferr" id="rk-bk-y-${k}-e" role="alert">${esc(T(pay.err[k]))}</span>` : ''}</div>`;
    return `<div class="rk-bk-sum"><h4>${X('المجاميع', 'Totals')}</h4><ul class="rk-pre">${lines}<li><strong>${X('الإجمالي (النقد الصادر): ', 'Total paid (Cash out): ')}<bdi id="rk-sal-total">${fmt(calc.total)}</bdi></strong></li><li>${X('العمالة الإنتاجية ← «تكاليف العمالة»: ', 'Production labour → “Labour Costs”: ')}<bdi id="rk-sal-labour">${fmt(calc.labour)}</bdi></li><li>${X('العمالة غير الإنتاجية ← «النفقات العامة»: ', 'Non-production labour → “Overhead Expenses”: ')}<bdi id="rk-sal-nonprod">${fmt(calc.nonprod)}</bdi></li></ul></div>
      <div class="rk-post" id="rk-bk-payday"><h4>${X('تسجيل يوم الدفع في السجل الأساسي', 'Record payday in the Basic Record Book')}</h4><p class="rk-small">${X('يُنشأ قيد «أجور»: المبلغ الإجمالي في «النقد الصادر» (أو المصرف)، والعمالة الإنتاجية في «تكاليف العمالة»، والباقي في «النفقات العامة».', 'A “Wages” entry is created: the total in “Cash out” (or bank), production labour in “Labour Costs”, the rest in “Overhead Expenses”.')}</p>
        <div class="rk-frow">${pf('label', 'الشهر أو الفترة', 'Month / period', 'September')}${pf('date', 'التاريخ', 'Date', '28/2')}${pf('voucher', 'رقم المستند', 'Voucher No.')}<div class="rk-fld"><label for="rk-bk-y-where">${X('طريقة الدفع', 'Paid by')}</label><select id="rk-bk-y-where" data-bk-y="where"><option value="cash"${pay.draft.where !== 'bank' ? ' selected' : ''}>${X('نقداً', 'Cash')}</option><option value="bank"${pay.draft.where === 'bank' ? ' selected' : ''}>${X('عبر المصرف', 'Bank')}</option></select></div></div>
        ${pay.err.other ? `<p class="rk-ferr" role="alert">${esc(T(pay.err.other))}</p>` : ''}<button type="button" class="rk-btn primary" data-bk-act="pay-go"${calc.total > 0 ? '' : ' disabled'}>${X('تسجيل الأجور في السجل الأساسي', 'Record the wages in the Basic Record Book')}</button>
        ${posts.length ? `<ul class="rk-pre">${posts.map((p) => `<li>${esc(p.label)}: ${brbHas(p.brb) ? `<span class="rk-ok">✓ ${X('مسجَّل', 'recorded')}</span>` : X('حُذف القيد من السجل الأساسي', 'entry deleted from the Basic Record Book')}</li>`).join('')}</ul>` : ''}</div>`;
  }
  function render(id) {
    const spec = SPECS[id]; if (!spec) return '';
    const s = readSet(spec); const rows = readRows(spec, s); const calc = spec.calc(rows, s); const U = S(id);
    let extra = '';
    if (id === 'salary') extra = salaryExtra(s, calc);
    else if (id === 'cost') extra = `<div class="rk-bk-sum"><h4>${X('إجمالي كل منتج (مواد مباشرة + عمالة مباشرة)', 'Total per product (direct material + direct labour)')}</h4><ul class="rk-pre">${[1, 2, 3].map((i) => `<li>${esc(s['p' + i] || X('منتج ' + 'ABC'[i - 1], 'Product ' + 'ABC'[i - 1]))}: <bdi id="rk-cost-p${i}">${fmt(calc.prod[i - 1])}</bdi></li>`).join('')}<li>${X('الإجمالي العام لكل الأعمدة: ', 'Grand total of all columns: ')}<bdi id="rk-cost-total">${fmt(calc.total)}</bdi></li></ul></div>`;
    else if (id === 'asset') extra = `<p class="rk-small">${X('إجمالي الإهلاك السنوي: ', 'Total yearly depreciation: ')}<bdi id="rk-asset-yearly">${fmt(calc.tot.yearly)}</bdi></p>`;
    else if (id === 'inventory' || spec.inc) extra = `<p class="rk-progress" role="status">${spec.inc ? X('الرصيد الحالي: ', 'Current balance: ') : X('قيمة المخزون الحالية: ', 'Current stock value: ')}<bdi id="rk-bk-bal">${fmt(calc.bal, true)}</bdi></p>`;
    const clear = `<div class="rk-actions rk-clear">${U.clear ? `<span>${X('حذف كل بيانات هذا السجل؟ لا يمكن التراجع (لا يُحذف شيء من السجل الأساسي).', 'Delete all data of this record? This cannot be undone (nothing is deleted from the Basic Record Book).')}</span><button type="button" class="rk-btn danger" data-bk-act="clear-yes">${X('نعم، احذف', 'Yes, delete')}</button><button type="button" class="rk-btn" data-bk-act="clear-no">${X('إلغاء', 'Cancel')}</button>` : `<button type="button" class="rk-btn" data-bk-act="clear">${X('مسح بيانات هذا السجل', 'Clear this record’s data')}</button>`}</div>`;
    return `<div class="rk-bk" data-bk-book="${id}"><h3>${esc(T(spec.t))} <bdi class="rk-small">(${X('ص ', 'p. ')}${esc(spec.pg)})</bdi></h3><p class="rk-small">${esc(T(spec.intro))}</p>${settingsHtml(spec, s)}${formHtml(spec, s)}${U.notice ? `<p class="rk-ok" role="status">${esc(U.notice)}</p>` : ''}${postPanel(spec, s)}${tableHtml(spec, s, calc)}${extra}<p class="rk-small">${esc(T(spec.note))}</p>${clear}</div>`;
  }

  /* ---------- events ---------- */
  function bind(root, ctx) {
    const redraw = (f) => ctx.refresh(f);
    const bookOf = (el) => { const w = el.closest && el.closest('.rk-bk'); return w ? w.dataset.bkBook : null; };
    root.addEventListener('input', (e) => {
      const t = e.target; const id = bookOf(t); if (!id || !SPECS[id]) return; const U = S(id);
      if (t.dataset.bkF) { U.draft[t.dataset.bkF] = t.value; const spec = SPECS[id]; const p = root.querySelector('#rk-bk-prev'); if (p && spec.prev) p.innerHTML = spec.prev(validate(spec, U.draft, readSet(spec)).row); }
      else if (t.dataset.bkP) U.pd[t.dataset.bkP] = t.value;
      else if (t.dataset.bkY) U.pay.draft[t.dataset.bkY] = t.value;
    });
    root.addEventListener('change', (e) => {
      const t = e.target; const id = bookOf(t); if (!id || !SPECS[id]) return; const spec = SPECS[id]; const U = S(id);
      if (t.dataset.bkSet) {
        const f = spec.set.find((q) => q.k === t.dataset.bkSet); if (!f) return; const raw = t.value.trim(); let v = raw;
        if (f.type === 'date' && raw) { v = parseDate(raw); if (!v) { U.seterr = T(MSG.date); t.setAttribute('aria-invalid', 'true'); const m = root.querySelector('#rk-bk-seterr'); if (m) m.textContent = U.seterr; return; } }
        if (f.type === 'money') { v = parseMoney(raw, true); if (v === null) { U.seterr = T(M.money); t.setAttribute('aria-invalid', 'true'); const m = root.querySelector('#rk-bk-seterr'); if (m) m.textContent = U.seterr; return; } }
        U.seterr = ''; store.set('books.' + id + '.s.' + f.k, v); redraw(); return;
      }
      if (t.dataset.bkRerender) { U.draft[t.dataset.bkF] = t.value; U.errors = {}; redraw('#' + t.id); return; }
      if (t.dataset.bkF) U.draft[t.dataset.bkF] = t.value;
      if (t.dataset.bkP) U.pd[t.dataset.bkP] = t.value;
      if (t.dataset.bkY) U.pay.draft[t.dataset.bkY] = t.value;
    });
    root.addEventListener('submit', (e) => {
      const f = e.target.closest && e.target.closest('form[data-bk-form]'); if (!f) return; const id = bookOf(f); if (!id || !SPECS[id]) return; e.preventDefault();
      const spec = SPECS[id]; const U = S(id); const s = readSet(spec);
      f.querySelectorAll('[data-bk-f]').forEach((el) => { U.draft[el.dataset.bkF] = el.value; });
      const res = validate(spec, U.draft, s); U.errors = res.errors; U.notice = '';
      if (Object.keys(res.errors).length) { redraw('.rk-bk [aria-invalid="true"]'); return; }
      if (U.edit) { const old = readRows(spec, s).find((r) => r.id === U.edit); const raw = get('books.' + id + '.rows.' + U.edit, {}); store.set('books.' + id + '.rows.' + U.edit, Object.assign({ n: old ? old.n : nextSeq('books.' + id + '.seq') }, res.row, isObj(raw) && typeof raw.posted === 'string' ? { posted: raw.posted } : {})); U.edit = null; U.notice = X('تم حفظ التعديل.', 'Changes saved.'); }
      else { const n = nextSeq('books.' + id + '.seq'); store.set('books.' + id + '.rows.r' + n, Object.assign({ n }, res.row)); U.notice = X('أُضيف القيد.', 'Entry added.'); }
      const keep = {}; spec.fields(s).forEach((q) => { if (q.type === 'sel') keep[q.k] = U.draft[q.k]; }); U.draft = keep; U.errors = {}; redraw('#' + iid(spec.fields(s)[0].k));
    });
    root.addEventListener('click', (e) => {
      const btn = e.target.closest && e.target.closest('[data-bk-act]'); if (!btn || !root.contains(btn) || btn.type === 'submit') return;
      const id = bookOf(btn); if (!id || !SPECS[id]) return; const spec = SPECS[id]; const U = S(id); const a = btn.dataset.bkAct; const rid = btn.dataset.id; const s = readSet(spec);
      switch (a) {
        case 'edit': { const r = readRows(spec, s).find((x) => x.id === rid); if (!r) break; U.edit = rid; U.errors = {}; U.post = null; const d = {}; spec.fields(s).forEach((f) => { d[f.k] = dispVal(f, r[f.k]); }); U.draft = d; redraw('#' + iid(spec.fields(s)[0].k)); break; }
        case 'cancel': U.edit = null; U.draft = {}; U.errors = {}; redraw(); break;
        case 'del': U.del = rid; redraw('[data-bk-act="del-yes"]'); break;
        case 'del-no': U.del = null; redraw(); break;
        case 'del-yes': { const rs = get('books.' + id + '.rows', {}); if (isObj(rs)) { const n = Object.assign({}, rs); delete n[rid]; store.set('books.' + id + '.rows', n); } U.del = null; if (U.edit === rid) { U.edit = null; U.draft = {}; } if (U.post === rid) U.post = null; redraw(); break; }
        case 'post': { const r = readRows(spec, s).find((x) => x.id === rid); if (!r) break; U.post = rid; U.pe = {}; U.pd = { date: r.date || '', voucher: r.voucher || '', where: 'cash', vat: '' }; redraw('#rk-bk-p-' + (spec.post(r).fields[0])); break; }
        case 'post-cancel': U.post = null; U.pe = {}; redraw(); break;
        case 'post-go': {
          const r = readRows(spec, s).find((x) => x.id === U.post); if (!r) break; const b = brb();
          const res = buildPost(spec, r, U.pd, b); if (!res) break;
          if (Object.keys(res.errors).length) { U.pe = Object.assign({}, res.errors); if (res.errors.details || res.errors.amount) U.pe.other = res.errors.amount || res.errors.details; redraw('#rk-bk-post [aria-invalid="true"]'); break; }
          const bid = addRow(res.row); store.set('books.' + id + '.rows.' + r.id + '.posted', bid); U.post = null; U.pe = {}; U.notice = X('سُجِّل القيد في السجل الأساسي.', 'Recorded in the Basic Record Book.'); redraw(); break;
        }
        case 'pay-go': {
          const rows = readRows(spec, s); const c = salaryCalc(rows); const P = U.pay; const err = {}; const label = String(P.draft.label || '').trim();
          if (!label) err.label = M.label; if (c.total <= 0) err.other = M.zero;
          if (label && salaryPosts().some((p) => p.label.toLowerCase() === label.toLowerCase() && brbHas(p.brb))) err.label = M.dupe;
          const draft = { type: 'wages', where: P.draft.where === 'bank' ? 'bank' : 'cash', cat: 'material', date: P.draft.date, voucher: P.draft.voucher, details: label, amount: String(c.total / 100), vat: '', labour: String(c.labour / 100), interest: '', src: 'bk:salary:payday' };
          const v = validateRow(draft, false); if (v.errors.date) err.date = v.errors.date; if (v.errors.amount && !err.other) err.other = v.errors.amount; if (v.errors.labour) err.other = v.errors.labour;
          P.err = err; if (Object.keys(err).length) { redraw('#rk-bk-payday [aria-invalid="true"]'); break; }
          const bid = addRow(v.row); const n = nextSeq('books.salary.pseq'); store.set('books.salary.posts.p' + n, { n, label, brb: bid }); P.draft = { where: P.draft.where }; P.err = {}; U.notice = X('سُجِّلت الأجور في السجل الأساسي.', 'Wages recorded in the Basic Record Book.'); redraw(); break;
        }
        case 'clear': U.clear = true; redraw('[data-bk-act="clear-yes"]'); break;
        case 'clear-no': U.clear = null; redraw(); break;
        case 'clear-yes': store.set('books.' + id, {}); UIreset(id); redraw(); break;
        default: break;
      }
    });
  }
  function UIreset(id) { delete UI[id]; }

  window.SIYBRKBooks = { TABS, has, render, bind, SPECS, validate, readRows, readSet, buildPost, calc: { asset: assetCalc, salary: salaryCalc, inventory: invCalc, cost: costCalc, ledger: ledgerCalc }, ui: UI };
})();
