
const express = require("express");
const router = express.Router();

const {
  createProject,
  getMyProjects,
  getAllProjects,
  getTeamProjects,
  updateProjectStatus,
  createProjectTask,
  getMyProjectTasks,
  updateProjectTaskStatus,
  getTeamProjectTasks
} = require("../controllers/projectController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// HR assigns a project
router.post(
  "/create",
  protect,
  authorizeRoles("HR"),
  createProject
);

// HR views all projects
router.get(
  "/all",
  protect,
  authorizeRoles("HR"),
  getAllProjects
);

// Employee views own projects
router.get(
  "/my-projects",
  protect,
  authorizeRoles("Employee"),
  getMyProjects
);

// Manager views team projects
router.get(
  "/team-projects",
  protect,
  authorizeRoles("Manager"),
  getTeamProjects
);

// Manager updates project status
router.put(
  "/update-status/:id",
  protect,
  authorizeRoles("Manager"),
  updateProjectStatus
);

// Manager creates tasks under a project
router.post(
  "/create-task",
  protect,
  authorizeRoles("Manager"),
  createProjectTask
);

// Employee views own project tasks
router.get(
  "/my-project-tasks",
  protect,
  authorizeRoles("Employee"),
  getMyProjectTasks
);

// Employee updates project task status
router.put(
  "/update-task-status/:id",
  protect,
  authorizeRoles("Employee"),
  updateProjectTaskStatus
);

// Manager views project tasks
router.get(
  "/team-project-tasks",
  protect,
  authorizeRoles("Manager"),
  getTeamProjectTasks
);

module.exports = router;
