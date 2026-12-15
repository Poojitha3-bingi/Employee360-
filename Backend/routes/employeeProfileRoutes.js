
const express = require("express");
const router = express.Router();

const {
  getMyProfile,
  createProfile,
  updateProfile,
  getEmployeeProfile
} = require("../controllers/employeeProfileController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Employee views own profile
router.get(
  "/my-profile",
  protect,
  authorizeRoles("Employee"),
  getMyProfile
);

// Employee creates own profile
router.post(
  "/create",
  protect,
  authorizeRoles("Employee"),
  createProfile
);

// Employee updates own profile
router.put(
  "/update",
  protect,
  authorizeRoles("Employee"),
  updateProfile
);

// HR and Manager view an employee profile
router.get(
  "/employee/:userId",
  protect,
  authorizeRoles("HR", "Manager"),
  getEmployeeProfile
);

module.exports = router;
