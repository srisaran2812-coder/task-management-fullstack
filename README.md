# Task Management Application

A full-stack Task Management Application built using React, Node.js, Express.js, and SQLite.

## Features

- User Registration and Login
- Secure Authentication using JWT
- Create New Tasks
- Edit and Update Tasks
- Delete Tasks
- Search Tasks
- Filter Tasks by Status
- Dashboard for Task Management
- SQLite Database for Data Storage

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- SQLite
- JWT Authentication
- bcrypt Password Hashing

## Project Structure

```text
task-management-fullstack/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/srisaran2812-coder/task-management-fullstack.git
cd task-management-fullstack
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure the required environment variables.

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Security

- Passwords are hashed using bcrypt.
- Authentication is handled using JWT.
- Environment variables are stored separately.

## Author

Sri saran
