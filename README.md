# Personal Task Manager

## Demo Video
[Watch the Task 8 walkthrough (Unlisted)](https://drive.google.com/file/d/1JkE637Jd4pVoDXv4aiRJdFc6mOngPxrY/view?usp=sharing)

## 1. Project Brief
- **Problem:** Personal productivity tools are often overloaded with enterprise features. This project provides a simple, distraction-free tool to track daily tasks and deadlines.
- **Target User:** Students and professionals who need a lightweight daily to-do list without complex project management tools.

## 2. Tech Stack
- Frontend: React + Vite + React Router + Axios + Vitest
- Backend: Ruby on Rails API + SQLite3 + RSpec
- API base path: `/api/v1/tasks`

## 3. Setup & Run (Fresh Clone)
~~~bash
git clone https://github.com/qingxuan0611-cmyk/Task5_TASKMANAGER.git
cd Task5_TASKMANAGER

# Backend
cd backend
bundle install
bin/rails db:migrate
bin/rails db:seed
bin/rails s

# Frontend (open a new terminal)
cd frontend
npm install
npm run dev
~~~

Open the frontend URL shown by Vite (usually http://localhost:5173).

## 4. Run Tests
~~~bash
# Backend
cd backend
bundle exec rspec

# Frontend
cd frontend
npm test
~~~
Expected: backend RSpec suite passes (3 examples, 0 failures) and frontend Vitest suite passes.

## 5. Data Model & ER Diagram
Full ER diagram: `backend/docs/ER_diagram.md`

Tables:
- `users`: id, name, email, timestamps
- `tasks`: id, title (required by model validation), description, completed, timestamps
- Indexes: `tasks.completed`, `tasks.created_at`

## 6. API / Route Reference
Base path: `/api/v1/tasks`

| Method | Route | Description | Success | Error |
|---|---|---|---|---|
| GET | `/api/v1/tasks` | List tasks | 200 | - |
| GET | `/api/v1/tasks/:id` | Show task | 200 | 404 |
| POST | `/api/v1/tasks` | Create task | 201 | 422 validation |
| PATCH/PUT | `/api/v1/tasks/:id` | Update task | 200 | 404 / 422 |
| DELETE | `/api/v1/tasks/:id` | Delete task | 204 | 404 |

Validation error format example (422):
~~~json
{ "title": ["can't be blank"] }
~~~

## 7. Frontend Architecture
- Screens: Task List (filter + delete confirmation) and Create Task form (client-side validation)
- Single API module: `src/api.js`
- Client-side routing with React Router
- Clear loading, empty, error, and success states

## 8. Design Decisions
- RESTful Rails API under `/api/v1/tasks`
- Server-side model validation is authoritative (`title` required)
- Consistent HTTP status codes: `201` create, `200` read/update, `422` validation error, `404` missing
- Simple schema optimized for personal productivity

## 9. Future Improvements
- User authentication
- Due-date reminders and sorting
- Pagination UI controls
- CI pipeline and broader edge-case tests
