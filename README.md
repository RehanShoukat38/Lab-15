# BugTracker — Full Stack Web Development (Lab 15)

![CI/CD Pipeline](https://github.com/student/lab15-bugtracker/actions/workflows/ci.yml/badge.svg)

A full-stack **Bug Tracker** application built with **Node.js + Express** (backend) and **React + Vite + React Router** (frontend), following Agile Scrum practices and automated CI/CD with GitHub Actions.

---

## Project Structure

```text
lab15-bugtracker/
├── .github/workflows/ci.yml
├── client/                  # React + Vite frontend
├── server/                  # Express REST API + Node tests
├── docs/                    # API docs, backlog, sprint report, screenshots
└── README.md
```

---

## Run Instructions

### 1. Start the Backend (`server/`)
```bash
cd server
npm install
npm run dev
```
The API runs on `http://localhost:5000`. To run tests:
```bash
npm test
```

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
The Vite dev server runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

---

## Frontend Routes

| Path | Page | Description |
|---|---|---|
| `/` | Dashboard | Summary counts per status (`open`, `in-progress`, `resolved`) and high/critical bugs |
| `/bugs` | Bug List | Filterable table synced to URL (`?status=`, `?severity=`, `?q=`) |
| `/bugs/new` | Report Bug | Create a new bug with server-side validation feedback |
| `/bugs/:id` | Bug Details | Full bug details, edit link, and delete with confirmation |
| `/bugs/:id/edit` | Edit Bug | Update existing bug fields via `PUT` |
| `/board` | Sprint Board | 3-column Kanban board with sprint selector, `PATCH` moves, and burndown chart |
| `*` | Not Found | 404 fallback page |

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/bugs` | List bugs (`?status=`, `?severity=`, `?q=`, `?page=&limit=`) |
| GET | `/api/bugs/:id` | Get bug by ID |
| POST | `/api/bugs` | Create a new bug |
| PUT | `/api/bugs/:id` | Replace an existing bug |
| PATCH | `/api/bugs/:id` | Partially update a bug |
| DELETE | `/api/bugs/:id` | Delete a bug |

See [docs/api.md](docs/api.md) for validation rules and `curl` examples.

---

## Reflection Questions

1. **Why does `fetch` not reject for a 404 response, and how does your `api.js` handle it?**  
   `fetch()` only rejects on network failures or aborted requests; HTTP error statuses like `404` or `400` still resolve with `res.ok === false`. In `client/src/services/api.js`, we explicitly check `if (!res.ok)`, parse the JSON error payload, attach `status` and `errors` to a thrown `Error`, and handle `204 No Content` before calling `res.json()`.

2. **What is the difference between URL params, search params and location state? Give one example of each from your app.**  
   URL params are dynamic path segments (e.g., `/bugs/:id` in `BugDetailPage` read via `useParams()`). Search params are query string key-value pairs after `?` (e.g., `/bugs?status=open&q=Safari` in `BugListPage` managed with `useSearchParams()`). Location state is transient in-memory data passed via `navigate(path, { state })` without appearing in the URL (useful for passing a temporary banner message after redirecting).

3. **Explain CORS. Why does the Vite proxy remove the need for it during development?**  
   Cross-Origin Resource Sharing (CORS) is a browser security mechanism that blocks JavaScript from calling an API on a different origin (protocol, host, or port) unless the server sends `Access-Control-Allow-Origin`. During development, Vite's proxy forwards `/api` requests from `localhost:5173` to `localhost:5000` on the server side, so the browser sees every request as same-origin (`localhost:5173`).

4. **What is a race condition in data fetching and how does `AbortController` prevent it?**  
   A race condition happens when an earlier, slower request resolves after a newer request and overwrites fresh UI state with stale data (for example, typing fast in the search box). `useFetch` creates a new `AbortController` per effect run and calls `controller.abort()` in the cleanup function, cancelling the outdated `fetch` before the new one completes.

5. **What is the difference between `PUT` and `PATCH`? Which one does the board use, and why?**  
   `PUT` replaces the entire resource and requires all fields to be sent, whereas `PATCH` applies a partial update to only the specified fields. The Sprint Board uses `PATCH /api/bugs/:id` with `{ status }` because moving a card between columns only changes its status without resending title, description, or sprint.

6. **Explain the roles in Scrum and what a sprint goal is. How did you decide your Sprint 1 scope?**  
   Scrum defines three roles: Product Owner (prioritizes the backlog and maximizes value), Scrum Master (facilitates the process and removes blockers), and Developers (deliver the increment). A sprint goal is a concise objective that guides what the team commits to delivering in the sprint. We scoped Sprint 1 to 21 story points by selecting the core end-to-end CRUD, routing, board, and CI/CD stories that fit a single-developer sprint capacity.

7. **What is the difference between Continuous Integration, Continuous Delivery and Continuous Deployment? Which does your pipeline implement?**  
   Continuous Integration (CI) automatically tests and builds every commit/PR; Continuous Delivery prepares a verified build artifact ready for manual release; Continuous Deployment automatically releases every passing `main` build to production. Our pipeline implements Continuous Integration plus Continuous Delivery (building and uploading `client-dist` and running the `deploy` summary job on `main`).

8. **Why use `npm ci` instead of `npm install` in a pipeline?**  
   `npm ci` installs exact dependency versions strictly from `package-lock.json`, deletes `node_modules` for a clean reproducible environment, and fails if `package.json` and `package-lock.json` are out of sync—making CI builds faster and deterministic.
