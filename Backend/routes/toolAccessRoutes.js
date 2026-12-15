
const express = require("express");
const router = express.Router();

const {
  createTool,
  getAvailableTools,
  getAllTools,
  requestToolAccess,
  getMyRequests,
  getAllRequests,
  reviewRequest
} = require("../controllers/toolAccessController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// HR routes
router.post(
  "/create-tool",
  protect,
  authorizeRoles("HR"),
  createTool
);

router.get(
  "/all-tools",
  protect,
  authorizeRoles("HR"),
  getAllTools
);

// Employee routes
router.get(
  "/available-tools",
  protect,
  authorizeRoles("Employee"),
  getAvailableTools
);

router.post(
  "/request",
  protect,
  authorizeRoles("Employee"),
  requestToolAccess
);

router.get(
  "/my-requests",
  protect,
  authorizeRoles("Employee"),
  getMyRequests
);

// Manager routes
router.get(
  "/all-requests",
  protect,
  authorizeRoles("Manager"),
  getAllRequests
);

router.put(
  "/review/:id",
  protect,
  authorizeRoles("Manager"),
  reviewRequest
);

module.exports = router;
