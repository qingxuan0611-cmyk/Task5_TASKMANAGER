\# Database Schema \& ER Diagram



\## ER Diagram

\- \*\*User (1) ---- (N) Task\*\*

&#x20; - A User has many Tasks.

&#x20; - A Task belongs to a User.



\## Table Descriptions



\### 1. Users Table

\- \*\*Purpose\*\*: Stores user account information.

\- \*\*Key Columns\*\*: 

&#x20; - `id` (Primary Key)

&#x20; - `email` (String, unique index)

\- \*\*Relationships\*\*: Has many `Tasks`.



\### 2. Tasks Table

\- \*\*Purpose\*\*: Stores to-do items created by users.

\- \*\*Key Columns\*\*: 

&#x20; - `id` (Primary Key)

&#x20; - `title` (String, NOT NULL)

&#x20; - `completed` (Boolean, indexed for filtering)

&#x20; - `user\_id` (Foreign Key referencing Users, `on\_delete: :cascade`)

\- \*\*Relationships\*\*: Belongs to a `User`.

