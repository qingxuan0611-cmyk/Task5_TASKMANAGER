# Database Schema & ER Diagram

## Tables

### users
- **Purpose:** Stores user account information.
- **Columns:**
  - id (Primary Key)
  - name (string)
  - email (string)
  - created_at, updated_at (timestamps)

### tasks
- **Purpose:** Stores to-do items.
- **Columns:**
  - id (Primary Key)
  - title (string, required by model validation)
  - description (text)
  - completed (boolean, indexed)
  - created_at, updated_at (timestamps, indexed on created_at)

## Relationship Note
Migration `RemoveUserIdFromTasks` removed the `user_id` column, so `users` and `tasks` are independent tables and tasks are standalone to-do items.

## ER Diagram
~~~mermaid
erDiagram
    USERS {
      int id PK
      string name
      string email
      datetime created_at
      datetime updated_at
    }
    TASKS {
      int id PK
      string title
      text description
      boolean completed
      datetime created_at
      datetime updated_at
    }
~~~
