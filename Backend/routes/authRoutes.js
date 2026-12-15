
const express = require("express");
const router = express.Router();

const {
  registerUser,
  createUser,
  loginUser
} = require("../controllers/authController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Only HR can create Manager and Employee accounts
router.post(
  "/create-user",
  protect,
  authorizeRoles("HR"),
  createUser
);

module.exports = router;
