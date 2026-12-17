
import { useMemo, useState } from "react";
import {
  Search as SearchIcon,
  X,
  SlidersHorizontal,
  Star,
  Film,
  TrendingUp,
  RotateCcw,
  Clapperboard,
} from "lucide-react";

import Navbar from "../components/Navbar";
import MovieGrid from "../components/MovieGrid";
import api from "../services/api";

const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 14, name: "Fantasy" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
];

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");

  const handleSearch = async (e) => {
    if (e) e.preventDefault();

    if (!query.trim()) {
      setError("Please enter a movie name.");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.get("/movies/search", {
        params: { query: query.trim() },
      });

      const results = response.data.results || [];
      setMovies(results);

      setSelectedGenre("all");
      setSortBy("popularity");

      if (results.length === 0) {
        setError("No movies found. Try another title.");
      }
    } catch (err) {
      console.error("Movie Search Error:", err);
      setError("Unable to search movies. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (selectedGenre !== "all") {
      result = result.filter((movie) =>
        movie.genre_ids?.includes(Number(selectedGenre))
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (b.vote_average || 0) - (a.vote_average || 0);

        case "newest":
          return (b.release_date || "").localeCompare(
            a.release_date || ""
          );

        case "oldest":
          return (a.release_date || "").localeCompare(
            b.release_date || ""
          );

        case "title":
          return (a.title || "").localeCompare(b.title || "");

        default:
          return (b.popularity || 0) - (a.popularity || 0);
      }
    });

    return result;
  }, [movies, selectedGenre, sortBy]);

  const clearFilters = () => {
    setSelectedGenre("all");
    setSortBy("popularity");
  };

  const clearSearch = () => {
    setQuery("");
    setMovies([]);
    setError("");
    clearFilters();
  };

  return (
    <>
      <Navbar />

      <main className="cinema-search-page">
        {/* Search Hero */}
        <section className="cinema-search-hero">
          <div className="cinema-search-hero-content">
            <span className="cinema-search-eyebrow">
              <Clapperboard size={16} />
              EXPLORE THE WORLD OF CINEMA
            </span>

            <h1>
              Every Movie.
              <span> One Search Away.</span>
            </h1>

            <p>
              Discover your next favourite movie. Explore genres,
              find hidden gems and create your perfect watchlist.
            </p>

            <form
              className="cinema-search-form"
              onSubmit={handleSearch}
            >
              <SearchIcon size={22} />

              <input
                type="text"
                placeholder="Search movies by title..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search movies by title"
              />

              {query && (
                <button
                  type="button"
                  className="cinema-search-clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search input"
                >
                  <X size={18} />
                </button>
              )}

              <button
                type="submit"
                disabled={loading}
                className="cinema-search-submit"
              >
                {loading ? "Searching..." : "Search"}
              </button>
            </form>

            <div className="cinema-search-highlights">
              <span>
                <TrendingUp size={16} />
                Discover popular movies
              </span>

              <span>
                <Star size={16} />
                Find top-rated titles
              </span>
            </div>
          </div>
        </section>

        {/* Search Results */}
        <section className="cinema-search-content">

          {/* Filters */}
          {movies.length > 0 && !loading && (
            <div className="cinema-search-filter-card">
              <div className="cinema-search-filter-heading">
                <div className="cinema-filter-title">
                  <SlidersHorizontal size={20} />
                  <div>
                    <h2>Refine Your Results</h2>
                    <p>Find movies that match your taste.</p>
                  </div>
                </div>

                <button
                  className="cinema-clear-filters"
                  onClick={clearFilters}
                >
                  <RotateCcw size={15} />
                  Reset Filters
                </button>
              </div>

              <div className="cinema-search-filter-controls">
                <div className="cinema-filter-field">
                  <label htmlFor="searchGenre">Filter by Genre</label>

                  <select
                    id="searchGenre"
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                  >
                    <option value="all">All Genres</option>

                    {genres.map((genre) => (
                      <option key={genre.id} value={genre.id}>
                        {genre.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="cinema-filter-field">
                  <label htmlFor="searchSort">Sort Results By</label>

                  <select
                    id="searchSort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popularity">Popularity</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest Releases</option>
                    <option value="oldest">Oldest Releases</option>
                    <option value="title">Title A–Z</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="cinema-search-message">
              <Film size={27} />
              <h3>
                {error === "Please enter a movie name."
                  ? "Start with a movie title"
                  : error === "No movies found. Try another title."
                    ? "No Movies Found"
                    : "Search Unavailable"}
              </h3>

              <p>{error}</p>

              {error === "Unable to search movies. Please try again." && (
                <button onClick={() => handleSearch()}>
                  <RotateCcw size={16} />
                  Retry Search
                </button>
              )}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <MovieGrid
              title="Searching Movies..."
              movies={[]}
              loading={true}
            />
          )}

          {/* Results */}
          {!loading && movies.length > 0 && (
            <div className="cinema-search-results">
              <div className="cinema-search-results-heading">
                <div>
                  <span>YOUR SEARCH COLLECTION</span>
                  <h2>Search Results</h2>
                  <p>
                    Showing {filteredMovies.length} of {movies.length} movies
                    {query.trim() && ` for "${query.trim()}"`}
                  </p>
                </div>

                <div className="cinema-search-result-count">
                  <Film size={16} />
                  {filteredMovies.length} Movies
                </div>
              </div>

              {filteredMovies.length > 0 ? (
                <MovieGrid
                  title=""
                  movies={filteredMovies}
                  loading={false}
                />
              ) : (
                <div className="cinema-search-empty-filter">
                  <SearchIcon size={35} />
                  <h3>No movies in this genre</h3>
                  <p>
                    Try selecting another genre or resetting your filters.
                  </p>
                  <button onClick={clearFilters}>
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Initial State */}
          {!loading && movies.length === 0 && !error && (
            <div className="cinema-search-initial">
              <div className="cinema-search-initial-icon">
                <SearchIcon size={35} />
              </div>

              <span>YOUR CINEMA JOURNEY STARTS HERE</span>
              <h2>What Would You Like to Watch?</h2>
              <p>
                Search for your favourite movies and discover
                something new to enjoy.
              </p>
            </div>
          )}

        </section>
      </main>
    </>
  );
}

export default Search;
