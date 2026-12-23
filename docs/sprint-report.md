# Sprint 1 Report — BugTracker

## Sprint Goal
Deliver a working end-to-end Bug Tracker with REST API CRUD, React Router navigation, URL-synced filtering, and an interactive Sprint Board.

## Planned vs Completed Points
| Story | Points Planned | Points Completed | Status |
|---|---:|---:|---|
| Story 1: Bug REST API & Server Validation | 5 | 5 | Done |
| Story 2: Dashboard & Bug List with URL Filters | 3 | 3 | Done |
| Story 3: Report & Edit Bug Forms with Inline Errors | 5 | 5 | Done |
| Story 4: Bug Details & Safe Deletion | 2 | 2 | Done |
| Story 5: Interactive Sprint Board with PATCH & Burndown | 3 | 3 | Done |
| Story 6: API Documentation & CI/CD Pipeline | 3 | 3 | Done |
| **Total** | **21** | **21** | **100% Completed** |

## Definition of Done (DoD)
- Code implemented on a feature branch and merged to `main` via Pull Request (`Closes #n`).
- Server unit tests (`npm test`) pass with zero failures.
- Client passes `npm run lint` and `npm run build` with zero errors or warnings.
- Documentation (`README.md`, `docs/api.md`, `docs/backlog.md`) updated.
- GitHub Actions CI pipeline is green on `main`.

## Sprint Retrospective
- **What went well:** Separating `src/services/api.js` and `useFetch` with `AbortController` kept all pages clean and prevented stale filter race conditions.
- **What could be improved:** Initial PR #2 caught a missing ESLint rule and a failing test case, which delayed the merge until fixed.
- **One concrete action for Sprint 2:** Run `npm test && npm run lint && npm run build` locally before pushing any feature branch commit.
