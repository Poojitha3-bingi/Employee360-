
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const resetPassword = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/PeopleFlow");

    const hashedPassword = await bcrypt.hash("Rahul@123", 10);

    const user = await User.findOneAndUpdate(
      { email: "rahul@peopleflow.com" },
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      console.log("Rahul's account not found");
    } else {
      console.log("Rahul's password reset successfully!");
      console.log("Email:", user.email);
      console.log("Password: Rahul@123");
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.log("Error:", error.message);
    process.exit(1);
  }
};

resetPassword();
