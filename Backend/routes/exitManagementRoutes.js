
const express = require("express");
const router = express.Router();

const {
  createExitRecord,
  getAllExitRecords,
  updateExitRecord
} = require("../controllers/exitManagementController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// HR creates an exit record
router.post(
  "/create",
  protect,
  authorizeRoles("HR"),
  createExitRecord
);

// HR views all exit records
router.get(
  "/all",
  protect,
  authorizeRoles("HR"),
  getAllExitRecords
);

// HR updates exit formalities
router.put(
  "/update/:id",
  protect,
  authorizeRoles("HR"),
  updateExitRecord
);

module.exports = router;
