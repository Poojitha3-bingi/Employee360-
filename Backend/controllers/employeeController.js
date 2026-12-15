
const User = require("../models/User");
const EmployeeProfile = require("../models/EmployeeProfile");

// HR views all employees
const getAllEmployees = async (req, res) => {
  try {
    const employees = await User.find({
      role: "Employee"
    })
      .select("-password")
      .populate("manager", "name email");

    const employeeIds = employees.map((employee) => employee._id);

    const profiles = await EmployeeProfile.find({
      user: { $in: employeeIds }
    });

    const employeeList = employees.map((employee) => {
      const profile = profiles.find(
        (item) =>
          item.user.toString() === employee._id.toString()
      );

      return {
        ...employee.toObject(),
        employeeProfile: profile || null
      };
    });

    res.status(200).json({
      message: "Employees fetched successfully",
      employees: employeeList
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch employees",
      error: error.message
    });
  }
};


// HR views one employee
const getEmployeeById = async (req, res) => {
  try {
    const employee = await User.findOne({
      _id: req.params.id,
      role: "Employee"
    })
      .select("-password")
      .populate("manager", "name email");

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    const profile = await EmployeeProfile.findOne({
      user: employee._id
    });

    res.status(200).json({
      message: "Employee fetched successfully",
      employee: {
        ...employee.toObject(),
        employeeProfile: profile || null
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch employee",
      error: error.message
    });
  }
};


// HR assigns a manager to an employee
const assignManager = async (req, res) => {
  try {
    const { managerId } = req.body;

    if (!managerId) {
      return res.status(400).json({
        message: "Please select a manager"
      });
    }

    const employee = await User.findOne({
      _id: req.params.id,
      role: "Employee",
      status: "Active"
    });

    if (!employee) {
      return res.status(404).json({
        message: "Active employee not found"
      });
    }

    const manager = await User.findOne({
      _id: managerId,
      role: "Manager",
      status: "Active"
    });

    if (!manager) {
      return res.status(404).json({
        message: "Active manager not found"
      });
    }

    employee.manager = manager._id;
    await employee.save();

    await employee.populate("manager", "name email");

    res.status(200).json({
      message: "Manager assigned successfully",
      employee
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to assign manager",
      error: error.message
    });
  }
};


// Manager views employees assigned to them
const getMyTeam = async (req, res) => {
  try {
    const employees = await User.find({
      manager: req.user.id,
      role: "Employee",
      status: "Active"
    })
      .select("-password")
      .populate("manager", "name email");

    const employeeIds = employees.map(
      (employee) => employee._id
    );

    const profiles = await EmployeeProfile.find({
      user: { $in: employeeIds }
    });

    const teamMembers = employees.map((employee) => {
      const profile = profiles.find(
        (item) =>
          item.user.toString() === employee._id.toString()
      );

      return {
        ...employee.toObject(),
        department: profile?.department || "",
        designation: profile?.designation || "",
        dateOfJoining: profile?.dateOfJoining || null
      };
    });

    res.status(200).json({
      message: "Team members fetched successfully",
      teamMembers
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch team members",
      error: error.message
    });
  }
};


// HR views all active department managers
const getAllManagers = async (req, res) => {
  try {
    const managers = await User.find({
      role: "Manager",
      status: "Active"
    }).select("name email status");

    res.status(200).json({
      message: "Managers fetched successfully",
      managers
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch managers",
      error: error.message
    });
  }
};


module.exports = {
  getAllEmployees,
  getEmployeeById,
  assignManager,
  getMyTeam,
  getAllManagers
};
