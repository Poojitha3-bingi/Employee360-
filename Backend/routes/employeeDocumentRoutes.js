
const express = require("express");
const router = express.Router();

const {
  uploadDocument,
  getMyDocuments,
  getAllDocuments,
  reviewDocument
} = require("../controllers/employeeDocumentController");

const upload = require("../middleware/uploadMiddleware");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Employee uploads a document
router.post(
  "/upload",
  protect,
  authorizeRoles("Employee"),
  upload.single("document"),
  uploadDocument
);

// Employee views own documents
router.get(
  "/my-documents",
  protect,
  authorizeRoles("Employee"),
  getMyDocuments
);

// HR views all employee documents
router.get(
  "/all",
  protect,
  authorizeRoles("HR"),
  getAllDocuments
);

// HR verifies or rejects a document
router.put(
  "/review/:id",
  protect,
  authorizeRoles("HR"),
  reviewDocument
);

module.exports = router;
