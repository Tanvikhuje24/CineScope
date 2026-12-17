

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieGrid from "../components/MovieGrid";
import api from "../services/api";

const sections = [
  {
    key: "trending",
    title: "Trending Movies",
    path: "/movies/trending",
    discoverCategory: "popular",
    subtitle: "What everyone is watching",
  },
  {
    key: "popular",
    title: "Popular Movies",
    path: "/movies/popular",
    discoverCategory: "popular",
    subtitle: "Popular picks worth your time",
  },
  {
    key: "topRated",
    title: "Top Rated Movies",
    path: "/movies/top-rated",
    discoverCategory: "top-rated",
    subtitle: "Movies loved by audiences",
  },
  {
    key: "upcoming",
    title: "Upcoming Movies",
    path: "/movies/upcoming",
    discoverCategory: "upcoming",
    subtitle: "The next big releases",
  },
];

function Home() {
  const [movies, setMovies] = useState({
    trending: [],
    popular: [],
    topRated: [],
    upcoming: [],
  });

  const [loading, setLoading] = useState({
    trending: true,
    popular: true,
    topRated: true,
    upcoming: true,
  });

  const [errors, setErrors] = useState({});

  const fetchMovies = useCallback(async () => {
    setLoading({
      trending: true,
      popular: true,
      topRated: true,
      upcoming: true,
    });

    setErrors({});

    const results = await Promise.allSettled(
      sections.map((section) => api.get(section.path))
    );

    results.forEach((result, index) => {
      const key = sections[index].key;

      if (result.status === "fulfilled") {
        setMovies((prev) => ({
          ...prev,
          [key]: result.value.data.results || [],
        }));
      } else {
        console.error(
          `${sections[index].title} Error:`,
          result.reason
        );

        setErrors((prev) => ({
          ...prev,
          [key]: "Unable to load movies. Please try again.",
        }));
      }

      setLoading((prev) => ({
        ...prev,
        [key]: false,
      }));
    });
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const featuredMovie = movies.trending[0];

  const backdrop = featuredMovie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`
    : "";

  return (
    <>
      <Navbar />

      <main className="home-page">
        {/* Hero Section */}
        <section
          className="hero hero-home"
          style={
            backdrop
              ? {
                  backgroundImage: `
                    linear-gradient(
                      90deg,
                      rgba(8, 9, 15, 0.97) 0%,
                      rgba(8, 9, 15, 0.78) 45%,
                      rgba(8, 9, 15, 0.25) 100%
                    ),
                    linear-gradient(
                      0deg,
                      #090a10 0%,
                      transparent 45%
                    ),
                    url(${backdrop})
                  `,
                }
              : {}
          }
        >
          <div className="hero-content">
            <span className="hero-tag">
              YOUR CINEMA JOURNEY STARTS HERE
            </span>

            <h1>
              Discover Movies.
              <br />
              <span>Create Your Story.</span>
            </h1>

            <p className="hero-description">
              Explore trending blockbusters, discover hidden
              gems and build your personal movie collection.
              Your next favourite movie is waiting.
            </p>

            <div className="hero-actions">
              <Link to="/discover" className="explore-btn">
                Explore Movies <span>→</span>
              </Link>

              <Link to="/watchlist" className="watchlist-btn">
                ♡ My Watchlist
              </Link>
            </div>

            {featuredMovie && (
              <div className="featured-label">
                <span className="featured-dot"></span>
                NOW TRENDING
                <strong>{featuredMovie.title}</strong>
              </div>
            )}
          </div>

          <div className="hero-bottom-label">
            <span>CINESCOPE ORIGINAL EXPERIENCE</span>
            <span>DISCOVER · WATCH · COLLECT</span>
          </div>
        </section>

        {/* Movie Categories */}
        <div className="home-movie-sections">
          {sections.map((section, index) => (
            <section
              className="home-section-block"
              key={section.key}
            >
              <div className="home-section-heading">
                <div className="section-heading-info">
                  <span className="section-eyebrow">
                    COLLECTION 0{index + 1}
                  </span>
                  <p>{section.subtitle}</p>
                </div>

                <Link
                  to={`/discover?category=${section.discoverCategory}`}
                  className="view-all-link"
                >
                  View All <span>→</span>
                </Link>
              </div>

              {errors[section.key] ? (
                <div className="movie-section home-error-section">
                  <h2>{section.title}</h2>
                  <p>{errors[section.key]}</p>

                  <button onClick={fetchMovies}>
                    Try Again
                  </button>
                </div>
              ) : (
                <MovieGrid
                  title={section.title}
                  movies={movies[section.key]}
                  loading={loading[section.key]}
                />
              )}
            </section>
          ))}
        </div>
      </main>
    </>
  );
}

export default Home;
