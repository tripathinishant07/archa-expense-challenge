# Archa Coding Challenge – Expense Admin Tool

A small full-stack internal admin tool for managing Expense Categories and Expense Codes.

The focus of this implementation is clarity, pragmatic design, and strong engineering judgment within a time boxed environment.

---

## Screenshots

### Main View
![Main UI](docs/screenshots/main.png)

---

## System Flow

User → React UI → API → Django View → Serializer → Database

---

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm 9+

---

## Stack

- **Backend:** Django, Django REST Framework, SQLite
- **Frontend:** React, TypeScript, Vite
- **Testing:** pytest, Vitest, React Testing Library

---

## What It Does

- Lists all expense categories
- Selects a category to view its expense codes
- Adds new categories
- Edits category name and active state
- Adds codes to a category
- Edits code description and active state
- Displays active vs inactive states clearly
- Includes loading states and basic error handling
- Uses **pessimistic updates** (UI updates after API success)

---

## Project Structure

```text
.
├── backend
│   ├── config/                # Django project configuration
│   ├── expenses/              # Core app (models, serializers, views)
│   │   ├── management/        # Seed data command
│   │   └── migrations/
│   ├── tests/                 # Backend tests (pytest)
│   └── db.sqlite3
│
├── frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── *.tsx
│   │   │   └── *.test.tsx     # Component tests (colocated)
│   │   ├── assets/
│   │   └── test/              # Test setup (Vitest)
│   └── node_modules/
│
└── README.md
```

---

## How to Run

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py seed_data
python manage.py runserver
```

- Runs at: `http://127.0.0.1:8000`
- Uses SQLite (`backend/db.sqlite3`)
- Demo data is seeded via a management command

---

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

- Runs at: `http://localhost:5173`
- Communicates directly with the backend API

---

## API Endpoints

- `GET /categories`
- `POST /categories`
- `PUT /categories/{id}`
- `GET /categories/{id}/codes`
- `POST /categories/{id}/codes`
- `PUT /codes/{id}`

---

## Testing

### Backend

```bash
cd backend
source .venv/bin/activate
pytest
```

### Frontend

```bash
cd frontend
npm test
```

### Test Strategy

The test suite is intentionally **minimal but meaningful**, aligned with the time constraints:

- Backend:
  - One success case (valid category creation)
  - One failure case (validation error)
- Frontend:
  - One component test validating rendering and state mapping
- No snapshot-only tests are used

---

## Trade-offs Due to Time Constraints

- Used **DRF generic class based views** instead of viewsets/routers to keep the API explicit and easy to review
- Kept the frontend as a **single page admin tool** with local component state
- Focused validation on required cases:
  - empty values
  - duplicate category names
  - duplicate codes within a category
  - correct 400 vs 404 behaviour
- Used **pessimistic updates** to simplify frontend state handling
- Added **selective tests** rather than broad coverage
- Deferred non-essential features:
  - authentication and authorization
  - pagination and search
  - audit logging
  - concurrency control

---

## Production Improvements

### Backend
- Move configuration to environment variables
- Replace SQLite with Postgres
- Add structured logging and monitoring
- Add API documentation (OpenAPI/Swagger)
- Add pagination, filtering, and search
- Add audit fields (`created_at`, `updated_at`, etc.)

### Frontend
- Improve form UX and validation feedback
- Introduce reusable UI components
- Improve error handling and user messaging

### System-Level
- Add authentication and role-based permissions
- Add observability (metrics, tracing, alerts)
- Introduce caching for frequently accessed data
- Add CI/CD pipeline and deployment setup

---

## Authentication and Permissions (Production Approach)

- Implement authentication at the API layer (session or token-based)
- Use **role-based access control (RBAC)**
- Enforce permissions on the backend, not just the UI
- Restrict create and update actions to authorised users

---

## Concurrency and Conflicting Updates

Current approach:
- Pessimistic UI updates (wait for server response)

Production approach:
- Add `updated_at` field
- Require clients to send the last known version
- Reject stale updates with `409 Conflict`
- Provide clear UI feedback for conflicts

---

## Scaling Considerations

To handle larger datasets:

- Add pagination to all list endpoints
- Add indexes on:
  - category name
  - active state
  - code + category combinations
- Avoid rendering large lists on the frontend (use pagination or virtualization)
- Cache frequently accessed data where appropriate
- Use Postgres for better performance and concurrency

---

## Assumptions

- Category names are globally unique
- Expense codes are unique within a category
- No authentication is required (as per challenge scope)
- This is an internal admin tool, so UX prioritises clarity over polish

---

## Local Development Notes

- CORS is configured permissively for local development
- In production, CORS would be restricted to approved frontend origins only

---

## End-of-Day Status Update

Hi team,

Today I completed the initial full-stack implementation for the expense admin tool.

On the backend, I implemented APIs for listing, creating, and updating categories and expense codes. I added validation, ensured correct 400 vs 404 behaviour, and included seed data for easier local setup.

On the frontend, I built a single page admin interface that supports category selection, code listing, and add/edit workflows. Loading states, basic error handling, and active/inactive indicators are included.

I kept the implementation intentionally lightweight to stay within the time box and focused on correctness and clarity rather than polish. I also added a small set of meaningful tests on both backend and frontend.

If I had more time, I would improve form UX, expand test coverage, and introduce authentication, concurrency handling, and pagination for a production ready system.
