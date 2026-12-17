
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} = require("../controllers/watchlistController");

// Get watchlist
router.get("/", protect, getWatchlist);

// Add movie
router.post("/", protect, addToWatchlist);

// Remove movie
router.delete("/:movieId", protect, removeFromWatchlist);

module.exports = router;
