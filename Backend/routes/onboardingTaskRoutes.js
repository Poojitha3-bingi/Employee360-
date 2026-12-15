
const express = require("express");
const router = express.Router();

const {
  createTask,
  getMyTasks,
  updateTaskStatus,
  getTeamTasks,
  getAllTasks
} = require("../controllers/onboardingTaskController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// HR assigns onboarding tasks
router.post(
  "/create",
  protect,
  authorizeRoles("HR"),
  createTask
);

// HR views all employees' onboarding tasks
router.get(
  "/all",
  protect,
  authorizeRoles("HR"),
  getAllTasks
);

// Employee views their own tasks
router.get(
  "/my-tasks",
  protect,
  authorizeRoles("Employee"),
  getMyTasks
);

// Employee updates task status
router.put(
  "/update-status/:id",
  protect,
  authorizeRoles("Employee"),
  updateTaskStatus
);

// Manager views their team's tasks
router.get(
  "/team-tasks",
  protect,
  authorizeRoles("Manager"),
  getTeamTasks
);

module.exports = router;
