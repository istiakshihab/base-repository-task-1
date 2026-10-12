# Vibe Coding Study — Starter Template

A pre-configured Vite + React project for study participants.

## Getting Started

```bash
npm install
npm run dev
```

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at `http://localhost:5173` |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

## What's Included

- **React 19** + **Vite** with HMR
- **Vitest** + **React Testing Library** + **jsdom** — test suite ready to go
- `src/data/seedRuns.js` — example runs for the Run Log task (dates are generated relative to today)
- `src/__tests__/` — place test files here (or colocate as `<Component>.test.jsx`)

## Testing

Tests use Vitest with jsdom. The setup file (`src/setupTests.js`) imports `@testing-library/jest-dom` so all DOM matchers are available globally.

Run a single test file:
```bash
npx vitest run src/__tests__/myFeature.test.jsx
```
