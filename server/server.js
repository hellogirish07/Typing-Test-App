const express = require("express");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./config/db");
const auth = require("./middleware/auth");
const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from the client directory
app.use(express.static(path.join(__dirname, "../client")));

// ROUTES
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/register.html"));
});

app.get("/test", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/test.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dashboard.html"));
});

// Register Route
app.post("/api/register", async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `
            INSERT INTO users(username, email, password)
            VALUES (?, ?, ?)
        `;

    db.query(sql, [username, email, hashedPassword], (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Email already exists",
        });
      }

      res.status(201).json({
        message: "User Registered Successfully",
      });
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Login Route
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const sql = `
        SELECT * FROM users
        WHERE email = ?
    `;

  db.query(sql, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Server Error",
      });
    }

    if (result.length === 0) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        username: user.username,
      },
      "SECRET_KEY",
      {
        expiresIn: "7d",
      },
    );

    res.status(200).json({
      message: "Login Successful",
      token,
      username: user.username,
    });
  });
});

// score API
app.post("/api/save-score", (req, res) => {
  const { user_id, test_type, test_time, wpm, accuracy } = req.body;

  const sql = `
            INSERT INTO test_scores
            (
                user_id,
                test_type,
                test_time,
                wpm,
                accuracy
            )
            VALUES (?, ?, ?, ?, ?)
        `;

  db.query(
    sql,
    [user_id, test_type, test_time, wpm, accuracy],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Database Error",
        });
      }

      res.status(201).json({
        message: "Score Saved",
      });
    },
  );
});

// Profile API
app.get("/api/profile", auth, (req, res) => {
  const userId = req.user.id;

  const sql = `
        SELECT
            id,
            username,
            email,
            created_at
        FROM users
        WHERE id = ?
        `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result[0]);
  });
});

// Dashboard API
app.get("/api/dashboard", auth, (req, res) => {
  const userId = req.user.id;
  const username = req.user.username;

  const statsQuery = `
    SELECT
      COUNT(*) AS totalTests,
      MAX(wpm) AS bestWpm,
      ROUND(AVG(wpm)) AS averageWpm,
      MAX(accuracy) AS bestAccuracy
    FROM test_scores
    WHERE user_id = ?
  `;

  db.query(statsQuery, [userId], (err, statsResult) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    const recentTestsQuery = `
      SELECT
        test_type,
        test_time,
        wpm,
        accuracy,
        created_at
      FROM test_scores
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT 10
    `;

    db.query(
      recentTestsQuery,
      [userId],
      (err, recentTestsResult) => {

        if (err) {
          return res.status(500).json({
            message: "Database Error",
          });
        }

        res.json({
          stats: statsResult[0],
          recentTests: recentTestsResult,
          username: username
        });

      }
    );
  });
});

// Start the server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
