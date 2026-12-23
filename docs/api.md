# BugTracker REST API Documentation

Base URL: `http://localhost:5000/api`

## Endpoints

| Method | Endpoint | Description | Success Status | Error Statuses |
|---|---|---|---|---|
| GET | `/api/health` | API health check | 200 | — |
| GET | `/api/bugs` | List bugs (supports `?status=`, `?severity=`, `?q=`, `?page=&limit=`) | 200 | — |
| GET | `/api/bugs/:id` | Get a single bug by ID | 200 | 404 |
| POST | `/api/bugs` | Create a new bug | 201 | 400 |
| PUT | `/api/bugs/:id` | Replace an existing bug | 200 | 400, 404 |
| PATCH | `/api/bugs/:id` | Partially update a bug (e.g., status) | 200 | 400, 404 |
| DELETE | `/api/bugs/:id` | Delete a bug | 204 | 404 |

## Validation Rules

- `title`: required string, 5 to 100 characters
- `severity`: one of `low`, `medium`, `high`, `critical`
- `status`: one of `open`, `in-progress`, `resolved`
- `sprint`: whole number between `1` and `52`

Validation errors return HTTP `400` with JSON:
```json
{
  "message": "Validation failed",
  "errors": {
    "title": "Title must be between 5 and 100 characters"
  }
}
```

## curl Examples

### GET
```bash
curl -s "http://localhost:5000/api/bugs?status=open&severity=critical"
```

### POST
```bash
curl -X POST http://localhost:5000/api/bugs \
  -H "Content-Type: application/json" \
  -d '{"title":"Checkout button freezes on submit","description":"Occurs on Safari","severity":"high","status":"open","assignee":"Ayesha Khan","sprint":1}'
```

### PUT
```bash
curl -X PUT http://localhost:5000/api/bugs/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Login button unresponsive on Safari mobile","description":"Updated repro steps","severity":"critical","status":"in-progress","assignee":"Ayesha Khan","sprint":1}'
```

### PATCH
```bash
curl -X PATCH http://localhost:5000/api/bugs/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'
```

### DELETE
```bash
curl -i -X DELETE http://localhost:5000/api/bugs/1
```
