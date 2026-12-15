
const mongoose = require("mongoose");

const exitManagementSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    resignation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resignation",
      required: true
    },

    assetReturned: {
      type: Boolean,
      default: false
    },

    knowledgeTransferCompleted: {
      type: Boolean,
      default: false
    },

    exitInterviewCompleted: {
      type: Boolean,
      default: false
    },

    accessRevoked: {
      type: Boolean,
      default: false
    },

    exitStatus: {
      type: String,
      enum: ["In Progress", "Completed"],
      default: "In Progress"
    },

    remarks: {
      type: String,
      default: ""
    },

    completedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "ExitManagement",
  exitManagementSchema
);
