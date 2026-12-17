
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bookmark,
  BookmarkCheck,
  Clock3,
  CalendarDays,
  Star,
  Film,
  Globe,
  TrendingUp,
  MessageSquare,
  Play,
  ArrowLeft,
} from "lucide-react";

import Navbar from "../components/Navbar";
import ReviewSection from "../components/ReviewSection";
import { useWatchlist } from "../context/WatchlistContext";
import api from "../services/api";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToWatchlist, isInWatchlist } = useWatchlist();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/movies/${id}`);
        setMovie(response.data);
      } catch (err) {
        console.error("Movie Details Error:", err);
        setError("Unable to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="details-loading">
          <div className="details-loader"></div>
          <p>Preparing your cinematic experience...</p>
        </div>
      </>
    );
  }

  if (error || !movie) {
    return (
      <>
        <Navbar />
        <div className="details-error">
          <Film size={45} />
          <h2>Movie Not Available</h2>
          <p>{error || "Movie not found."}</p>
          <Link to="/" className="details-back-home">
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </>
    );
  }

  const saved = isInWatchlist(movie.id);

  const trailer =
    movie.videos?.results?.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official
    ) ||
    movie.videos?.results?.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer"
    );

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "";

  const releaseDate = movie.release_date
    ? new Date(`${movie.release_date}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "Release date unavailable";

  const handleAddToWatchlist = () => {
    if (saved) return;

    const movieToSave = {
      ...movie,
      genres: (movie.genres || []).map((genre) => ({
        id: genre.id,
        name: genre.name,
      })),
    };

    addToWatchlist(movieToSave);
  };

  return (
    <>
      <Navbar />

      <main className="cinema-details-page">
        {/* Cinematic Hero */}
        <section
          className="cinema-details-hero"
          style={{
            backgroundImage: backdropUrl
              ? `linear-gradient(90deg, rgba(7,8,13,0.98) 0%, rgba(7,8,13,0.91) 42%, rgba(7,8,13,0.55) 100%), linear-gradient(0deg, #08090e 0%, transparent 45%), url(${backdropUrl})`
              : "linear-gradient(120deg, #10131f, #252735)",
          }}
        >
          <div className="cinema-details-container">
            <div className="cinema-poster-wrapper">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={`${movie.title} poster`}
                  className="cinema-details-poster"
                />
              ) : (
                <div className="cinema-no-poster">
                  <Film size={45} />
                  <span>Poster Unavailable</span>
                </div>
              )}

              <div className="poster-caption">
                <Star size={15} fill="currentColor" />
                <span>
                  {movie.vote_average?.toFixed(1) || "N/A"} / 10
                </span>
              </div>
            </div>

            <div className="cinema-details-content">
              <Link to="/discover" className="details-discover-link">
                <ArrowLeft size={16} />
                Back to Discover
              </Link>

              <span className="cinema-details-eyebrow">
                <Film size={15} />
                CINESCOPE MOVIE GUIDE
              </span>

              <h1>{movie.title}</h1>

              {movie.tagline && (
                <p className="cinema-movie-tagline">
                  "{movie.tagline}"
                </p>
              )}

              <div className="cinema-movie-meta">
                <span className="cinema-rating">
                  <Star size={17} fill="currentColor" />
                  {movie.vote_average?.toFixed(1) || "N/A"}
                </span>

                <span>
                  <CalendarDays size={16} />
                  {releaseDate}
                </span>

                <span>
                  <Clock3 size={16} />
                  {movie.runtime
                    ? `${movie.runtime} min`
                    : "Runtime N/A"}
                </span>
              </div>

              <div className="cinema-genre-list">
                {movie.genres?.map((genre) => (
                  <span key={genre.id}>{genre.name}</span>
                ))}
              </div>

              <div className="cinema-overview">
                <h2>About the Movie</h2>
                <p>
                  {movie.overview || "No overview available for this movie."}
                </p>
              </div>

              <div className="cinema-details-actions">
                <button
                  className={`cinema-watchlist-btn ${
                    saved ? "is-saved" : ""
                  }`}
                  onClick={handleAddToWatchlist}
                  disabled={saved}
                >
                  {saved ? (
                    <>
                      <BookmarkCheck size={19} />
                      Added to Watchlist
                    </>
                  ) : (
                    <>
                      <Bookmark size={19} />
                      Add to Watchlist
                    </>
                  )}
                </button>

                <Link
                  to="/discover"
                  className="cinema-explore-btn"
                >
                  Explore Movies
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Movie Information */}
        <section className="cinema-extra-section">
          <div className="cinema-section-heading">
            <span>MORE INFORMATION</span>
            <h2>Movie at a Glance</h2>
          </div>

          <div className="cinema-extra-grid">
            <div className="cinema-extra-card">
              <Globe size={22} />
              <span>Original Language</span>
              <h3>
                {movie.original_language?.toUpperCase() || "N/A"}
              </h3>
            </div>

            <div className="cinema-extra-card">
              <TrendingUp size={22} />
              <span>Popularity</span>
              <h3>
                {Number(movie.popularity || 0).toFixed(0)}
              </h3>
            </div>

            <div className="cinema-extra-card">
              <MessageSquare size={22} />
              <span>Vote Count</span>
              <h3>{movie.vote_count || 0}</h3>
            </div>

            <div className="cinema-extra-card">
              <Film size={22} />
              <span>Release Status</span>
              <h3>{movie.status || "N/A"}</h3>
            </div>
          </div>
        </section>

        {/* Official Trailer */}
        <section className="cinema-trailer-section">
          <div className="cinema-section-heading">
            <span>WATCH THE PREVIEW</span>
            <h2>Official Trailer</h2>
            <p>Experience a glimpse of {movie.title}.</p>
          </div>

          {trailer ? (
            <div className="cinema-trailer-wrapper">
              <div className="trailer-container">
                <iframe
                  key={trailer.key}
                  src={`https://www.youtube.com/embed/${trailer.key}?playsinline=1&controls=1&rel=0`}
                  title={`${movie.title} Official Trailer`}
                  loading="eager"
                  referrerPolicy="origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                    display: "block",
                    pointerEvents: "auto",
                  }}
                />
              </div>

              <a
                className="cinema-youtube-link"
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play size={17} />
                Watch on YouTube
              </a>
            </div>
          ) : (
            <div className="cinema-no-trailer">
              <Film size={30} />
              <p>No official trailer is available for this movie.</p>
            </div>
          )}
        </section>

        {/* Reviews */}
        <section className="cinema-reviews-section">
          <div className="cinema-section-heading">
            <span>COMMUNITY VOICES</span>
            <h2>Reviews & Ratings</h2>
            <p>Share your thoughts about this movie.</p>
          </div>

          <ReviewSection
            movieId={movie.id}
            movieTitle={movie.title}
          />
        </section>
      </main>
    </>
  );
}

export default MovieDetails;
