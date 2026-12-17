
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Bookmark,
  Film,
  Star,
  Trophy,
  Search,
  SlidersHorizontal,
  RotateCcw,
  TrendingUp,
  Clapperboard,
  ChartNoAxesColumn,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import MovieGrid from "../components/MovieGrid";
import { useWatchlist } from "../context/WatchlistContext";

function Watchlist() {
  const { watchlist } = useWatchlist();

  const [sortBy, setSortBy] = useState("default");
  const [minRating, setMinRating] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Statistics
  const ratings = watchlist.map((movie) =>
    Number(movie.vote_average || 0)
  );

  const averageRating =
    ratings.length > 0
      ? (
          ratings.reduce((total, rating) => total + rating, 0) /
          ratings.length
        ).toFixed(1)
      : "0.0";

  const highestRatedMovie =
    watchlist.length > 0
      ? watchlist.reduce((best, movie) =>
          Number(movie.vote_average || 0) >
          Number(best.vote_average || 0)
            ? movie
            : best
        )
      : null;

  const lowestRatedMovie =
    watchlist.length > 0
      ? watchlist.reduce((lowest, movie) =>
          Number(movie.vote_average || 0) <
          Number(lowest.vote_average || 0)
            ? movie
            : lowest
        )
      : null;

  // Genre distribution
  const genreCounts = {};

  watchlist.forEach((movie) => {
    (movie.genres || []).forEach((genre) => {
      const genreName =
        typeof genre === "string" ? genre : genre.name;

      if (genreName) {
        genreCounts[genreName] =
          (genreCounts[genreName] || 0) + 1;
      }
    });
  });

  const genreData = Object.entries(genreCounts).sort(
    (a, b) => b[1] - a[1]
  );

  const mostPopularGenre =
    genreData.length > 0 ? genreData[0][0] : "Not available";

  const maxGenreCount =
    genreData.length > 0 ? genreData[0][1] : 1;

  // Rating distribution
  const ratingRanges = [
    { label: "9–10", min: 9, max: 10 },
    { label: "8–8.9", min: 8, max: 9 },
    { label: "7–7.9", min: 7, max: 8 },
    { label: "Below 7", min: 0, max: 7 },
  ];

  const ratingData = ratingRanges.map((range, index) => ({
    ...range,
    count: ratings.filter((rating) => {
      if (index === 0) return rating >= 9 && rating <= 10;
      if (index === 1) return rating >= 8 && rating < 9;
      if (index === 2) return rating >= 7 && rating < 8;
      return rating < 7;
    }).length,
  }));

  const maxRatingCount = Math.max(
    1,
    ...ratingData.map((item) => item.count)
  );

  // Search, filter and sort
  const sortedWatchlist = useMemo(() => {
    const filtered = watchlist.filter((movie) => {
      const matchesSearch = (movie.title || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesRating =
        minRating === "all" ||
        Number(movie.vote_average || 0) >= Number(minRating);

      return matchesSearch && matchesRating;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (
            Number(b.vote_average || 0) -
            Number(a.vote_average || 0)
          );

        case "newest":
          return (
            new Date(b.release_date || 0) -
            new Date(a.release_date || 0)
          );

        case "oldest":
          return (
            new Date(a.release_date || 0) -
            new Date(b.release_date || 0)
          );

        case "az":
          return (a.title || "").localeCompare(b.title || "");

        default:
          return 0;
      }
    });
  }, [watchlist, searchTerm, minRating, sortBy]);

  const clearFilters = () => {
    setSearchTerm("");
    setMinRating("all");
    setSortBy("default");
  };

  const filtersApplied =
    searchTerm !== "" ||
    minRating !== "all" ||
    sortBy !== "default";

  return (
    <>
      <Navbar />

      <main className="cinema-watchlist-page">
        {/* HERO */}
        <section className="watchlist-hero">
          <div className="watchlist-hero-content">
            <span className="watchlist-eyebrow">
              <Sparkles size={15} />
              YOUR PERSONAL COLLECTION
            </span>

            <h1>
              Your Movies.
              <br />
              <span>Your Collection.</span>
            </h1>

            <p>
              Every story you love, saved in one place.
              Keep track of your favourite movies and discover
              what to watch next.
            </p>

            <div className="watchlist-hero-actions">
              <a href="#saved-movies" className="watchlist-primary-btn">
                <Bookmark size={17} />
                View Collection
              </a>

              <Link to="/discover" className="watchlist-secondary-btn">
                <Clapperboard size={17} />
                Discover Movies
              </Link>
            </div>
          </div>

          <div className="watchlist-hero-visual">
            <div className="watchlist-visual-icon">
              <Film size={72} strokeWidth={1.1} />
              <span>
                <Bookmark size={25} fill="currentColor" />
              </span>
            </div>
            <p>YOUR CINEMA, YOUR RULES.</p>
          </div>
        </section>

        <section className="watchlist-main-content">
          {/* HEADER */}
          <div className="watchlist-section-heading">
            <div>
              <span className="watchlist-section-eyebrow">
                YOUR LIBRARY
              </span>
              <h2>My Watchlist</h2>
              <p>All your saved movies, together.</p>
            </div>

            <span className="watchlist-count">
              <Bookmark size={16} />
              {watchlist.length}{" "}
              {watchlist.length === 1 ? "Movie" : "Movies"}
            </span>
          </div>

          {/* EMPTY STATE */}
          {watchlist.length === 0 ? (
            <div className="watchlist-empty-state">
              <div className="watchlist-empty-icon">
                <Bookmark size={42} />
              </div>

              <h2>Your collection starts here.</h2>

              <p>
                You haven't saved any movies yet. Explore the
                collection and add movies you want to watch.
              </p>

              <Link to="/discover" className="watchlist-primary-btn">
                <Film size={17} />
                Explore Movies
              </Link>
            </div>
          ) : (
            <>
              {/* STATISTICS */}
              <div className="watchlist-stats">
                <div className="watchlist-stat-card">
                  <div className="watchlist-stat-top">
                    <span>Total Movies</span>
                    <Film size={20} />
                  </div>
                  <h3>{watchlist.length}</h3>
                  <p>Movies in your collection</p>
                </div>

                <div className="watchlist-stat-card">
                  <div className="watchlist-stat-top">
                    <span>Average Rating</span>
                    <Star size={20} />
                  </div>
                  <h3>
                    {averageRating}
                    <small>/10</small>
                  </h3>
                  <p>Your collection's average score</p>
                </div>

                <div className="watchlist-stat-card">
                  <div className="watchlist-stat-top">
                    <span>Highest Rated</span>
                    <Trophy size={20} />
                  </div>
                  <h3 className="watchlist-stat-movie">
                    {highestRatedMovie?.title || "N/A"}
                  </h3>
                  <p>
                    <Star size={13} fill="currentColor" />
                    {" "}
                    {Number(
                      highestRatedMovie?.vote_average || 0
                    ).toFixed(1)}
                    /10
                  </p>
                </div>

                <div className="watchlist-stat-card">
                  <div className="watchlist-stat-top">
                    <span>Lowest Rated</span>
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="watchlist-stat-movie">
                    {lowestRatedMovie?.title || "N/A"}
                  </h3>
                  <p>
                    <Star size={13} fill="currentColor" />
                    {" "}
                    {Number(
                      lowestRatedMovie?.vote_average || 0
                    ).toFixed(1)}
                    /10
                  </p>
                </div>
              </div>

              {/* INSIGHTS */}
              <section className="watchlist-insights">
                <div className="watchlist-insights-heading">
                  <div>
                    <span className="watchlist-section-eyebrow">
                      YOUR MOVIE TASTE
                    </span>
                    <h2>Collection Insights</h2>
                  </div>

                  <ChartNoAxesColumn size={25} />
                </div>

                <div className="watchlist-insights-grid">
                  {/* MOST POPULAR GENRE */}
                  <div className="watchlist-insight-card">
                    <div className="watchlist-insight-title">
                      <span>Most Popular Genre</span>
                      <Clapperboard size={19} />
                    </div>

                    <h3 className="watchlist-popular-genre">
                      {mostPopularGenre}
                    </h3>

                    <p>
                      {genreData.length > 0
                        ? `${genreCounts[mostPopularGenre]} saved movies`
                        : "Add movies with genre information"}
                    </p>
                  </div>

                  {/* GENRE DISTRIBUTION */}
                  <div className="watchlist-insight-card">
                    <div className="watchlist-insight-title">
                      <span>Genre Distribution</span>
                      <ChartNoAxesColumn size={19} />
                    </div>

                    {genreData.length === 0 ? (
                      <p className="watchlist-insight-empty">
                        Genre information is not available yet.
                      </p>
                    ) : (
                      <div className="watchlist-insight-bars">
                        {genreData.map(([genre, count]) => (
                          <div
                            className="watchlist-insight-bar-item"
                            key={genre}
                          >
                            <div className="watchlist-insight-bar-label">
                              <span>{genre}</span>
                              <span>{count}</span>
                            </div>

                            <div className="watchlist-insight-track">
                              <div
                                className="watchlist-insight-fill"
                                style={{
                                  width: `${
                                    (count / maxGenreCount) * 100
                                  }%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* RATING DISTRIBUTION */}
                  <div className="watchlist-insight-card">
                    <div className="watchlist-insight-title">
                      <span>Rating Distribution</span>
                      <Star size={19} />
                    </div>

                    <div className="watchlist-insight-bars">
                      {ratingData.map((item) => (
                        <div
                          className="watchlist-insight-bar-item"
                          key={item.label}
                        >
                          <div className="watchlist-insight-bar-label">
                            <span>{item.label}</span>
                            <span>{item.count} movies</span>
                          </div>

                          <div className="watchlist-insight-track">
                            <div
                              className="watchlist-insight-fill rating-fill"
                              style={{
                                width: `${
                                  (item.count / maxRatingCount) * 100
                                }%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* SAVED MOVIES */}
              <section
                className="watchlist-movies-section"
                id="saved-movies"
              >
                <div className="watchlist-movies-heading">
                  <div>
                    <span className="watchlist-section-eyebrow">
                      KEEP EXPLORING
                    </span>
                    <h2>Your Saved Movies</h2>
                  </div>

                  <span className="watchlist-results">
                    Showing {sortedWatchlist.length} of{" "}
                    {watchlist.length} movies
                  </span>
                </div>

                {/* SEARCH */}
                <div className="watchlist-search">
                  <Search size={19} />

                  <input
                    type="text"
                    placeholder="Search your saved movies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* FILTERS */}
                <div className="watchlist-controls">
                  <div className="watchlist-control-group">
                    <label htmlFor="sortMovies">
                      <SlidersHorizontal size={15} />
                      Sort By
                    </label>

                    <select
                      id="sortMovies"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="default">Recently Added</option>
                      <option value="rating">Highest Rated</option>
                      <option value="newest">Newest Releases</option>
                      <option value="oldest">Oldest Releases</option>
                      <option value="az">Name (A–Z)</option>
                    </select>
                  </div>

                  <div className="watchlist-control-group">
                    <label htmlFor="ratingFilter">
                      <Star size={15} />
                      Minimum Rating
                    </label>

                    <select
                      id="ratingFilter"
                      value={minRating}
                      onChange={(e) => setMinRating(e.target.value)}
                    >
                      <option value="all">All Movies</option>
                      <option value="7">Rating 7+</option>
                      <option value="8">Rating 8+</option>
                      <option value="9">Rating 9+</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="watchlist-reset-btn"
                    onClick={clearFilters}
                    disabled={!filtersApplied}
                  >
                    <RotateCcw size={15} />
                    Clear Filters
                  </button>
                </div>

                {/* RESULTS */}
                {sortedWatchlist.length === 0 ? (
                  <div className="watchlist-no-results">
                    <Search size={32} />
                    <h3>No matching movies found</h3>
                    <p>
                      Try another search or change your filters.
                    </p>
                    <button onClick={clearFilters}>
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <MovieGrid
                    movies={sortedWatchlist}
                    showRemove={true}
                  />
                )}
              </section>
            </>
          )}
        </section>
      </main>
    </>
  );
}

export default Watchlist;
