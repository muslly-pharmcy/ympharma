import { describe, expect, it } from 'vitest'
import { exactReportCount } from './exact-count'

describe('exactReportCount', () => {
  it.each([0, 1, 309, Number.MAX_SAFE_INTEGER])('accepts valid count %s', count => {
    expect(exactReportCount({ count, error: null })).toBe(count)
  })
  it.each([null, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])('rejects invalid count %s', count => {
    expect(() => exactReportCount({ count, error: null })).toThrow('Report count unavailable')
  })
  it('rejects a failed query even if count is zero', () => {
    expect(() => exactReportCount({ count: 0, error: new Error('query failed') })).toThrow('Report count unavailable')
  })
})
