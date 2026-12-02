import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

/**
 * Pure-logic tests only (node environment, no DOM, no database). `TZ` is pinned to Vietnam so
 * date tests exercise the UTC+7 offset regardless of the machine that runs them.
 */
export default defineConfig({
  test: {
    name: 'web',
    environment: 'node',
    include: ['src/**/*.test.ts'],
    env: { TZ: 'Asia/Ho_Chi_Minh' },
  },
  resolve: {
    alias: { '@': resolve(__dirname, 'src') },
  },
})
