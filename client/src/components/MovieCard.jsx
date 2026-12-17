

import { useState } from "react";
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function MovieCard({ movie, showRemove = false }) {
  const { removeFromWatchlist } = useWatchlist();

  const [removing, setRemoving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [imageError, setImageError] = useState(false);

  const poster =
    movie.poster_path && !imageError
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "/no-poster.png";

  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "N/A";

  const rating = Number(movie.vote_average || 0).toFixed(1);

  const handleRemove = async () => {
    if (removing) return;

    setRemoving(true);

    try {
      await removeFromWatchlist(movie.id);
      setShowModal(false);
    } finally {
      setRemoving(false);
    }
  };

  return (
    <>
      <article className="movie-card">
        <Link
          to={`/movie/${movie.id}`}
          className="movie-card-link"
          aria-label={`View details for ${movie.title}`}
        >
          <div className="movie-poster-container">
            <img
              src={poster}
              alt={`${movie.title || "Movie"} poster`}
              loading="lazy"
              onError={() => setImageError(true)}
            />

            <span
              className="movie-rating"
              aria-label={`Rating ${rating} out of 10`}
            >
              ★ {rating}
            </span>

            <div className="movie-hover-overlay">
              <span className="view-details-btn">
                View Details →
              </span>
            </div>
          </div>

          <div className="movie-card-info">
            <h3 title={movie.title}>
              {movie.title || "Untitled Movie"}
            </h3>

            <div className="movie-card-meta">
              <span>{releaseYear}</span>
              <span className="movie-meta-divider">•</span>
              <span>Movie</span>
            </div>
          </div>
        </Link>

        {showRemove && (
          <button
            type="button"
            className="remove-watchlist-btn"
            onClick={() => setShowModal(true)}
            disabled={removing}
          >
            Remove from Watchlist
          </button>
        )}
      </article>

      {showModal && (
        <div
          className="confirmation-overlay"
          onClick={() => !removing && setShowModal(false)}
        >
          <div
            className="confirmation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="confirmation-title">
              Remove Movie?
            </h2>

            <p>
              Are you sure you want to remove{" "}
              <strong>{movie.title}</strong> from your watchlist?
            </p>

            <div className="confirmation-actions">
              <button
                type="button"
                className="cancel-remove-btn"
                onClick={() => setShowModal(false)}
                disabled={removing}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-remove-btn"
                onClick={handleRemove}
                disabled={removing}
              >
                {removing ? "Removing..." : "Remove Movie"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MovieCard;
