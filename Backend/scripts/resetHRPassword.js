
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const resetHRPassword = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    if (!process.env.HR_EMAIL || !process.env.HR_PASSWORD) {
      throw new Error("HR_EMAIL or HR_PASSWORD is missing");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const hashedPassword = await bcrypt.hash(
      process.env.HR_PASSWORD,
      10
    );

    const user = await User.findOneAndUpdate(
      {
        email: process.env.HR_EMAIL,
        role: "HR"
      },
      {
        $set: { password: hashedPassword }
      },
      { new: true }
    );

    if (!user) {
      throw new Error("HR account not found in Atlas");
    }

    console.log("HR password reset successfully!");
    console.log("HR Email:", user.email);

  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected");
  }
};

resetHRPassword();
