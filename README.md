# Task Manager API — Backend API Development

**DecodeLabs Industrial Training Kit — Project 2 | Batch 2026**

A lightweight, well-documented REST API built with Node.js and Express, demonstrating core backend engineering principles: statelessness, input validation, semantic HTTP status codes, and RESTful resource naming.

> "This track isn't about visual flair — it's about the application's brain." — Project 2 brief

## Live Demo Flow

Run the server, then hit `http://localhost:3000` for a self-documenting index of all available endpoints.

## Tech Stack

- **Node.js** + **Express** — server & routing
- **CORS** — cross-origin support for frontend integration
- In-memory data store (swappable for MongoDB/PostgreSQL later — storage is decoupled from business logic)
- Zero-dependency smoke tests using Node's built-in `fetch`

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# Server runs at http://localhost:3000

# 3. Run the test suite
npm test
```

## API Endpoints

| Method | Endpoint          | Description                          | Success Code |
|--------|-------------------|---------------------------------------|--------------|
| GET    | `/api/tasks`       | List all tasks                        | 200          |
| GET    | `/api/tasks?completed=true` | Filter tasks by completion status | 200 |
| GET    | `/api/tasks/:id`   | Get a single task by id               | 200          |
| POST   | `/api/tasks`       | Create a new task                     | 201          |
| PUT    | `/api/tasks/:id`   | Update an existing task               | 200          |
| DELETE | `/api/tasks/:id`   | Delete a task                         | 204          |

### Example: Create a task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Deploy the API", "priority": "high"}'
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Task created successfully.",
  "data": {
    "id": 3,
    "title": "Deploy the API",
    "completed": false,
    "priority": "high",
    "createdAt": "2026-07-14T10:00:00.000Z"
  }
}
```

## Status Codes Used (and why)

| Code | Meaning | When it's returned |
|------|---------|---------------------|
| 200 | OK | Successful GET/PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation failure (missing/invalid fields) |
| 404 | Not Found | Task id or route doesn't exist |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server-side failure |

## Design Principles Applied

- **Never trust the client** — every write request passes through validation middleware *before* touching business logic (syntactic check: is the shape correct? semantic check: is the value valid?).
- **Resources are nouns, methods are verbs** — `/api/tasks`, not `/getTasks` or `/createTask`.
- **Statelessness** — no server-side session; every request carries everything needed to process it.
- **Separation of concerns** — routes → controllers → data layer, each with a single responsibility.
- **Documentation as a contract** — this README plus the self-describing root endpoint (`GET /`) mean the API explains itself.

## Project Structure

```
decodelabs-project2/
├── server.js              # App entry point, global middleware, error handling
├── routes/
│   └── tasks.js            # RESTful route definitions
├── controllers/
│   └── taskController.js   # Request/response logic
├── middleware/
│   ├── validate.js         # Input validation (the "gatekeeper")
│   └── rateLimiter.js      # Basic rate limiting (429 handling)
├── data/
│   └── tasks.js             # In-memory data store
├── tests/
│   └── api.test.js          # Smoke tests (no external test framework needed)
├── package.json
└── README.md
```

## Notes / Next Steps

- Swap the in-memory store in `data/tasks.js` for a real database without touching routes or controllers.
- Add authentication (AuthN) and authorization (AuthZ) middleware for protected routes.
- Add OpenAPI/Swagger docs for interactive API exploration.

---
Built as part of the DecodeLabs Full Stack Development Internship — Project 2: Backend API Development.
