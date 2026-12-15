
const OnboardingTask = require("../models/OnboardingTask");
const User = require("../models/User");

// HR creates and assigns an onboarding task
const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, dueDate } = req.body;

    if (!title || !assignedTo) {
      return res.status(400).json({
        message: "Task title and employee are required"
      });
    }

    const employee = await User.findOne({
      _id: assignedTo,
      role: "Employee",
      status: "Active"
    });

    if (!employee) {
      return res.status(404).json({
        message: "Active employee not found"
      });
    }

    const task = await OnboardingTask.create({
      title,
      description,
      assignedTo,
      assignedBy: req.user.id,
      dueDate
    });

    res.status(201).json({
      message: "Onboarding task assigned successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create onboarding task",
      error: error.message
    });
  }
};

// Employee views their own onboarding tasks
const getMyTasks = async (req, res) => {
  try {
    const tasks = await OnboardingTask.find({
      assignedTo: req.user.id
    })
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Tasks fetched successfully",
      tasks
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch tasks",
      error: error.message
    });
  }
};

// Employee updates their task status
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Completed"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid task status"
      });
    }

    const task = await OnboardingTask.findOne({
      _id: req.params.id,
      assignedTo: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    task.status = status;

    if (status === "Completed") {
      task.completedAt = new Date();
    } else {
      task.completedAt = null;
    }

    await task.save();

    res.status(200).json({
      message: "Task status updated successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update task status",
      error: error.message
    });
  }
};

// Manager views onboarding tasks assigned to their team
const getTeamTasks = async (req, res) => {
  try {
    const teamMembers = await User.find({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const employeeIds = teamMembers.map(
      (employee) => employee._id
    );

    const tasks = await OnboardingTask.find({
      assignedTo: { $in: employeeIds }
    })
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Team tasks fetched successfully",
      tasks
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch team tasks",
      error: error.message
    });
  }
};

// HR views onboarding tasks assigned to all employees
const getAllTasks = async (req, res) => {
  try {
    const tasks = await OnboardingTask.find()
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All onboarding tasks fetched successfully",
      tasks
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch onboarding tasks",
      error: error.message
    });
  }
};

module.exports = {
  createTask,
  getMyTasks,
  updateTaskStatus,
  getTeamTasks,
  getAllTasks
};
