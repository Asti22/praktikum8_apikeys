const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const verifyAdmin = require("../middleware/authAdmin");

// CREATE USER (hanya admin yg boleh)
router.post("/", verifyAdmin, userController.createUser);

// DELETE USER
router.delete("/:id", verifyAdmin, userController.deleteUser);

module.exports = router;
