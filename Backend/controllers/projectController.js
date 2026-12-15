
const Project = require("../models/Project");
const ProjectTask = require("../models/ProjectTask");
const User = require("../models/User");

// HR creates a project and assigns it to an employee
const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      assignedTo,
      startDate,
      dueDate
    } = req.body;

    if (!name || !assignedTo) {
      return res.status(400).json({
        message: "Project name and employee ID are required"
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

    const project = await Project.create({
      name,
      description,
      assignedTo,
      assignedBy: req.user.id,
      startDate,
      dueDate
    });

    res.status(201).json({
      message: "Project assigned successfully",
      project
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR views all projects
const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All projects fetched successfully",
      totalProjects: projects.length,
      projects
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee views their assigned projects
const getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      assignedTo: req.user.id
    })
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your projects fetched successfully",
      totalProjects: projects.length,
      projects
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager views only projects assigned to their team
const getTeamProjects = async (req, res) => {
  try {
    const teamMembers = await User.find({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const employeeIds = teamMembers.map(
      employee => employee._id
    );

    const projects = await Project.find({
      assignedTo: { $in: employeeIds }
    })
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Team projects fetched successfully",
      totalProjects: projects.length,
      projects
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager updates the status of their team's project
const updateProjectStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Not Started", "In Progress", "Completed"].includes(status)) {
      return res.status(400).json({
        message: "Invalid project status"
      });
    }

    const teamMember = await User.findOne({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const teamMembers = await User.find({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const employeeIds = teamMembers.map(
      employee => employee._id
    );

    const project = await Project.findOne({
      _id: req.params.id,
      assignedTo: { $in: employeeIds }
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found in your team"
      });
    }

    project.status = status;
    await project.save();

    res.status(200).json({
      message: "Project status updated successfully",
      project
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager assigns a project task to a team employee
const createProjectTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      assignedTo,
      dueDate
    } = req.body;

    if (!title || !project || !assignedTo) {
      return res.status(400).json({
        message: "Title, project ID and employee ID are required"
      });
    }

    const employee = await User.findOne({
      _id: assignedTo,
      manager: req.user.id,
      role: "Employee",
      status: "Active"
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found in your team"
      });
    }

    const existingProject = await Project.findOne({
      _id: project,
      assignedTo
    });

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found for this employee"
      });
    }

    const projectTask = await ProjectTask.create({
      title,
      description,
      project,
      assignedTo,
      assignedBy: req.user.id,
      dueDate
    });

    res.status(201).json({
      message: "Project task assigned successfully",
      projectTask
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee views their project tasks
const getMyProjectTasks = async (req, res) => {
  try {
    const tasks = await ProjectTask.find({
      assignedTo: req.user.id
    })
      .populate("project", "name description status")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your project tasks fetched successfully",
      totalTasks: tasks.length,
      tasks
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee updates their project task status
const updateProjectTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "In Progress", "Completed"].includes(status)) {
      return res.status(400).json({
        message: "Invalid task status"
      });
    }

    const task = await ProjectTask.findOne({
      _id: req.params.id,
      assignedTo: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Project task not found"
      });
    }

    task.status = status;
    task.completedAt =
      status === "Completed" ? new Date() : null;

    await task.save();

    res.status(200).json({
      message: "Project task status updated successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Manager views only their team's project tasks
const getTeamProjectTasks = async (req, res) => {
  try {
    const teamMembers = await User.find({
      manager: req.user.id,
      role: "Employee"
    }).select("_id");

    const employeeIds = teamMembers.map(
      employee => employee._id
    );

    const tasks = await ProjectTask.find({
      assignedTo: { $in: employeeIds }
    })
      .populate("project", "name description status")
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Team project tasks fetched successfully",
      totalTasks: tasks.length,
      tasks
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getMyProjects,
  getTeamProjects,
  updateProjectStatus,
  createProjectTask,
  getMyProjectTasks,
  updateProjectTaskStatus,
  getTeamProjectTasks
};
