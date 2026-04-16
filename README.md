## Overview


* Backend → Node.js + Express + TypeScript
* Database → PostgreSQL (via Supabase)
* Auth → JWT
* Validation → Zod
* Frontend → Next.js (App Router) + TypeScript

---

## Tech Stack

### Backend

* Node.js
* Express
* TypeScript
* Supabase (PostgreSQL)
* JWT Authentication
* Zod (validation)
* Swagger (API docs)

### Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS

---

## Features

### Authentication

* Register user (password hashed using bcrypt)
* Login user (JWT token issued)
* Protected routes using JWT

### Role-Based Access

* Supports `user` and `admin`
* Only owner or admin can update/delete tasks

### Task CRUD

* Create task
* Fetch user-specific tasks
* Update task
* Delete task

### Validation

* Used Zod for request validation
* Applied on both auth and task routes

### API Design

* RESTful routes with versioning (`/api/v1`)
* Proper status codes and error handling

### API Docs

Swagger available at:

```
http://localhost:5001/api-docs
```

---

## Project Structure

```
backend/
├── config/
├── middleware/
│   ├── authMiddleware.ts
│   └── validate.ts
├── routes/
│   ├── authRoutes.ts
│   └── taskRoutes.ts
├── db/
│   └── schema.sql
├── swagger.ts
├── server.ts
```

---

## Local Setup (without Docker)

### 1. Clone repo

```
git clone <repo-url>
cd backend
```

### 2. Install dependencies

```
npm install
```

### 3. Setup environment variables

Create `.env`:

```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
JWT_SECRET=your_secret
PORT=5001
```

### 4. Run server

```
npm run dev
```

Backend runs at:

```
http://localhost:5001
```

---

## API Endpoints

### Auth

* `POST /api/v1/auth/register`
* `POST /api/v1/auth/login`

### Tasks (Protected)

* `GET /api/v1/tasks`
* `POST /api/v1/tasks`
* `PUT /api/v1/tasks/:id`
* `DELETE /api/v1/tasks/:id`

Header required:

```
Authorization: Bearer <token>
```

---

## Database

Schema is defined in:

```
db/schema.sql
```

Includes:

* Users table
* Tasks table
* Foreign key via `user_id`

---

## Frontend

A minimal Next.js frontend is included to:

* Register & login
* Store JWT
* Access protected dashboard
* Perform CRUD on tasks

---

## Docker Setup

I containerized both backend and frontend for consistent setup.

### Run everything (recommended)

From root directory:

```
docker-compose up --build
```

---

### Services

* Frontend → http://localhost:3000
* Backend → http://localhost:5001
* Swagger → http://localhost:5001/api-docs

---

### Notes on Docker

* Backend runs using `ts-node-dev`
* Frontend uses production build (`next build`)
* `.dockerignore` used to reduce image size
* Services connected via docker-compose

---

## Scalability Approach

* **Stateless Auth** → JWT allows horizontal scaling
* **Modular structure** → easy to extend
* **Supabase (managed DB)** → handles scaling at DB level
* **Indexing** → optimized queries on `user_id`
* **Future improvements**:

  * Redis caching
  * Microservices split (auth/tasks)
  * Load balancing

---
