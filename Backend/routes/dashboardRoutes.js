
const express = require("express");
const router = express.Router();

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// HR Dashboard
router.get("/hr", protect, authorizeRoles("HR"), (req, res) => {
  res.status(200).json({
    message: "Welcome to HR Dashboard",
    role: req.user.role
  });
});

// Manager Dashboard
router.get("/manager", protect, authorizeRoles("Manager"), (req, res) => {
  res.status(200).json({
    message: "Welcome to Manager Dashboard",
    role: req.user.role
  });
});

// Employee Dashboard
router.get("/employee", protect, authorizeRoles("Employee"), (req, res) => {
  res.status(200).json({
    message: "Welcome to Employee Dashboard",
    role: req.user.role
  });
});

module.exports = router;
