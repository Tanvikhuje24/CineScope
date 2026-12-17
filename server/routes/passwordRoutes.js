
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { changePassword } = require("../controllers/passwordController");

// Change password (login required)
router.put("/change-password", protect, changePassword);

module.exports = router;

