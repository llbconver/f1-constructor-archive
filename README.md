# F1 Constructor Archive

An independent, bilingual and curated archive of the eleven teams on the 2026 Formula One grid and the entry lineages behind them.

## Run locally

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run build
npm run test:e2e
```

The catalog is static and typed. Each current-team lineage lives in `src/data/catalog/lineages/` and is aggregated by `src/data/catalog/index.ts`.

Historic image credits link to Wikimedia Commons. When a suitable licensed photograph is unavailable, the archive uses a clearly labelled local editorial render in `public/images/editorial/`; these renders are not presented as historical photographs or exact engineering reconstructions.

Shareable Hash Router routes are available under `#/en` and `#/zh`. Legacy unprefixed routes redirect to the visitor's saved or browser-preferred language.
