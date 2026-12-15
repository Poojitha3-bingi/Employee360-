
const EmployeeDocument = require("../models/EmployeeDocument");

// Employee uploads a document
const uploadDocument = async (req, res) => {
  try {
    const { documentType } = req.body;

    if (!documentType) {
      return res.status(400).json({
        message: "Please select a document type"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a file"
      });
    }

    const document = await EmployeeDocument.create({
      user: req.user.id,
      documentType,
      fileName: req.file.originalname,
      filePath: req.file.path
    });

    res.status(201).json({
      message: "Document uploaded successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee views own documents
const getMyDocuments = async (req, res) => {
  try {
    const documents = await EmployeeDocument.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Documents fetched successfully",
      documents
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR views all employee documents
const getAllDocuments = async (req, res) => {
  try {
    const documents = await EmployeeDocument.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All employee documents fetched successfully",
      documents
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR verifies or rejects a document
const reviewDocument = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!["Verified", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Verified or Rejected"
      });
    }

    const document = await EmployeeDocument.findByIdAndUpdate(
      req.params.id,
      {
        status,
        remarks: remarks || "",
        reviewedBy: req.user.id
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    res.status(200).json({
      message: "Document reviewed successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  uploadDocument,
  getMyDocuments,
  getAllDocuments,
  reviewDocument
};
