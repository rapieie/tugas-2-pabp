# Task Manager App

A full-stack task manager application built with **Node.js, Express, MongoDB** (backend) and **Next.js + Tailwind CSS** (frontend).

## ✅ Features

- User authentication using **JWT** (access + refresh tokens)
- Password hashing via **bcrypt**
- **CRUD** task management (create, read, update, delete)
- Responsive modern UI with **Tailwind CSS**
- Clean dashboard layout (task list, task form, status badges)

## 📁 Project structure

- `backend/`: Express API server
- `frontend/`: Next.js app (App Router)

---

## 🚀 Setup Instructions

### 1) Install Node.js

Install [Node.js (LTS)](https://nodejs.org/) (includes npm).

### 2) Install MongoDB

You can run MongoDB locally or use MongoDB Atlas.

- Local: install MongoDB Community Server and run `mongod`
- Atlas: create a free cluster and get a connection string

### 3) Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env to include your MongoDB connection and JWT secrets
npm install
```

**Example `.env` values**:

```
MONGO_URI=mongodb://localhost:27017/task-manager-app
JWT_ACCESS_SECRET=supersecretaccess
JWT_REFRESH_SECRET=supersecretrefresh
PORT=5000
FRONTEND_URL=http://localhost:3000
```

Seed the database with a demo user:

```bash
npm run seed
```

Run backend server:

```bash
npm run dev
```

✅ Backend will run on: `http://localhost:5000`

---

### 4) Frontend Setup

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

✅ Frontend will run on: `http://localhost:3000`

---

## 🧪 Demo Account

Use the seeded demo account (after running `npm run seed`):

- Email: `demo@example.com`
- Password: `password123`

---

## 📌 API Endpoints

### Authentication

- `POST /api/auth/register` - register new user
- `POST /api/auth/login` - login user
- `POST /api/auth/refresh` - refresh access token
- `POST /api/auth/logout` - logout user

### Tasks (protected)

- `GET /api/tasks` - list tasks
- `POST /api/tasks` - create task
- `PUT /api/tasks/:id` - update task
- `DELETE /api/tasks/:id` - delete task

**All task endpoints require** the header:

```
Authorization: Bearer <accessToken>
```

---

## 🔧 Example Requests

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"password123"}'
```

### Get tasks

```bash
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer <accessToken>"
```

---

## 🎯 Notes

- The backend uses an in-memory refresh token store for simplicity (suitable for demo/class use).
- In production, store refresh tokens in a database or use secure http-only cookies.

Enjoy building! 🚀
