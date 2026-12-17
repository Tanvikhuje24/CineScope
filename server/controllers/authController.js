
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

// Gmail transporter
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS?.replace(/\s/g, ""),
  },
});

// Verify Gmail connection
transporter.verify((error) => {
  if (error) {
    console.error("Gmail SMTP Connection Failed:", error.message);
  } else {
    console.log("Gmail SMTP Connection Successful!");
  }
});

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// REGISTER
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Registration successful!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Registration Error:", error.message);

    res.status(500).json({
      message: "Registration failed.",
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    res.json({
      message: "Login successful!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Login Error:", error.message);

    res.status(500).json({
      message: "Login failed.",
    });
  }
};

// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();

    console.log("FORGOT PASSWORD REQUEST:", email);
    console.log("DATABASE:", User.db.name);
    console.log("COLLECTION:", User.collection.name);

    // Diagnostic: list registered email addresses
    const allUsers = await User.find({}, "email").lean();

    console.log(
      "REGISTERED EMAILS:",
      allUsers.map((user) => JSON.stringify(user.email))
    );

    const user = await User.findOne({
      email: email,
    });

    console.log("USER FOUND:", Boolean(user));

    // Generic response protects account privacy
    if (!user) {
      return res.status(200).json({
        message:
          "If an account with that email exists, a reset link has been sent.",
      });
    }

    // Generate secure reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save();

    console.log("RESET TOKEN SAVED SUCCESSFULLY");

    const resetURL =
      `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    console.log("ATTEMPTING TO SEND RESET EMAIL");

    const info = await transporter.sendMail({
      from: `"CineScope" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "CineScope Password Reset",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>CineScope Password Reset</h2>

          <p>You requested to reset your CineScope account password.</p>

          <p>Click the button below to create a new password.</p>

          <a href="${resetURL}"
             style="
               display: inline-block;
               padding: 12px 20px;
               background: #e50914;
               color: white;
               text-decoration: none;
               border-radius: 5px;
             ">
             Reset Password
          </a>

          <p>This link expires in 15 minutes.</p>

          <p>If you did not request this, ignore this email.</p>
        </div>
      `,
    });

    console.log("RESET EMAIL SENT:", info.messageId);
    console.log("SMTP RESPONSE:", info.response);

    res.status(200).json({
      message: "If an account with that email exists, a reset link has been sent.",
    });
  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error);

    res.status(500).json({
      message: "Unable to send reset email. Please try again.",
    });
  }
};

// RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        message: "Reset link is invalid or has expired.",
      });
    }

    user.password = await bcrypt.hash(password, 10);

    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    res.json({
      message: "Password reset successful! Please login.",
    });
  } catch (error) {
    console.error("Reset Password Error:", error.message);

    res.status(500).json({
      message: "Password reset failed.",
    });
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
};
