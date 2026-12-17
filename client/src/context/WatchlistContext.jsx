

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

  // Fetch user's watchlist
  const fetchWatchlist = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setWatchlist([]);
      return;
    }

    try {
      const response = await api.get("/watchlist");
      setWatchlist(response.data);
    } catch (error) {
      console.error(
        "Unable to fetch watchlist:",
        error.response?.data?.message || error.message
      );
    }
  };

  useEffect(() => {
    fetchWatchlist();

    window.addEventListener("authChanged", fetchWatchlist);

    return () => {
      window.removeEventListener("authChanged", fetchWatchlist);
    };
  }, []);

  // Add movie
  const addToWatchlist = async (movie) => {
    try {
      const response = await api.post("/watchlist", movie);

      setWatchlist(response.data.movies);

      alert("Movie added to watchlist!");
    } catch (error) {
      console.error(
        "Unable to add movie:",
        error.response?.data?.message || error.message
      );

      alert(
        error.response?.data?.message ||
        "Unable to add movie. Please try again."
      );
    }
  };

  // Remove movie
  const removeFromWatchlist = async (movieId) => {
    try {
      const response = await api.delete(`/watchlist/${movieId}`);

      setWatchlist(response.data.movies);
    } catch (error) {
      console.error(
        "Unable to remove movie:",
        error.response?.data?.message || error.message
      );

      alert("Unable to remove movie.");
    }
  };

  // Check whether movie exists
  const isInWatchlist = (movieId) => {
    return watchlist.some(
      (movie) => Number(movie.id) === Number(movieId)
    );
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
