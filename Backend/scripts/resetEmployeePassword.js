
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const resetPassword = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/PeopleFlow");

    console.log("Connected to MongoDB");

    const hashedPassword = await bcrypt.hash("Rahul@123", 10);

    const user = await User.findOneAndUpdate(
      { email: "rahul@peopleflow.com" },
      { $set: { password: hashedPassword } },
      { returnDocument: "after" }
    );

    if (!user) {
      console.log("Rahul's account not found");
      return;
    }

    console.log("Rahul's password reset successfully!");
    console.log("Email:", user.email);
    console.log("New password: Rahul@123");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();
