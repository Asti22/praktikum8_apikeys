const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const verifyAdmin = require("../middleware/authAdmin");

// REGISTER ADMIN
router.post("/register", adminController.register);

// LOGIN ADMIN
router.post("/login", adminController.login);

// GET LIST USER (Protected)
router.get("/users", verifyAdmin, adminController.getAllUsers);

// GET LIST API KEY (Protected)
router.get("/api-keys", verifyAdmin, adminController.getAllApiKeys);

module.exports = router;
