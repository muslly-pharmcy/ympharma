export function exactReportCount(result: { count: number | null; error: unknown }): number {
  if (result.error || result.count === null || !Number.isSafeInteger(result.count) || result.count < 0) {
    throw new Error('Report count unavailable')
  }
  return result.count
}
