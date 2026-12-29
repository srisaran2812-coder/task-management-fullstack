
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "task_management_secret_2026";

app.use(cors());
app.use(express.json());

// SQLite database
const db = new sqlite3.Database("./task_management.db", (err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("SQLite database connected!");
  }
});

// Create tables
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      status TEXT DEFAULT 'Pending',
      priority TEXT DEFAULT 'Medium',
      dueDate TEXT DEFAULT '',
      FOREIGN KEY(userId) REFERENCES users(id)
    )
  `);
});

// JWT authentication
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access denied" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }

    req.user = user;
    next();
  });
}

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email.toLowerCase(), hashedPassword],
      function (err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            return res.status(409).json({
              message: "Email already registered"
            });
          }

          return res.status(500).json({
            message: "Registration failed"
          });
        }

        const user = {
          id: this.lastID,
          name,
          email: email.toLowerCase()
        };

        const token = jwt.sign(
          { id: user.id },
          JWT_SECRET,
          { expiresIn: "7d" }
        );

        res.status(201).json({ token, user });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email.toLowerCase()],
    async (err, user) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const validPassword = await bcrypt.compare(
        password,
        user.password
      );

      if (!validPassword) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const token = jwt.sign(
        { id: user.id },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    }
  );
});

// Get all tasks for logged-in user
app.get("/api/tasks", authenticateToken, (req, res) => {
  db.all(
    "SELECT * FROM tasks WHERE userId = ? ORDER BY id DESC",
    [req.user.id],
    (err, tasks) => {
      if (err) {
        return res.status(500).json({
          message: "Could not fetch tasks"
        });
      }

      res.json(tasks);
    }
  );
});

// Create task
app.post("/api/tasks", authenticateToken, (req, res) => {
  const {
    title,
    description,
    status,
    priority,
    dueDate
  } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      message: "Task title is required"
    });
  }

  db.run(
    `INSERT INTO tasks
    (userId, title, description, status, priority, dueDate)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      title.trim(),
      description || "",
      status || "Pending",
      priority || "Medium",
      dueDate || ""
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Task creation failed"
        });
      }

      db.get(
        "SELECT * FROM tasks WHERE id = ?",
        [this.lastID],
        (err, task) => {
          if (err) {
            return res.status(500).json({
              message: "Could not retrieve task"
            });
          }

          res.status(201).json(task);
        }
      );
    }
  );
});

// Update task
app.put("/api/tasks/:id", authenticateToken, (req, res) => {
  const {
    title,
    description,
    status,
    priority,
    dueDate
  } = req.body;

  db.run(
    `UPDATE tasks
     SET title = ?, description = ?, status = ?,
         priority = ?, dueDate = ?
     WHERE id = ? AND userId = ?`,
    [
      title,
      description || "",
      status || "Pending",
      priority || "Medium",
      dueDate || "",
      req.params.id,
      req.user.id
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Task update failed"
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          message: "Task not found"
        });
      }

      db.get(
        "SELECT * FROM tasks WHERE id = ? AND userId = ?",
        [req.params.id, req.user.id],
        (err, task) => {
          if (err) {
            return res.status(500).json({
              message: "Could not retrieve task"
            });
          }

          res.json(task);
        }
      );
    }
  );
});

// Delete task
app.delete("/api/tasks/:id", authenticateToken, (req, res) => {
  db.run(
    "DELETE FROM tasks WHERE id = ? AND userId = ?",
    [req.params.id, req.user.id],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Task deletion failed"
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          message: "Task not found"
        });
      }

      res.json({
        message: "Task deleted successfully"
      });
    }
  );
});

// Home route
app.get("/", (req, res) => {
  res.send("Task Management API is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
