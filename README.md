# 📋 Taskly — Task Management App

A full-stack task management application built with **React** on the frontend and **Node.js / Express** on the backend, backed by **MongoDB**. Taskly lets you create, edit, delete, and track tasks with due dates, statuses, and paginated views.

---

## 📁 Project Structure

```
todo-app/
├── backend/                  # Express REST API
│   ├── controllers/
│   │   └── taskController.js # CRUD logic for tasks
│   ├── models/
│   │   └── Task.js           # Mongoose Task schema
│   ├── routes/
│   │   └── taskRoutes.js     # API route definitions
│   ├── index.js              # Express server entry point
│   ├── .env                  # Environment variables (not committed)
│   └── package.json
│
├── frontend/                 # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskItem.jsx          # Individual task card
│   │   │   ├── TaskModal.jsx         # Create/Edit task modal
│   │   │   ├── ConfirmationModal.jsx # Delete confirmation dialog
│   │   │   └── LoadingSpinner.jsx    # Loading indicator
│   │   ├── pages/
│   │   │   └── TaskList.jsx  # Main task list page with pagination
│   │   ├── App.jsx           # Route definitions
│   │   └── main.jsx          # React entry point
│   └── package.json
│
└── README.md
```

---

## ✨ Features

- ✅ **Create Tasks** — Add tasks with a title, description, and due date
- ✏️ **Edit Tasks** — Update task details inline via a modal
- 🗑️ **Delete Tasks** — Remove tasks with a confirmation prompt
- 🔄 **Toggle Status** — Switch tasks between `pending` and `completed`
- 📄 **Pagination** — Browse tasks 10 per page with Previous / Next navigation
- 🔔 **Toast Notifications** — Real-time feedback for every action
- 📱 **Responsive Design** — Works on desktop and mobile screens

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 7 | Build tool & dev server |
| React Router | 7 | Client-side routing & pagination |
| Tailwind CSS | 4 | Utility-first styling |
| Lucide React | latest | Icon library |
| React Hot Toast | 2 | Toast notification system |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | — | Runtime environment |
| Express | 5 | REST API framework |
| Mongoose | 9 | MongoDB ODM |
| dotenv | 17 | Environment variable management |
| cors | 2 | Cross-origin request handling |
| nodemon | 3 | Dev server with auto-reload |

---

## ⚙️ Prerequisites

Make sure you have the following installed before running the project:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) URI)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd todo-app
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
MONGODB_URI=mongoDB_atlas_uri
PORT=3000
```

> Replace `MONGODB_URI` with your MongoDB Atlas connection string if using a cloud database.

Start the backend server:

```bash
npm run dev

npm start
```

The API will be available at `http://localhost:3000`.

---

### 3. Set up the Frontend

Open a **new terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

---

## 🔌 API Reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Body |
|---|---|---|---|
| `GET` | `/tasks?page=1` | Get paginated tasks | — |
| `POST` | `/tasks` | Create a new task | `{ title, description, dueDate }` |
| `PUT` | `/tasks/:id` | Update a task (full) | `{ title, description, status, dueDate }` |
| `PATCH` | `/tasks/:id` | Update task status only | `{ status }` |
| `DELETE` | `/tasks/:id` | Delete a task | — |

### Pagination Response Shape

```json
{
  "tasks": [...],
  "pagination": {
    "totalTasks": 42,
    "totalPages": 5,
    "currentPage": 1,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## 🗄️ Data Model

### Task

| Field | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | String | ✅ Yes | — | Task title |
| `description` | String | No | `""` | Task details |
| `status` | String | No | `"pending"` | `"pending"` or `"completed"` |
| `dueDate` | Date | No | Today's date | Task deadline |
| `createdAt` | Date | Auto | — | Mongoose timestamp |
| `updatedAt` | Date | Auto | — | Mongoose timestamp |

---

## 📂 Available Scripts

### Backend (`/backend`)

| Command | Description |
|---|---|
| `npm run dev` | Start server with nodemon (auto-reload) |
| `npm start` | Start server with Node.js |

### Frontend (`/frontend`)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## 🖥️ Usage

1. Open `http://localhost:5173` in your browser.
2. Click **"Create Task"** to add a new task.
3. Fill in the **title**, **description**, and **due date**, then submit.
4. Use the **checkbox** on a task card to toggle it between `pending` and `completed`.
5. Click the **edit icon** to update a task's details.
6. Click the **delete icon** and confirm to remove a task.
7. Use the **Previous / Next** buttons at the bottom to navigate between pages of tasks.

---
