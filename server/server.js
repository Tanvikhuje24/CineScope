

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const movieRoutes = require("./routes/movieRoutes");
const authRoutes = require("./routes/authRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");
const passwordRoutes = require("./routes/passwordRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://10.197.237.191:5173",
    ],
    credentials: true,
  })
);

app.use(express.json());

// API Routes
app.use("/api/movies", movieRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/password", passwordRoutes);
app.use("/api/reviews", reviewRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("CineScope Backend is Running!");
});

// Server Configuration
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log("================================");
      console.log("CineScope Backend Started");
      console.log(`Local: http://localhost:${PORT}`);
      console.log(`Network: http://10.197.237.191:${PORT}`);
      console.log(
        "JWT_SECRET loaded:",
        Boolean(process.env.JWT_SECRET)
      );
      console.log("================================");
    });
  } catch (error) {
    console.error("Server startup error:", error.message);
    process.exit(1);
  }
};

startServer();
