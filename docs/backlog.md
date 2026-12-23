# Product Backlog — BugTracker

## Sprint 1 Plan
- **Sprint Goal:** Deliver a working end-to-end Bug Tracker with REST API CRUD, React Router navigation, URL-synced filtering, and an interactive Sprint Board.
- **Sprint Capacity:** 21 story points

---

### Story 1: Bug REST API & Server Validation (5 pts) — `feature`
**As a** developer,  
**I want** a REST API with CRUD endpoints and strict server-side validation,  
**So that** bug data stays consistent and invalid requests return structured JSON errors.

**Acceptance Criteria:**
- **Given** a valid bug payload, **When** `POST /api/bugs` is called, **Then** the server returns `201` with the created bug.
- **Given** an invalid title (<5 chars) or sprint (>52), **When** `POST /api/bugs` is called, **Then** the server returns `400` with `{ message, errors }`.
- **Given** an unknown bug ID or route, **When** requested, **Then** the server returns `404` in JSON format.

---

### Story 2: Dashboard & Bug List with URL Filters (3 pts) — `feature`
**As a** QA engineer,  
**I want** to view bug counts on a dashboard and filter the bug list by status, severity, and title search,  
**So that** I can quickly locate high-priority defects and share filtered URLs.

**Acceptance Criteria:**
- **Given** bugs exist in memory, **When** I visit `/`, **Then** I see counts for `open`, `in-progress`, and `resolved`.
- **Given** I select `status=open` and type `"Safari"`, **When** I refresh `/bugs`, **Then** the filters remain active via `useSearchParams`.

---

### Story 3: Report & Edit Bug Forms with Inline Errors (5 pts) — `feature`
**As a** team member,  
**I want** to create and edit bugs with server-side validation errors shown next to each field,  
**So that** I can fix mistakes immediately without losing form state.

**Acceptance Criteria:**
- **Given** I submit a 3-character title on `/bugs/new`, **When** the server returns `400`, **Then** the error appears under the Title input.
- **Given** a request is in flight, **When** submitting, **Then** the Submit button is disabled until the response arrives.

---

### Story 4: Bug Details & Safe Deletion (2 pts) — `feature`
**As a** developer,  
**I want** to inspect full bug details and delete resolved or duplicate bugs after confirmation,  
**So that** the backlog stays clean and accidental deletions are prevented.

**Acceptance Criteria:**
- **Given** I am on `/bugs/:id`, **When** I click Delete and confirm, **Then** `DELETE /api/bugs/:id` runs and redirects to `/bugs`.
- **Given** I visit `/bugs/9999`, **When** the API returns `404`, **Then** a "Bug not found" message is displayed.

---

### Story 5: Interactive Sprint Board with PATCH & Burndown (3 pts) — `feature`
**As a** Scrum Master,  
**I want** a 3-column Sprint Board filtered by sprint number with one-click status transitions,  
**So that** the team can track sprint progress in real time.

**Acceptance Criteria:**
- **Given** Sprint 1 is selected on `/board`, **When** I click "Move to Resolved" on a card, **Then** `PATCH /api/bugs/:id` updates the status and moves the card immediately.

---

### Story 6: API Documentation & CI/CD Pipeline (3 pts) — `docs`
**As a** maintainer,  
**I want** complete API documentation and automated GitHub Actions checks on every PR,  
**So that** regressions are caught before merging to `main`.

**Acceptance Criteria:**
- **Given** a PR is opened against `main`, **When** CI runs, **Then** server tests pass on Node 20 & 22 and client lint + build succeed.
