import { useState } from 'react'
import { BarChart3, FileText } from 'lucide-react'
import { getInventoryHealth, type InventoryHealth } from '@/lib/analytics.functions'

const pendingReports = [
  'المبيعات', 'المشتريات', 'القيود اليومية', 'دفتر الأستاذ', 'ميزان المراجعة',
  'القوائم المالية', 'كشوف العملاء والموردين', 'حركة الأصناف', 'الجرد',
  'المرتجعات', 'التأمين', 'الفواتير والسندات', 'الأطباء', 'المرضى',
  'التسويق', 'التوصيل', 'الذكاء الاصطناعي',
]

type ReportState =
  | { status: 'idle' | 'loading' | 'error' }
  | { status: 'ready'; data: InventoryHealth; retrievedAt: string }

export function ReportsModule() {
  const [report, setReport] = useState<ReportState>({ status: 'idle' })

  async function generateInventoryReport() {
    setReport({ status: 'loading' })
    try {
      const data = await getInventoryHealth()
      setReport({ status: 'ready', data, retrievedAt: new Date().toISOString() })
    } catch {
      setReport({ status: 'error' })
    }
  }

  return (
    <section dir="rtl" className="space-y-6">
      <div className="glass-panel rounded-2xl p-5 space-y-3">
        <h2 className="font-bold flex items-center gap-2">
          <BarChart3 className="h-5 w-5" aria-hidden="true" /> تقرير صحة المخزون
        </h2>
        <p className="text-sm text-muted-foreground">
          لقطة حالية لدفعات المخزون على مستوى المؤسسة وفق صلاحية التحليلات؛ ليست كشف حركة تاريخيًا أو تقييمًا ماليًا.
        </p>
        <button type="button" disabled={report.status === 'loading'} onClick={generateInventoryReport}
          className="rounded-xl bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50">
          {report.status === 'loading' ? 'جارٍ جلب البيانات…' : 'عرض التقرير الحالي'}
        </button>
        {report.status === 'error' && (
          <p role="alert" className="text-destructive">تعذر جلب التقرير. تحقق من الصلاحيات والاتصال ثم أعد المحاولة.</p>
        )}
        {report.status === 'ready' && (
          <div className="space-y-2" aria-live="polite">
            <p className="text-xs text-muted-foreground">وقت الاسترجاع: {report.retrievedAt}</p>
            <dl className="grid gap-3 sm:grid-cols-2">
              {[
                ['إجمالي الدفعات', report.data.total_batches],
                ['دفعات كمية موجبة لا تتجاوز 10 وحدات', report.data.low_stock],
                ['دفعات بكمية صفرية أو سالبة', report.data.out_of_stock],
                ['دفعات موجبة منتهية أو تنتهي خلال 30 يومًا', report.data.expiring_30d],
                ['دفعات موجبة منتهية أو تنتهي خلال 90 يومًا', report.data.expiring_90d],
              ].map(([label, count]) => (
                <div key={label} className="rounded-xl border p-3">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-xl font-semibold tabular-nums">{count}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted-foreground">نافذتا الصلاحية متداخلتان ولا يجوز جمعهما. التصدير والحفظ غير متاحين من هذه الوحدة حاليًا.</p>
          </div>
        )}
      </div>
      <div className="glass-panel rounded-2xl p-5">
        <h2 className="font-bold mb-3">تقارير تحتاج ربطًا أو تحققًا في هذه الوحدة</h2>
        <p className="text-sm text-muted-foreground mb-4">القائمة سجل متطلبات وليست ادعاءً بأن التقارير غير موجودة في وحدات أخرى.</p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {pendingReports.map(name => (
            <li key={name} className="rounded-xl border p-3 flex items-center gap-2 text-sm">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{name}</span>
              <span className="ms-auto text-xs text-muted-foreground">قيد التحقق</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
