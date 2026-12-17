
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const User = require("./models/User");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected!");

    rl.question("Enter your new CineScope password: ", async (password) => {
      if (!password || password.length < 6) {
        console.log("Password must be at least 6 characters.");
        rl.close();
        await mongoose.disconnect();
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.findByIdAndUpdate(
        "6b17ea2e4bcfc8d2c8ca62e9",
        { password: hashedPassword }
      );

      if (!user) {
        console.log("User not found!");
      } else {
        console.log("Password reset successfully!");
      }

      rl.close();
      await mongoose.disconnect();
    });
  } catch (error) {
    console.error("Error:", error.message);
    rl.close();
    await mongoose.disconnect();
  }
}

resetPassword();

