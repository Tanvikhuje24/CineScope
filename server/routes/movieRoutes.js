
const express = require("express");
const router = express.Router();
const tmdb = require("../services/tmdbService");

// Get Trending Movies
router.get("/trending", async (req, res) => {
  try {
    const response = await tmdb.get("/trending/movie/week");
    res.json(response.data);
  } catch (error) {
    console.error(
      "Trending Movies Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Failed to fetch trending movies" });
  }
});

// Get Popular Movies
router.get("/popular", async (req, res) => {
  try {
    const response = await tmdb.get("/movie/popular");
    res.json(response.data);
  } catch (error) {
    console.error(
      "Popular Movies Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Failed to fetch popular movies" });
  }
});

// Get Top Rated Movies
router.get("/top-rated", async (req, res) => {
  try {
    const response = await tmdb.get("/movie/top_rated");
    res.json(response.data);
  } catch (error) {
    console.error(
      "Top Rated Movies Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Failed to fetch top-rated movies" });
  }
});

// Get Upcoming Movies
router.get("/upcoming", async (req, res) => {
  try {
    const response = await tmdb.get("/movie/upcoming");
    res.json(response.data);
  } catch (error) {
    console.error(
      "Upcoming Movies Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Failed to fetch upcoming movies" });
  }
});

// Get Now Playing Movies
router.get("/now-playing", async (req, res) => {
  try {
    const response = await tmdb.get("/movie/now_playing");
    res.json(response.data);
  } catch (error) {
    console.error(
      "Now Playing Movies Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Failed to fetch now-playing movies" });
  }
});

// Search Movies
router.get("/search", async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || !query.trim()) {
      return res.status(400).json({
        message: "Please provide a movie search query",
      });
    }

    const response = await tmdb.get("/search/movie", {
      params: { query },
    });

    res.json(response.data);
  } catch (error) {
    console.error(
      "Search Movies Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Failed to search movies" });
  }
});

// Get Movie Details and Videos
// Keep this route LAST because it uses a dynamic movie ID.
router.get("/:id", async (req, res) => {
  console.log("Requested Movie ID:", req.params.id);

  try {
    const response = await tmdb.get(`/movie/${req.params.id}`, {
      params: {
        append_to_response: "videos",
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error(
      "Movie Details Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      message: "Failed to fetch movie details",
      movieId: req.params.id,
    });
  }
});

module.exports = router;
