
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  TrendingUp,
  Flame,
  Star,
  CalendarDays,
  Clapperboard,
  RefreshCw,
  Film,
} from "lucide-react";

import Navbar from "../components/Navbar";
import MovieGrid from "../components/MovieGrid";
import api from "../services/api";

const categories = [
  {
    label: "Trending",
    value: "trending",
    icon: Flame,
    description: "Movies everyone is talking about.",
  },
  {
    label: "Popular",
    value: "popular",
    icon: TrendingUp,
    description: "Explore today's most popular movies.",
  },
  {
    label: "Top Rated",
    value: "top-rated",
    icon: Star,
    description: "Discover highly rated masterpieces.",
  },
  {
    label: "Upcoming",
    value: "upcoming",
    icon: CalendarDays,
    description: "Get a glimpse of what's coming next.",
  },
  {
    label: "Now Playing",
    value: "now-playing",
    icon: Clapperboard,
    description: "Explore movies currently in theatres.",
  },
];

function Discover() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = searchParams.get("category");

  const [category, setCategory] = useState(
    categories.some((item) => item.value === requestedCategory)
      ? requestedCategory
      : "popular"
  );

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/movies/${category}`);
      setMovies(response.data.results || []);
    } catch (err) {
      console.error("Discover Movies Error:", err);
      setError("Unable to load movies. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [category]);

  // Keep the category in sync with the browser URL.
  useEffect(() => {
    const urlCategory = searchParams.get("category");

    if (categories.some((item) => item.value === urlCategory)) {
      setCategory(urlCategory);
    }
  }, [searchParams]);

  const handleCategoryChange = (value) => {
    setCategory(value);
    setSearchParams({ category: value });
  };

  const selectedCategory =
    categories.find((item) => item.value === category) ||
    categories[1];

  const SelectedIcon = selectedCategory.icon;

  return (
    <>
      <Navbar />

      <main className="cinema-discover-page">
        {/* Discover Hero */}
        <section className="cinema-discover-hero">
          <div className="discover-hero-content">
            <span className="discover-eyebrow">
              <Film size={16} />
              YOUR NEXT MOVIE STARTS HERE
            </span>

            <h1>
              Find Your Next
              <span> Favourite Movie.</span>
            </h1>

            <p>
              From trending blockbusters to timeless classics,
              explore movies worth watching.
            </p>

            <div className="discover-hero-stats">
              <div>
                <TrendingUp size={18} />
                <span>Trending titles</span>
              </div>

              <div>
                <Star size={18} />
                <span>Top rated movies</span>
              </div>

              <div>
                <CalendarDays size={18} />
                <span>Upcoming releases</span>
              </div>
            </div>
          </div>
        </section>

        {/* Category Navigation */}
        <section className="cinema-discover-categories">
          <div className="discover-section-title">
            <span>EXPLORE COLLECTIONS</span>
            <h2>Browse by Category</h2>
          </div>

          <div className="discover-category-list">
            {categories.map((item) => {
              const Icon = item.icon;
              const active = category === item.value;

              return (
                <button
                  key={item.value}
                  className={`discover-category-btn ${
                    active ? "active" : ""
                  }`}
                  onClick={() => handleCategoryChange(item.value)}
                  aria-pressed={active}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Category */}
        <section className="cinema-discover-results">
          <div className="discover-results-heading">
            <div className="discover-results-title">
              <div className="discover-selected-icon">
                <SelectedIcon size={22} />
              </div>

              <div>
                <span>CURATED FOR YOU</span>
                <h2>{selectedCategory.label} Movies</h2>
                <p>{selectedCategory.description}</p>
              </div>
            </div>

            {!loading && !error && (
              <div className="discover-movie-count">
                {movies.length} Movies
              </div>
            )}
          </div>

          {error ? (
            <div className="discover-error">
              <Film size={35} />
              <h3>Something went wrong</h3>
              <p>{error}</p>

              <button
                onClick={fetchMovies}
                className="discover-retry-btn"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          ) : (
            <MovieGrid
              title=""
              movies={movies}
              loading={loading}
            />
          )}
        </section>
      </main>
    </>
  );
}

export default Discover;
