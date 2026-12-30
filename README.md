# Task Management Application

A full-stack Task Management Web Application developed using React.js, Node.js, Express.js, and SQLite. This application allows users to securely manage their daily tasks with authentication and complete task management functionality.

## Features

- User Registration and Login
- JWT-based Authentication and Authorization
- Secure Password Hashing using bcrypt
- Create New Tasks
- View All Tasks
- Edit and Update Tasks
- Delete Tasks
- Search Tasks
- Filter Tasks by Status
- Task Management Dashboard
- SQLite Database for Data Storage
- Responsive User Interface

## Technology Stack

### Frontend
- React.js
- Vite
- CSS
- Bootstrap

### Backend
- Node.js
- Express.js
- SQLite
- JSON Web Token (JWT)
- bcryptjs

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

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure the required environment variables, including a strong JWT secret.

Start the backend:

```bash
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected API routes require authentication.
- Sensitive environment variables are stored separately.
- Environment files and database files should not be uploaded to GitHub.

## Future Improvements

- Real-time task updates using WebSockets.
- Task due-date reminders.
- Improved mobile experience.

## Author

Sri Saran
