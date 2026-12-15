const mongoose = require("mongoose");

const resignationSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    reason: {
      type: String,
      required: true
    },

    proposedLastWorkingDay: {
      type: Date,
      required: true
    },

    confirmedLastWorkingDay: {
      type: Date,
      default: null
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Forwarded to HR",
        "Approved",
        "Rejected"
      ],
      default: "Pending"
    },

    managerRemarks: {
      type: String,
      default: ""
    },

    hrRemarks: {
      type: String,
      default: ""
    },

    reviewedByManager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    reviewedByHR: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Resignation", resignationSchema);