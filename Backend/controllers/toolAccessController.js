
const Tool = require("../models/Tool");
const ToolAccessRequest = require("../models/ToolAccessRequest");
const User = require("../models/User");

// HR creates a company tool
const createTool = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Tool name is required"
      });
    }

    const existingTool = await Tool.findOne({ name });

    if (existingTool) {
      return res.status(400).json({
        message: "Tool already exists"
      });
    }

    const tool = await Tool.create({
      name,
      description
    });

    res.status(201).json({
      message: "Tool created successfully",
      tool
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee views available tools
const getAvailableTools = async (req, res) => {
  try {
    const tools = await Tool.find({
      isAvailable: true
    }).sort({ name: 1 });

    res.status(200).json({
      message: "Available tools fetched successfully",
      totalTools: tools.length,
      tools
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR views all tools
const getAllTools = async (req, res) => {
  try {
    const tools = await Tool.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      message: "All tools fetched successfully",
      totalTools: tools.length,
      tools
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee requests access to a tool
const requestToolAccess = async (req, res) => {
  try {
    const { toolId, reason } = req.body;

    if (!toolId || !reason) {
      return res.status(400).json({
        message: "Tool ID and reason are required"
      });
    }

    const tool = await Tool.findOne({
      _id: toolId,
      isAvailable: true
    });

    if (!tool) {
      return res.status(404).json({
        message: "Available tool not found"
      });
    }

    const existingRequest = await ToolAccessRequest.findOne({
      employee: req.user.id,
      tool: toolId,
      status: "Pending"
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "You already have a pending request for this tool"
      });
    }

    const accessRequest = await ToolAccessRequest.create({
      employee: req.user.id,
      tool: toolId,
      reason
    });

    res.status(201).json({
      message: "Tool access request submitted successfully",
      accessRequest
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee views their own access requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await ToolAccessRequest.find({
      employee: req.user.id
    })
      .populate("tool", "name description")
      .populate("reviewedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your access requests fetched successfully",
      totalRequests: requests.length,
      requests
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager views access requests from their own team
const getAllRequests = async (req, res) => {
  try {
    const teamMembers = await User.find({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const employeeIds = teamMembers.map(
      employee => employee._id
    );

    const requests = await ToolAccessRequest.find({
      employee: { $in: employeeIds }
    })
      .populate("employee", "name email")
      .populate("tool", "name description")
      .populate("reviewedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Team tool access requests fetched successfully",
      totalRequests: requests.length,
      requests
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager approves or rejects a request from their own team
const reviewRequest = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected"
      });
    }

    const accessRequest = await ToolAccessRequest.findById(
      req.params.id
    ).populate("employee", "name email manager role");

    if (!accessRequest) {
      return res.status(404).json({
        message: "Access request not found"
      });
    }

    if (
      !accessRequest.employee ||
      accessRequest.employee.manager?.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "You can only review requests from your own team"
      });
    }

    if (accessRequest.status !== "Pending") {
      return res.status(400).json({
        message: "This request has already been reviewed"
      });
    }

    accessRequest.status = status;
    accessRequest.remarks = remarks || "";
    accessRequest.reviewedBy = req.user.id;

    await accessRequest.save();

    const updatedRequest = await ToolAccessRequest.findById(
      accessRequest._id
    )
      .populate("employee", "name email")
      .populate("tool", "name description")
      .populate("reviewedBy", "name email");

    res.status(200).json({
      message: `Tool access request ${status.toLowerCase()} successfully`,
      accessRequest: updatedRequest
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createTool,
  getAvailableTools,
  getAllTools,
  requestToolAccess,
  getMyRequests,
  getAllRequests,
  reviewRequest
};
