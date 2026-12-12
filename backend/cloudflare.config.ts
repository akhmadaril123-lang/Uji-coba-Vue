import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'backend',
    compatibilityDate: '2026-12-08',
    entrypoint,
    env: {
      DB: bindings.d1({
        id: 'a03304c6-ecaf-47a1-ab8e-744f6b97772a',
      }),
    },
  },
})