import { useState } from 'react'
import { FileText, Search } from 'lucide-react'
import { filterReports, reportCategories, reportRegistry, type ReportCategory } from './report-registry'

export function ReportsModule() {
  const [category, setCategory] = useState<ReportCategory | 'all'>('all')
  const [search, setSearch] = useState('')
  const reports = filterReports(category, search)

  return (
    <section dir="rtl" className="space-y-6">
      <header className="glass-panel rounded-2xl p-5 space-y-2">
        <h2 className="text-xl font-bold">سجل التقارير التجارية</h2>
        <p className="text-sm text-muted-foreground">
          {reportRegistry.length} متطلب تقرير. هذه قائمة متطلبات، وليست تقارير مالية منشأة.
          لا يُتاح إنشاء أو تنزيل تقرير حتى التحقق من مصدر البيانات والصلاحيات والمعادلات.
        </p>
        <label className="flex items-center gap-2">
          <Search className="w-5 h-5" aria-hidden="true" />
          <span className="sr-only">البحث عن تقرير</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
            placeholder="البحث عن تقرير" className="w-full rounded-xl border bg-background p-3" />
        </label>
        <div className="flex flex-wrap gap-2" aria-label="تصنيف التقارير">
          {(['all', ...reportCategories] as const).map((value) => (
            <button type="button" key={value} aria-pressed={category === value}
              onClick={() => setCategory(value)}
              className={`rounded-xl border px-3 py-2 text-sm ${category === value ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>
              {value === 'all' ? 'الكل' : value}
            </button>
          ))}
        </div>
      </header>
      <p className="text-sm text-muted-foreground" aria-live="polite">{reports.length} نتيجة</p>
      {reports.length === 0 ? (
        <p className="glass-panel rounded-xl p-5">لا توجد تقارير تطابق البحث.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reports.map((report) => (
            <article key={report.id} className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                <h3 className="font-bold">{report.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{report.category}</p>
              <p className="text-xs">الفلاتر المطلوبة: {report.filters.join('، ')}</p>
              <p className="text-sm text-muted-foreground">الحالة: بانتظار التحقق والربط</p>
              <button type="button" disabled className="w-full rounded-xl border p-2 text-sm opacity-60">
                إنشاء التقرير غير متاح
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
