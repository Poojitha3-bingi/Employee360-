
const express = require("express");
const router = express.Router();

const {
  submitResignation,
  getMyResignations,
  getAllResignations,
  managerReviewResignation,
  getHRResignations,
  hrReviewResignation
} = require("../controllers/resignationController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Employee routes
router.post(
  "/submit",
  protect,
  authorizeRoles("Employee"),
  submitResignation
);

router.get(
  "/my-resignations",
  protect,
  authorizeRoles("Employee"),
  getMyResignations
);

// Manager routes
router.get(
  "/manager/all",
  protect,
  authorizeRoles("Manager"),
  getAllResignations
);

router.put(
  "/manager/review/:id",
  protect,
  authorizeRoles("Manager"),
  managerReviewResignation
);

// HR routes
router.get(
  "/hr/all",
  protect,
  authorizeRoles("HR"),
  getHRResignations
);

router.put(
  "/hr/review/:id",
  protect,
  authorizeRoles("HR"),
  hrReviewResignation
);

module.exports = router;
