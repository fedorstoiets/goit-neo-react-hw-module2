# Sip Happens Café — Feedback Widget

Neoversity React homework: Theme 4 (State and Forms), Module 2.

A React feedback widget built with Vite and CSS Modules. Visitors can rate café service as Good, Neutral or Bad. The app calculates total feedback and the rounded positive percentage, displays statistics only when feedback exists, and restores feedback from localStorage after refresh. Reset clears all counts.

## Run locally

Use Node.js 22.12+ (or a compatible newer release) and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite.

## Quality checks

```bash
npm run format:check
npm run lint
npm test
npm run build
```

Use `npm run format` to format all source files.

The automated tests cover the empty view, each feedback category, derived statistics, persistence, reset and recovery from invalid saved data.

## Components

- `App` — holds feedback state, calculates statistics and manages localStorage.
- `Description` — café heading and feedback instructions.
- `Options` — Good, Neutral, Bad and conditional Reset buttons.
- `Feedback` — feedback counts, total and positive percentage.
- `Notification` — empty-state message.

Every component has its own JSX file and CSS module and uses a default export.

## Deployment

Import the GitHub repository into Vercel using the Vite framework preset. The configured output directory is `dist`. Deployment is pending.
