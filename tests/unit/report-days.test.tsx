import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { format } from 'date-fns'
import { isReportDay } from '@/components/pga/report-days'
import { DatePicker } from '@/components/ui/date-picker'

describe('isReportDay', () => {
  it('allows Sundays and Christmas Day 2026 only', () => {
    const open = Array.from({ length: 31 }, (_, i) => new Date(2026, 11, i + 1))
      .filter(isReportDay)
      .map((d) => d.getDate())
    expect(open).toEqual([6, 13, 20, 25, 27])
  })
})

describe('DatePicker', () => {
  it('lets Christmas Day be picked but not the day before', async () => {
    const onChange = vi.fn()
    render(<DatePicker value={new Date(2026, 11, 20)} onChange={onChange} />)
    fireEvent.click(screen.getByRole('button'))

    const day = async (n: number) =>
      (await screen.findByText(String(n), { selector: 'button' })) as HTMLButtonElement
    expect((await day(24)).disabled).toBe(true)
    const christmas = await day(25)
    expect(christmas.disabled).toBe(false)

    fireEvent.click(christmas)
    expect(format(onChange.mock.calls[0][0], 'yyyy-MM-dd')).toBe('2026-12-25')
  })
})
