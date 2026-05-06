const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// ─── Validate required environment variables on startup ───────────────────────
if (!process.env.JWT_SECRET) {
  console.error("FATAL: JWT_SECRET environment variable is not set. Exiting.");
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error("FATAL: MONGODB_URI environment variable is not set. Exiting.");
  process.exit(1);
}

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(bodyParser.json());

// ─── Database Connection ───────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

// ─── Models ───────────────────────────────────────────────────────────────────
const User = require("./Models/User");
const {
  createAmbulance,
  getAllAmbulances,
  bookAmbulance,
} = require("./Controllers/ambulanceController");

// ─── Routes ───────────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.send("AmbuFlow Server is running.");
});

// Signup
app.post("/signup", async (req, res) => {
  const { id, username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: "username, email, and password are required." });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ id, username, email, password: hashedPassword });
    await user.save();

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: "Error creating user: " + err.message });
  }
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "username and password are required." });
  }

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ error: "User not found." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({ success: true, JWT_token: token, id: user.id });
  } catch (err) {
    return res.status(500).json({ error: "Internal Server Error: " + err.message });
  }
});

// ─── Auth Middleware ───────────────────────────────────────────────────────────
const authenticateToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }
    req.user = user;
    next();
  });
};

// ─── Protected Route ──────────────────────────────────────────────────────────
app.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: "Access granted.", user: req.user });
});

// ─── Ambulance Routes ─────────────────────────────────────────────────────────
app.post("/ambulances/create", createAmbulance);
app.get("/ambulances", getAllAmbulances);
app.post("/ambulances/book", bookAmbulance);

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(port, () => {
  console.log(`AmbuFlow server listening on http://localhost:${port}`);
});
