
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createHR = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/PeopleFlow");

    console.log("MongoDB Connected");

    const email = process.env.HR_EMAIL;
    const password = process.env.HR_PASSWORD;

    if (!email || !password) {
      throw new Error(
        "HR_EMAIL and HR_PASSWORD are required in .env"
      );
    }

    if (password.length < 6) {
      throw new Error("HR password must contain at least 6 characters");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await User.findOne({ email });

    if (existingUser) {

      if (existingUser.role !== "HR") {
        throw new Error(
          "This email already belongs to a non-HR account."
        );
      }

      existingUser.name = "HR Administrator";
      existingUser.password = hashedPassword;

      await existingUser.save();

      console.log("Existing HR account updated successfully!");

    } else {

      await User.create({
        name: "HR Administrator",
        email: email,
        password: hashedPassword,
        role: "HR"
      });

      console.log("HR account created successfully!");
    }

    console.log("HR Email:", email);
    console.log("HR Password updated successfully!");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected");
  }
};

createHR();
