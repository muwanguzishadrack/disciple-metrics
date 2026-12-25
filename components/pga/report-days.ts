import { format } from 'date-fns'

/** Non-Sunday dates (YYYY-MM-DD) that also have a PGA report. */
export const SPECIAL_REPORT_DATES: readonly string[] = [
  '2026-12-25', // Christmas Day (Friday)
]

/** True when a PGA report can exist for this local calendar date. */
export function isReportDay(date: Date): boolean {
  return date.getDay() === 0 || SPECIAL_REPORT_DATES.includes(format(date, 'yyyy-MM-dd'))
}
