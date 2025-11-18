require("dotenv").config(); // load .env

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

// Database connection
const db = require("./config/db");

// Routes
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const apiKeyRoutes = require("./routes/apiKeyRoutes");

const app = express();

// Middleware global
app.use(cors());
app.use(bodyParser.json());

// Test DB connection
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection error:", err);
    process.exit(1);
  }
  console.log("✅ Database connected successfully");
});

// Routes
app.use("/admin", adminRoutes);
app.use("/user", userRoutes);
app.use("/api-key", apiKeyRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("🚀 API Key Management Backend is Running!");
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
