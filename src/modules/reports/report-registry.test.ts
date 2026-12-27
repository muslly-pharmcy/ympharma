import { describe, expect, it } from 'vitest'
import { filterReports, reportCategories, reportRegistry } from './report-registry'

describe('commercial report requirements', () => {
  it('has a unique stable identifier for every report', () => {
    expect(new Set(reportRegistry.map((report) => report.id)).size).toBe(reportRegistry.length)
    expect(reportRegistry.length).toBeGreaterThan(50)
  })

  it('does not claim unverified reports are ready', () => {
    expect(reportRegistry.every((report) => report.status === 'pending')).toBe(true)
  })

  it('covers every report category with declared filters', () => {
    for (const category of reportCategories) {
      const reports = filterReports(category, '')
      expect(reports.length).toBeGreaterThan(0)
      expect(reports.every((report) => report.category === category && report.filters.length > 0)).toBe(true)
    }
  })

  it('supports Arabic search and category intersection', () => {
    expect(filterReports('المحاسبة', 'ميزان المراجعة').map((report) => report.id)).toEqual(['trial-balance'])
    expect(filterReports('المخزون', 'ميزان المراجعة')).toEqual([])
    expect(filterReports('all', '  SALES-INVOICE  ').map((report) => report.id)).toEqual(['sales-invoice'])
    expect(filterReports('all', '')).toEqual(reportRegistry)
  })
})
