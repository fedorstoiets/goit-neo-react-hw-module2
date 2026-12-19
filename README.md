# React Homework — Module 2: State and Forms

GoIT Neoversity • Topic 4: State and Forms

**Sip Happens Café** is a single-page feedback widget for collecting customer
ratings of café service. The application demonstrates React state, event
handlers, derived values, conditional rendering, effects, and localStorage
persistence.

## Submission links

- [GitHub repository](https://github.com/fedorstoiets/goit-neo-react-hw-module2)
- [Live application on Vercel](https://goit-neo-react-hw-module2-lime.vercel.app/)
- [Download the latest repository ZIP](https://github.com/fedorstoiets/goit-neo-react-hw-module2/archive/refs/heads/main.zip)

## Implemented functionality

- Collect individual **Good**, **Neutral**, and **Bad** feedback.
- Start with zero feedback and show the notification “No feedback yet”.
- Show statistics and the **Reset** button only when feedback exists.
- Calculate the total number of votes and the rounded percentage of positive
  feedback automatically.
- Reset all counts, hide the statistics and Reset button, and restore the
  empty-state notification.
- Preserve feedback across page reloads using localStorage.
- Recover gracefully from missing, malformed, or invalid saved feedback.
- Adapt the layout to desktop and mobile screens.

The title and feedback instructions use the exact text required in the
assignment.

## Component architecture

| Component      | Props                                                         | Responsibility                                                      |
| -------------- | ------------------------------------------------------------- | ------------------------------------------------------------------- |
| `App`          | None                                                          | Owns feedback state, calculates statistics, and handles persistence |
| `Description`  | None                                                          | Renders the café title and instructions                             |
| `Options`      | `updateFeedback`, `resetFeedback`, `totalFeedback`            | Renders category buttons and conditionally renders Reset            |
| `Feedback`     | `good`, `neutral`, `bad`, `totalFeedback`, `positiveFeedback` | Displays counts, total, and positive percentage                     |
| `Notification` | None                                                          | Displays “No feedback yet” when there are no votes                  |

All React components use default exports and are located in matching folders
with dedicated JSX and CSS Module files.

## State management

The root `App` component owns a single state object:

```js
{ good: 0, neutral: 0, bad: 0 }
```

The feedback buttons invoke `updateFeedback(feedbackType)` through props. The
handler uses the functional state setter to increment the selected category
without mutating the existing state object. The reset handler restores the
initial values.

The total and positive percentage are derived from the current state; they
are not stored separately:

```js
const totalFeedback = good + neutral + bad;
const positiveFeedback = totalFeedback > 0 ? Math.round((good / totalFeedback) * 100) : 0;
```

The application only displays `Feedback` when `totalFeedback > 0`; otherwise,
it renders `Notification`. The same total controls the visibility of Reset
in `Options`.

## Persistence

The `useState` lazy initializer reads the saved feedback from localStorage under
the key `sip-happens-feedback`. If saved data is missing or invalid, the state
starts at zero. A `useEffect` saves the state whenever it changes, including
after a reset.

Only the three vote counts are stored. Calculated statistics are recalculated
on every render. No backend, API key, or environment variables are required.

## Technology stack

- React 19 — functional components, JSX, `useState`, and `useEffect`.
- Vite 7 — development server and optimized production build.
- CSS Modules — component-scoped responsive styles.
- ESLint and Prettier — code quality and consistent formatting.
- Vitest and React Testing Library — automated behavior tests.
- GitHub Actions — continuous integration on pushes and pull requests.
- Vercel — production hosting.

## Project structure

```text
goit-neo-react-hw-module2/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── components/
│   │   ├── App/
│   │   │   ├── App.jsx
│   │   │   ├── App.module.css
│   │   │   └── App.test.jsx
│   │   ├── Description/
│   │   │   ├── Description.jsx
│   │   │   └── Description.module.css
│   │   ├── Feedback/
│   │   │   ├── Feedback.jsx
│   │   │   └── Feedback.module.css
│   │   ├── Notification/
│   │   │   ├── Notification.jsx
│   │   │   └── Notification.module.css
│   │   └── Options/
│   │       ├── Options.jsx
│   │       └── Options.module.css
│   ├── index.css
│   └── main.jsx
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Run locally

Use Node.js 22.12+ (or a compatible newer release) and npm.

```bash
git clone https://github.com/fedorstoiets/goit-neo-react-hw-module2.git
cd goit-neo-react-hw-module2
npm ci
npm run dev
```

Open the local URL displayed by Vite (normally `http://localhost:5173/`).

## Quality checks

```bash
npm run format:check
npm run lint
npm test
npm run build
```

| Command                | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the development server                   |
| `npm run format`       | Apply Prettier formatting                      |
| `npm run format:check` | Verify code formatting                         |
| `npm run lint`         | Check JavaScript and JSX                       |
| `npm test`             | Run the automated Vitest tests                 |
| `npm run build`        | Generate optimized production files in `dist/` |
| `npm run preview`      | Preview the production build locally           |

All eight automated tests pass. They cover the empty view, all feedback
categories, derived statistics and rounded percentage, persistence, reset,
and recovery from three types of invalid saved data.

The GitHub Actions CI workflow runs installation, formatting checks, lint,
tests, and the production build.

## Acceptance checklist

- [x] Repository is named `goit-neo-react-hw-module2`.
- [x] Both source and live application URLs are provided.
- [x] The project uses Vite.
- [x] The live Vercel page was tested with no browser console errors or warnings.
- [x] Each component has a matching folder, JSX file and CSS Module file.
- [x] All components use default exports.
- [x] JavaScript and JSX pass ESLint, and Prettier formatting is verified.
- [x] Component styling uses CSS Modules.
- [x] Feedback state, conditional rendering, reset, statistics and persistence
      satisfy all six assignment steps.

## Live browser verification

The deployed application returned HTTP 200. A Chromium smoke test confirmed
that all three buttons update the statistics, percentages round correctly,
feedback survives a page reload, the Reset button clears and persists the
counts, and the mobile layout fits a 360-pixel viewport. No browser console
errors, warnings, or failed network requests were observed.

## Deployment

The app is deployed on Vercel from the GitHub repository. The configuration
in `vercel.json` specifies Vite as the framework, `npm run build` as the build
command, and `dist` as the output directory. No environment variables are needed.

Changes pushed to the production branch (`main`) can be deployed automatically
by Vercel.
