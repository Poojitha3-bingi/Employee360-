
const Resignation = require("../models/Resignation");
const User = require("../models/User");

// Employee submits a resignation
const submitResignation = async (req, res) => {
  try {
    const { reason, proposedLastWorkingDay } = req.body;

    if (!reason || !proposedLastWorkingDay) {
      return res.status(400).json({
        message: "Reason and proposed last working day are required"
      });
    }

    const existingResignation = await Resignation.findOne({
      employee: req.user.id,
      status: { $in: ["Pending", "Forwarded to HR", "Approved"] }
    });

    if (existingResignation) {
      return res.status(400).json({
        message: "You already have an active resignation request"
      });
    }

    const resignation = await Resignation.create({
      employee: req.user.id,
      reason,
      proposedLastWorkingDay
    });

    res.status(201).json({
      message: "Resignation submitted successfully",
      resignation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee views their own resignation requests
const getMyResignations = async (req, res) => {
  try {
    const resignations = await Resignation.find({
      employee: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your resignation requests fetched successfully",
      totalResignations: resignations.length,
      resignations
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager views resignation requests from their own team
const getAllResignations = async (req, res) => {
  try {
    const teamMembers = await User.find({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const employeeIds = teamMembers.map(
      employee => employee._id
    );

    const resignations = await Resignation.find({
      employee: { $in: employeeIds }
    })
      .populate("employee", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Team resignation requests fetched successfully",
      totalResignations: resignations.length,
      resignations
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager reviews a resignation request
const managerReviewResignation = async (req, res) => {
  try {
    const { status, managerRemarks } = req.body;

    if (!["Forwarded to HR", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Forwarded to HR or Rejected"
      });
    }

    const resignation = await Resignation.findById(
      req.params.id
    ).populate("employee", "name email manager");

    if (!resignation) {
      return res.status(404).json({
        message: "Resignation request not found"
      });
    }

    if (
      !resignation.employee ||
      resignation.employee.manager?.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "You can only review resignations from your own team"
      });
    }

    if (resignation.status !== "Pending") {
      return res.status(400).json({
        message: "This resignation has already been reviewed"
      });
    }

    resignation.status = status;
    resignation.managerRemarks = managerRemarks || "";
    resignation.reviewedByManager = req.user.id;

    await resignation.save();

    res.status(200).json({
      message: `Resignation ${status.toLowerCase()} successfully`,
      resignation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR views all resignation requests
const getHRResignations = async (req, res) => {
  try {
    const resignations = await Resignation.find()
      .populate("employee", "name email")
      .populate("reviewedByManager", "name email")
      .populate("reviewedByHR", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All resignation requests fetched successfully",
      totalResignations: resignations.length,
      resignations
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR approves or rejects a forwarded resignation
const hrReviewResignation = async (req, res) => {
  try {
    const {
      status,
      hrRemarks,
      confirmedLastWorkingDay
    } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected"
      });
    }

    const resignation = await Resignation.findById(
      req.params.id
    );

    if (!resignation) {
      return res.status(404).json({
        message: "Resignation request not found"
      });
    }

    if (resignation.status !== "Forwarded to HR") {
      return res.status(400).json({
        message: "Only forwarded resignation requests can be reviewed"
      });
    }

    if (status === "Approved" && !confirmedLastWorkingDay) {
      return res.status(400).json({
        message: "Confirmed last working day is required"
      });
    }

    resignation.status = status;
    resignation.hrRemarks = hrRemarks || "";
    resignation.reviewedByHR = req.user.id;

    if (status === "Approved") {
      resignation.confirmedLastWorkingDay = confirmedLastWorkingDay;
    }

    await resignation.save();

    res.status(200).json({
      message: `Resignation ${status.toLowerCase()} successfully`,
      resignation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  submitResignation,
  getMyResignations,
  getAllResignations,
  managerReviewResignation,
  getHRResignations,
  hrReviewResignation
};
