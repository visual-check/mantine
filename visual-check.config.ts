import { defineConfig } from '@visual-check/cli'

export default defineConfig({
  storybooks: {
    'mantine-a91763c0e2': { url: 'http://127.0.0.1:2356' },
  },
  clock: '2026-01-15T10:00:00Z',
  randomSeed: 42,
})
