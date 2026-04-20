# Portfolio Project Decisions

## 2026-04-21

| Decision | Rationale |
|----------|-----------|
| Used `next.config.mjs` instead of `next.config.ts` | Next.js 14.2.29 does not support TypeScript config files |
| Used ESM export instead of CommonJS | `.mjs` extension requires ESM module syntax |
| Output set to `export` | Static site generation for portfolio |
| Images unoptimized | Required when using `output: 'export'` |
