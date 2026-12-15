
const EmployeeProfile = require("../models/EmployeeProfile");
const User = require("../models/User");

// Employee views their own profile
const getMyProfile = async (req, res) => {
  try {
    const profile = await EmployeeProfile.findOne({
      user: req.user.id
    }).populate("user", "name email role");

    if (!profile) {
      return res.status(404).json({
        message: "Employee profile not found"
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee creates their profile
const createProfile = async (req, res) => {
  try {
    const {
      phone,
      department,
      designation,
      dateOfJoining,
      address,
      emergencyContact
    } = req.body;

    const existingProfile = await EmployeeProfile.findOne({
      user: req.user.id
    });

    if (existingProfile) {
      return res.status(400).json({
        message: "Employee profile already exists"
      });
    }

    const profile = await EmployeeProfile.create({
      user: req.user.id,
      phone,
      department,
      designation,
      dateOfJoining,
      address,
      emergencyContact
    });

    res.status(201).json({
      message: "Employee profile created successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Employee updates their own profile
const updateProfile = async (req, res) => {
  try {
    const {
      phone,
      department,
      designation,
      dateOfJoining,
      address,
      emergencyContact
    } = req.body;

    const profile = await EmployeeProfile.findOneAndUpdate(
      { user: req.user.id },
      {
        phone,
        department,
        designation,
        dateOfJoining,
        address,
        emergencyContact
      },
      {
        new: true,
        runValidators: true
      }
    ).populate("user", "name email role");

    if (!profile) {
      return res.status(404).json({
        message: "Employee profile not found"
      });
    }

    res.status(200).json({
      message: "Employee profile updated successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// HR or Manager views an employee profile
const getEmployeeProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const employee = await User.findOne({
      _id: userId,
      role: "Employee"
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    // Managers can view only their assigned employees
    if (
      req.user.role === "Manager" &&
      employee.manager?.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "You can only view profiles of your team members"
      });
    }

    const profile = await EmployeeProfile.findOne({
      user: userId
    }).populate("user", "name email role status");

    if (!profile) {
      return res.status(404).json({
        message: "Employee profile not found"
      });
    }

    res.status(200).json({
      message: "Employee profile fetched successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getMyProfile,
  createProfile,
  updateProfile,
  getEmployeeProfile
};
