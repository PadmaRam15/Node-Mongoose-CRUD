# Task CRUD API

A simple RESTful API for managing tasks, built with Node.js, Express, and MongoDB. Created as a foundational project while preparing for backend development roles requiring Node.js/Express expertise.

## Features

- Full CRUD operations (Create, Read, Update, Delete) for tasks
- MongoDB integration via Mongoose ODM
- RESTful API design with proper HTTP status codes
- Environment-based configuration
- Clean, modular project structure (routes, models separated)

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Environment Config:** dotenv

## Project Structure

```
task-crud/
├── models/
│   └── Task.js          # Mongoose schema for a Task
├── routes/
│   └── taskRoutes.js     # All CRUD route handlers
├── server.js              # App entry point
├── package.json
└── .env.example
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- A MongoDB connection string (local instance or free MongoDB Atlas cluster)

### Installation

```bash
git clone https://github.com/PadmaRam15/task-crud.git
cd task-crud
npm install
```

### Configuration

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### Run

```bash
npm run dev
```

Server starts at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint            | Description              | Body                          |
|--------|----------------------|---------------------------|--------------------------------|
| POST   | `/api/tasks`         | Create a new task         | `{ "title": "string" }`       |
| GET    | `/api/tasks`         | Get all tasks              | —                              |
| GET    | `/api/tasks/:id`     | Get a single task by ID    | —                              |
| PUT    | `/api/tasks/:id`     | Update a task              | `{ "completed": true }`       |
| DELETE | `/api/tasks/:id`     | Delete a task              | —                              |

### Example Request

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express CRUD"}'
```

### Example Response

```json
{
  "_id": "64f3a2b1c9e77a001f8e4d21",
  "title": "Learn Express CRUD",
  "completed": false,
  "createdAt": "2026-08-24T10:15:00.000Z",
  "updatedAt": "2026-08-24T10:15:00.000Z"
}
```

## Author

**Padma** — [GitHub](https://github.com/PadmaRam15)
