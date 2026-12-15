
const ExitManagement = require("../models/ExitManagement");
const Resignation = require("../models/Resignation");
const User = require("../models/User");

// HR creates an exit record for an approved resignation
const createExitRecord = async (req, res) => {
  try {
    const { resignationId } = req.body;

    if (!resignationId) {
      return res.status(400).json({
        message: "Resignation ID is required"
      });
    }

    const resignation = await Resignation.findOne({
      _id: resignationId,
      status: "Approved"
    });

    if (!resignation) {
      return res.status(404).json({
        message: "Approved resignation not found"
      });
    }

    const existingRecord = await ExitManagement.findOne({
      resignation: resignationId
    });

    if (existingRecord) {
      return res.status(400).json({
        message: "Exit record already exists"
      });
    }

    const exitRecord = await ExitManagement.create({
      employee: resignation.employee,
      resignation: resignation._id
    });

    res.status(201).json({
      message: "Exit record created successfully",
      exitRecord
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR views all exit records
const getAllExitRecords = async (req, res) => {
  try {
    const records = await ExitManagement.find()
      .populate("employee", "name email")
      .populate("resignation")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Exit records fetched successfully",
      records
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR updates exit formalities
const updateExitRecord = async (req, res) => {
  try {
    const {
      assetReturned,
      knowledgeTransferCompleted,
      exitInterviewCompleted,
      accessRevoked,
      remarks
    } = req.body;

    const record = await ExitManagement.findById(req.params.id);

    if (!record) {
      return res.status(404).json({
        message: "Exit record not found"
      });
    }

    if (record.exitStatus === "Completed") {
      return res.status(400).json({
        message: "Exit process is already completed"
      });
    }

    if (typeof assetReturned === "boolean") {
      record.assetReturned = assetReturned;
    }

    if (typeof knowledgeTransferCompleted === "boolean") {
      record.knowledgeTransferCompleted = knowledgeTransferCompleted;
    }

    if (typeof exitInterviewCompleted === "boolean") {
      record.exitInterviewCompleted = exitInterviewCompleted;
    }

    if (typeof accessRevoked === "boolean") {
      record.accessRevoked = accessRevoked;
    }

    if (remarks !== undefined) {
      record.remarks = remarks;
    }

    const allCompleted =
      record.assetReturned &&
      record.knowledgeTransferCompleted &&
      record.exitInterviewCompleted &&
      record.accessRevoked;

    if (allCompleted) {
      record.exitStatus = "Completed";
      record.completedAt = new Date();

      await User.findByIdAndUpdate(record.employee, {
        status: "Exited"
      });
    }

    await record.save();

    res.status(200).json({
      message: "Exit record updated successfully",
      record
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createExitRecord,
  getAllExitRecords,
  updateExitRecord
};
