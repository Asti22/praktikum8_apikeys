const express = require("express");
const router = express.Router();

const apiKeyController = require("../controllers/apiKeyController");
const verifyAdmin = require("../middleware/authAdmin");

// ADMIN GENERATE API KEY  (auto expired 2 minggu)
router.post("/", verifyAdmin, apiKeyController.createApiKey);

// DELETE API KEY
router.delete("/:id", verifyAdmin, apiKeyController.deleteApiKey);

// VALIDATE API KEY (user endpoint)
router.post("/validate", apiKeyController.validateApiKey);

module.exports = router;
