export const reportCategories = ['المحاسبة', 'المبيعات', 'المشتريات', 'المخزون', 'التأمين', 'المستندات', 'الرقابة', 'الإدارة'] as const
export type ReportCategory = (typeof reportCategories)[number]
export type ReportDefinition = {
  id: string
  name: string
  category: ReportCategory
  filters: readonly string[]
  status: 'pending'
}

// Requirements registry only: no entry claims that a backend has been verified.
const groups: ReadonlyArray<{
  category: ReportCategory
  filters: readonly string[]
  entries: ReadonlyArray<readonly [string, string]>
}> = [
  { category: 'المحاسبة', filters: ['الفترة', 'الفرع', 'العملة', 'الحساب'], entries: [
    ['journal', 'القيود اليومية'], ['ledger', 'دفتر الأستاذ'], ['trial-balance', 'ميزان المراجعة'],
    ['balance-sheet', 'المركز المالي'], ['income-statement', 'قائمة الدخل'], ['cash-flow', 'التدفقات النقدية'],
    ['opening-balances', 'الأرصدة الافتتاحية'], ['customer-statement', 'كشف حساب عميل'],
    ['supplier-statement', 'كشف حساب مورد'], ['receivable-aging', 'أعمار ديون العملاء'],
    ['payable-aging', 'أعمار ديون الموردين'], ['cash-statement', 'كشف الصندوق'],
    ['bank-statement', 'كشف البنك'], ['bank-reconciliation', 'مطابقة البنك'],
    ['expenses', 'تحليل المصروفات'], ['cheques', 'الشيكات والاستحقاقات'],
  ] },
  { category: 'المبيعات', filters: ['الفترة', 'الفرع', 'الصنف', 'الموظف', 'العميل'], entries: [
    ['sales', 'المبيعات التفصيلية والإجمالية'], ['sales-returns', 'مرتجعات المبيعات'],
    ['sales-discounts', 'خصومات المبيعات'], ['sales-profitability', 'ربحية المبيعات'],
    ['customer-profitability', 'ربحية العملاء'], ['sales-comparison', 'مقارنة الفترات'],
    ['sales-units', 'المبيعات حسب وحدات العبوة'],
  ] },
  { category: 'المشتريات', filters: ['الفترة', 'الفرع', 'المورد', 'الصنف'], entries: [
    ['purchases', 'المشتريات التفصيلية والإجمالية'], ['purchase-orders', 'أوامر الشراء'],
    ['purchase-returns', 'مرتجعات المشتريات'], ['purchase-costs', 'تكاليف ومصروفات الشراء'],
    ['bonus', 'البونص والكميات المجانية'], ['supplier-compensation', 'تعويضات الموردين'],
  ] },
  { category: 'المخزون', filters: ['الفرع', 'المخزن', 'الصنف', 'التشغيلة', 'الصلاحية'], entries: [
    ['inventory', 'أرصدة المخزون'], ['stock-movement', 'حركة الأصناف'],
    ['stock-batches', 'الأرصدة حسب التشغيلات والصلاحية'], ['stock-transfer', 'تحويلات المخزون'],
    ['stock-count', 'الجرد والتسويات'], ['stock-variance', 'فروقات الجرد'],
    ['stock-valuation', 'تقييم المخزون'], ['expiry', 'قرب انتهاء الصلاحية'],
    ['slow-moving', 'الأصناف الراكدة'], ['reorder', 'حد إعادة الطلب'],
    ['damaged-stock', 'التالف والحجر'],
  ] },
  { category: 'التأمين', filters: ['الفترة', 'الفرع', 'شركة التأمين', 'حالة المطالبة'], entries: [
    ['claims', 'مطالبات التأمين'], ['copayments', 'نسب التحمل'], ['insurance-settlements', 'تسويات التأمين'],
  ] },
  { category: 'المستندات', filters: ['الفترة', 'الفرع', 'رقم المستند'], entries: [
    ['sales-invoice', 'فاتورة المبيعات'], ['purchase-invoice', 'فاتورة المشتريات'],
    ['receipt', 'سند القبض'], ['payment-voucher', 'سند الصرف'],
    ['quotation', 'عرض السعر'], ['credit-note', 'إشعار دائن'], ['debit-note', 'إشعار مدين'],
  ] },
  { category: 'الرقابة', filters: ['الفترة', 'الفرع', 'المستخدم'], entries: [
    ['unposted', 'المستندات غير المرحلة'], ['suspended', 'المستندات المعلقة'],
    ['permissions', 'صلاحيات المستخدمين'], ['audit-events', 'سجل التدقيق'],
  ] },
  { category: 'الإدارة', filters: ['الفترة', 'الفرع'], entries: [
    ['doctors', 'تقرير الأطباء'], ['patients', 'تقرير المرضى'], ['marketing', 'تقرير التسويق'],
    ['finance', 'التقرير المالي الشامل'], ['delivery', 'تقرير التوصيل'], ['ai', 'تقرير الذكاء الاصطناعي'],
  ] },
]

export const reportRegistry: readonly ReportDefinition[] = groups.flatMap(({ category, filters, entries }) =>
  entries.map(([id, name]) => ({ id, name, category, filters, status: 'pending' as const })),
)

export function filterReports(category: ReportCategory | 'all', search: string) {
  const term = search.trim().toLocaleLowerCase()
  return reportRegistry.filter((report) =>
    (category === 'all' || report.category === category) &&
    (!term || [report.name, report.id, report.category].some((value) => value.toLocaleLowerCase().includes(term))),
  )
}
