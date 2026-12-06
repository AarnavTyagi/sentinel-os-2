# Sentinel OS Mark-2: Changelog

Everything changed since Version 1 (tagged `v1.0` in Git).

| Feature | Version 1 | Mark-2 | Technology used | Why it is better |
|---|---|---|---|---|
| Version label | Sidebar said "Smart City Console" | Sidebar says "Mark-2" | React (JSX edit) | Easy to tell the two versions apart in a demo |
| Data persistence | Complaints and citizens reset on every refresh | Data is saved and survives refresh | localStorage via a storage utility | Work is not lost, closer to a real system |
| Role permissions | Role only changed a label; every user could create and resolve | Buttons are hidden based on the user's role | React Context, reusable PermissionGate component, conditional rendering | A viewer can no longer change city data, which is how real control rooms work |
| Protected routes | Any logged-in user could open any page by typing its URL | Pages check the user's role first and show a No Access page when blocked | React Router, ProtectedRoute wrapper component, permission table in Context | Hiding buttons is not security; guarding the page itself protects citizen personal data |
| Alert center | Three hardcoded alerts and an always-on red dot | Alerts are calculated from live traffic, hospital and complaint data, with unread count, read state that persists, and click-through to the right page | Custom hook (useAlerts), derived state, Promise.all, localStorage, React Router | The bell now reflects the real state of the city, so operators see problems when they exist and not before |
| Tables | All rows on one page, no way to take data out | Pagination (8 per page) and CSV export of the currently filtered rows | Reusable Table component props, useMemo, useEffect, Blob and URL.createObjectURL browser APIs | Staff can work through long lists page by page and hand the data to other departments in Excel |
| Weather | Weather service existed but was never shown; a "live sensor feed" label had no real data behind it | Live Chandigarh weather card with auto refresh, loading and error states, Retry button, and a rule-based operational note | Third-party REST API (Open-Meteo) via Axios, useEffect with cleanup, setInterval, async state handling | Weather directly affects traffic, drainage and hospital load, so operators get real conditions instead of a placeholder |
| Loading and reliability | All pages in one bundle 933 kb, and one crash in any page blanked the whole app | Pages load on demand 389 kB, and a crash shows a recovery screen while the rest of the app keeps working | React.lazy, Suspense, code splitting, error boundary (class component), Vite build | Faster first load on slow networks, and a bug in one module no longer takes the control room offline |


## Mark-3 (Evaluation III)

| Feature | Mark-2 | Mark-3 | Technology used | Why it is better |
|---|---|---|---|---|
| Automated tests | Everything checked by hand | 10 automated tests for the alert logic and permission gating, run with npm test | Vitest, React Testing Library, jsdom | Changes can be verified in seconds, and permission rules cannot silently break |

| Configuration | City name, coordinates and weather API address typed into several files | One config file reading environment variables, with safe defaults and a documented .env.example | Vite env variables (import.meta.env), a central config module | The same build can be pointed at another city or API without editing code, which is standard production practice |

| Global state | Alert state lived inside a hook, so every component got its own private copy | One Zustand store shared by the whole app, with the same hook API so no page had to change | Zustand, selectors, a custom hook as a thin wrapper, tests for the store | Any component can show or change alerts and stay in sync, with far less code than Redux |