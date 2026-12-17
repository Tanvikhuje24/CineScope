
const Watchlist = require("../models/Watchlist");

// Get user's watchlist
const getWatchlist = async (req, res) => {
  try {
    let watchlist = await Watchlist.findOne({
      user: req.user,
    });

    if (!watchlist) {
      watchlist = await Watchlist.create({
        user: req.user,
        movies: [],
      });
    }

    return res.status(200).json(watchlist.movies);
  } catch (error) {
    console.error("Get Watchlist Error:", error);

    return res.status(500).json({
      message: "Unable to fetch watchlist",
    });
  }
};

// Add movie to watchlist
const addToWatchlist = async (req, res) => {
  try {
    const movie = req.body;

    if (!movie || !movie.id) {
      return res.status(400).json({
        message: "Valid movie details are required",
      });
    }

    let watchlist = await Watchlist.findOne({
      user: req.user,
    });

    if (!watchlist) {
      watchlist = await Watchlist.create({
        user: req.user,
        movies: [],
      });
    }

    const alreadyExists = watchlist.movies.some(
      (item) => Number(item.id) === Number(movie.id)
    );

    if (alreadyExists) {
      return res.status(400).json({
        message: "Movie already exists in watchlist",
      });
    }

    watchlist.movies.push(movie);

    await watchlist.save();

    return res.status(201).json({
      message: "Movie added to watchlist",
      movies: watchlist.movies,
    });
  } catch (error) {
    console.error("Add Watchlist Error:", error);

    return res.status(500).json({
      message: "Unable to add movie",
    });
  }
};

// Remove movie from watchlist
const removeFromWatchlist = async (req, res) => {
  try {
    const movieId = Number(req.params.movieId);

    const watchlist = await Watchlist.findOne({
      user: req.user,
    });

    if (!watchlist) {
      return res.status(404).json({
        message: "Watchlist not found",
      });
    }

    watchlist.movies = watchlist.movies.filter(
      (movie) => Number(movie.id) !== movieId
    );

    await watchlist.save();

    return res.status(200).json({
      message: "Movie removed successfully",
      movies: watchlist.movies,
    });
  } catch (error) {
    console.error("Remove Watchlist Error:", error);

    return res.status(500).json({
      message: "Unable to remove movie",
    });
  }
};

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};
