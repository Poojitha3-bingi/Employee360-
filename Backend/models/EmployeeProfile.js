
const mongoose = require("mongoose");

const employeeProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    phone: {
      type: String,
      default: ""
    },

    department: {
      type: String,
      default: ""
    },

    designation: {
      type: String,
      default: ""
    },

    dateOfJoining: {
      type: Date
    },

    address: {
      type: String,
      default: ""
    },

    emergencyContact: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "EmployeeProfile",
  employeeProfileSchema
);
