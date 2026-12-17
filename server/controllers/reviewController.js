
const Review = require("../models/Review");
const User = require("../models/User");

// Add a review
const addReview = async (req, res) => {
  try {
    const { movieId, movieTitle, rating, comment } = req.body;

    if (!movieId || !movieTitle || rating == null || !comment?.trim()) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 10
    ) {
      return res.status(400).json({
        message: "Rating must be between 1 and 10",
      });
    }

    const user = await User.findById(req.user);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const existingReview = await Review.findOne({
      movieId: Number(movieId),
      user: req.user,
    });

    if (existingReview) {
      return res.status(400).json({
        message: "You have already reviewed this movie",
      });
    }

    const review = await Review.create({
      movieId: Number(movieId),
      movieTitle,
      user: req.user,
      userName: user.name,
      rating: Number(rating),
      comment: comment.trim(),
    });

    return res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    console.error("Add Review Error:", error);

    return res.status(500).json({
      message: "Unable to add review",
    });
  }
};

// Get reviews for a movie
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      movieId: Number(req.params.movieId),
    }).sort({ createdAt: -1 });

    return res.status(200).json(reviews);
  } catch (error) {
    console.error("Get Reviews Error:", error);

    return res.status(500).json({
      message: "Unable to fetch reviews",
    });
  }
};

// Edit your own review
const updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (
      rating == null ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 10 ||
      !comment?.trim()
    ) {
      return res.status(400).json({
        message: "Enter a valid rating (1-10) and comment",
      });
    }

    const review = await Review.findOneAndUpdate(
      {
        _id: req.params.reviewId,
        user: req.user,
      },
      {
        rating: Number(rating),
        comment: comment.trim(),
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!review) {
      return res.status(404).json({
        message: "Review not found or unauthorized",
      });
    }

    return res.status(200).json({
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    console.error("Update Review Error:", error);

    return res.status(500).json({
      message: "Unable to update review",
    });
  }
};

// Delete your own review
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.reviewId,
      user: req.user,
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found or unauthorized",
      });
    }

    return res.status(200).json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    console.error("Delete Review Error:", error);

    return res.status(500).json({
      message: "Unable to delete review",
    });
  }
};

module.exports = {
  addReview,
  getReviews,
  updateReview,
  deleteReview,
};
