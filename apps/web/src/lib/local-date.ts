/**
 * `YYYY-MM-DD` in the viewer's LOCAL calendar.
 *
 * Not `toISOString().slice(0, 10)`: that reports the UTC day, and Vietnam is UTC+7, so between
 * 00:00 and 06:59 local the UTC day is still yesterday. Same rule as `dueDateFor` in
 * `apps/api/src/domain/opportunity/next-step-due-date.ts`.
 */
export function localDateKey(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
