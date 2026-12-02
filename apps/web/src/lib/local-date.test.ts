import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { localDateKey } from './local-date'

describe('localDateKey (TZ=Asia/Ho_Chi_Minh)', () => {
  beforeEach(() => {
    process.env.TZ = 'Asia/Ho_Chi_Minh'
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('runs in the Vietnam timezone, so the cases below mean something', () => {
    expect(new Date('2026-12-02T23:30:00Z').getTimezoneOffset()).toBe(-420)
  })

  it('returns the local day for "now" at 06:30 local (form default date)', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-02T23:30:00Z'))

    expect(localDateKey(new Date())).toBe('2026-12-03')
  })

  it('returns the local day for an API instant at 06:30 local (entry date)', () => {
    expect(localDateKey(new Date('2026-12-02T23:30:00.000Z'))).toBe('2026-12-03')
  })

  it.each([
    ['2026-12-02T16:59:00.000Z', '2026-12-02'], // 23:59 local
    ['2026-12-02T17:00:00.000Z', '2026-12-03'], // 00:00 local
    ['2026-12-02T23:59:00.000Z', '2026-12-03'], // 06:59 local
    ['2026-12-03T00:00:00.000Z', '2026-12-03'], // 07:00 local
  ])('%s -> %s at the day boundaries', (instant, expected) => {
    expect(localDateKey(new Date(instant))).toBe(expected)
  })

  it('round-trips the submit path (local midday -> ISO -> local day)', () => {
    const iso = new Date('2026-12-03T12:00:00').toISOString()

    expect(localDateKey(new Date(iso))).toBe('2026-12-03')
  })

  it('zero-pads month and day', () => {
    expect(localDateKey(new Date('2026-01-05T12:00:00'))).toBe('2026-01-05')
  })
})
