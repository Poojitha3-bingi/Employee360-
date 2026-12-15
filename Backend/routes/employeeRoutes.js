
const express = require("express");
const router = express.Router();

const {
  getAllEmployees,
  getEmployeeById,
  assignManager,
  getMyTeam,
  getAllManagers
} = require("../controllers/employeeController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Manager views their own team
router.get(
  "/team",
  protect,
  authorizeRoles("Manager"),
  getMyTeam
);

// HR views all active and exited employees
router.get(
  "/all",
  protect,
  authorizeRoles("HR"),
  getAllEmployees
);

// HR views all active managers
router.get(
  "/managers",
  protect,
  authorizeRoles("HR"),
  getAllManagers
);

// HR assigns manager to employee
router.put(
  "/:id/assign-manager",
  protect,
  authorizeRoles("HR"),
  assignManager
);

// HR views one employee
router.get(
  "/:id",
  protect,
  authorizeRoles("HR"),
  getEmployeeById
);

module.exports = router;
