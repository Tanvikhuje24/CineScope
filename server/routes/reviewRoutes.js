
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addReview,
  getReviews,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");

// Get all reviews for a movie
router.get("/:movieId", getReviews);

// Add a review (login required)
router.post("/", protect, addReview);

// Edit your own review (login required)
router.put("/:reviewId", protect, updateReview);

// Delete your own review (login required)
router.delete("/:reviewId", protect, deleteReview);

module.exports = router;
