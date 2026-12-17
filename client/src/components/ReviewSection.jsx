

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ReviewSection({ movieId, movieTitle }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState("10");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editRating, setEditRating] = useState("10");
  const [editComment, setEditComment] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const fetchReviews = async () => {
    try {
      const response = await api.get(`/reviews/${movieId}`);
      setReviews(response.data);
    } catch (err) {
      console.error("Unable to fetch reviews:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [movieId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Please login to write a review.");
      return;
    }

    if (!comment.trim()) {
      setError("Please enter your review.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/reviews", {
        movieId,
        movieTitle,
        rating: Number(rating),
        comment: comment.trim(),
      });

      setComment("");
      setRating("10");
      await fetchReviews();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit review."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (review) => {
    setEditingId(review._id);
    setEditRating(String(review.rating));
    setEditComment(review.comment);
    setError("");
  };

  const handleUpdate = async (e, reviewId) => {
    e.preventDefault();
    setError("");

    if (!editComment.trim()) {
      setError("Please enter your review.");
      return;
    }

    try {
      await api.put(`/reviews/${reviewId}`, {
        rating: Number(editRating),
        comment: editComment.trim(),
      });

      setEditingId(null);
      setEditComment("");
      await fetchReviews();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update review."
      );
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditRating("10");
    setEditComment("");
    setError("");
  };

  const handleDelete = async (reviewId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/reviews/${reviewId}`);
      await fetchReviews();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete review."
      );
    }
  };

  const renderStars = (value) => {
    const filledStars = Math.round(Number(value) / 2);

    return (
      <span className="review-stars">
        {"★".repeat(filledStars)}
        {"☆".repeat(5 - filledStars)}
      </span>
    );
  };

  return (
    <section className="review-section">
      <div className="review-heading">
        <span className="details-label">COMMUNITY REVIEWS</span>
        <h2>Reviews & Ratings</h2>
        <p>See what other movie lovers think about this film.</p>
      </div>

      {token ? (
        <form className="review-form" onSubmit={handleSubmit}>
          <h3>Write Your Review</h3>

          <label htmlFor="review-rating">Your Rating</label>

          <select
            id="review-rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {value}/10
              </option>
            ))}
          </select>

          <textarea
            placeholder="Share your thoughts about this movie..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={1000}
            required
          />

          <div className="review-form-footer">
            <small>{comment.length}/1000 characters</small>

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </form>
      ) : (
        <div className="review-login-prompt">
          <p>Want to share your opinion?</p>
          <Link to="/login">Login to write a review</Link>
        </div>
      )}

      {error && <p className="auth-error">{error}</p>}

      <div className="review-list">
        <div className="review-list-heading">
          <h3>What People Are Saying</h3>
          <span>{reviews.length} Reviews</span>
        </div>

        {reviews.length === 0 ? (
          <div className="empty-reviews">
            <span>✍️</span>
            <h3>No Reviews Yet</h3>
            <p>Be the first to share your thoughts about this movie!</p>
          </div>
        ) : (
          reviews.map((review) => {
            const isOwner =
              user &&
              (String(review.user) === String(user._id) ||
                String(review.user) === String(user.id));

            return (
              <div className="review-card" key={review._id}>
                {editingId === review._id ? (
                  <form
                    className="review-form edit-review-form"
                    onSubmit={(e) => handleUpdate(e, review._id)}
                  >
                    <h3>Edit Your Review</h3>

                    <label>Update Rating</label>

                    <select
                      value={editRating}
                      onChange={(e) => setEditRating(e.target.value)}
                    >
                      {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((value) => (
                        <option key={value} value={value}>
                          {value}/10
                        </option>
                      ))}
                    </select>

                    <textarea
                      value={editComment}
                      onChange={(e) => setEditComment(e.target.value)}
                      maxLength={1000}
                      required
                    />

                    <div className="review-actions">
                      <button type="submit">Save Changes</button>

                      <button
                        type="button"
                        className="review-cancel-btn"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="review-card-header">
                      <div className="review-user-info">
                        <div className="review-avatar">
                          {review.userName?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div>
                          <strong>{review.userName}</strong>
                          <small>
                            {new Date(review.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </small>
                        </div>
                      </div>

                      <div className="review-rating">
                        {renderStars(review.rating)}
                        <strong>{review.rating}/10</strong>
                      </div>
                    </div>

                    <p className="review-comment">{review.comment}</p>

                    {isOwner && (
                      <div className="review-actions">
                        <button
                          type="button"
                          className="review-edit-btn"
                          onClick={() => handleEdit(review)}
                        >
                          Edit Review
                        </button>

                        <button
                          type="button"
                          className="review-delete-btn"
                          onClick={() => handleDelete(review._id)}
                        >
                          Delete Review
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

export default ReviewSection;
