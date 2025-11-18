require("dotenv").config();
const express = require('express');
const path = require('path');
const crypto = require('crypto');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ===== Gunakan ENV =====
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRE = process.env.JWT_EXPIRE;

// === KONEKSI DATABASE ===
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
});

db.connect((err) => {
  if (err) throw err;
  console.log('✅ MySQL terkoneksi.');

  db.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err) => {
    if (err) throw err;
    console.log(`📦 Database ${process.env.DB_NAME} siap.`);

    db.changeUser({ database: process.env.DB_NAME }, (err) => {
      if (err) throw err;

      // === TABEL USERS ===
      db.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          firstname VARCHAR(50),
          lastname VARCHAR(50),
          email VARCHAR(100) UNIQUE
        )
      `);

      // === TABEL ADMIN ===
      db.query(`
        CREATE TABLE IF NOT EXISTS admin (
          id INT AUTO_INCREMENT PRIMARY KEY,
          email VARCHAR(100) UNIQUE,
          password VARCHAR(255)
        )
      `);

      // === TABEL API KEYS ===
      db.query(`
        CREATE TABLE IF NOT EXISTS api_keys (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT,
          api_key VARCHAR(200) UNIQUE,
          out_of_date DATETIME,
          status ENUM('active','inactive'),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        )
      `);

      console.log("🧱 Semua tabel siap digunakan.");
    });
  });
});

// === EXPRESS APP ===
const app = express();
app.use(bodyParser.json());


// ========= MIDDLEWARE AUTH ADMIN ==========
function verifyAdmin(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Token tidak ada" });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Token tidak valid" });
    req.admin = decoded;
    next();
  });
}

// ================================================
// -------------- ADMIN REGISTER ------------------
// ================================================
app.post("/admin/register", (req, res) => {
  const { email, password } = req.body;

  bcrypt.hash(password, 10, (err, hashed) => {
    if (err) return res.json({ error: "Gagal hash password" });

    db.query(
      "INSERT INTO admin(email, password) VALUES (?,?)",
      [email, hashed],
      (err) => {
        if (err) return res.json({ error: "Email sudah terdaftar" });
        res.json({ message: "Admin berhasil register" });
      }
    );
  });
});

// ================================================
// ---------------- ADMIN LOGIN -------------------
// ================================================
app.post("/admin/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM admin WHERE email = ?", [email], (err, result) => {
    if (result.length === 0) return res.json({ error: "Akun tidak ditemukan" });

    const admin = result[0];

    bcrypt.compare(password, admin.password, (err, match) => {
      if (!match) return res.json({ error: "Password salah" });

      const token = jwt.sign(
        { id: admin.id, email: admin.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRE }
      );

      res.json({ message: "Login berhasil", token });
    });
  });
});

// ================================================
// ------------------- CREATE USER ----------------
// ================================================
app.post("/user", verifyAdmin, (req, res) => {
  const { firstname, lastname, email } = req.body;

  db.query(
    "INSERT INTO users(firstname, lastname, email) VALUES (?, ?, ?)",
    [firstname, lastname, email],
    (err, result) => {
      if (err) return res.json({ error: "Email sudah ada!" });

      res.json({ message: "User berhasil dibuat", id: result.insertId });
    }
  );
});

// ================================================
// ----------- GENERATE + SAVE API KEY ------------
// ================================================
app.post("/admin/api-key", verifyAdmin, (req, res) => {
  const { user_id, out_of_date } = req.body;

  const apiKey = crypto.randomBytes(32).toString("hex");
  const status = new Date(out_of_date) > new Date() ? "active" : "inactive";

  db.query(
    `INSERT INTO api_keys(user_id, api_key, out_of_date, status) VALUES (?,?,?,?)`,
    [user_id, apiKey, out_of_date, status],
    (err) => {
      if (err) return res.json({ error: "Gagal membuat API Key" });

      res.json({
        message: "API key berhasil dibuat",
        api_key: apiKey,
        status,
      });
    }
  );
});

// ================================================
// ---------------- GET ALL API KEYS --------------
// ================================================
app.get("/admin/api-keys", verifyAdmin, (req, res) => {
  db.query("SELECT * FROM api_keys", (err, result) => {
    result.forEach(r => {
      r.status = new Date(r.out_of_date) > new Date() ? "active" : "inactive";
    });

    res.json(result);
  });
});

// ================================================
app.listen(PORT, () =>
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`)
);
