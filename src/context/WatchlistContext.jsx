import { createContext, useState } from "react";

export const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

const addToWatchlist = (movie) => {
  setWatchlist((prev) =>
    prev.find((m) => m.imdbID === movie.imdbID) ? prev : [...prev, movie]
  );
};
  const removeFromWatchlist = (id) => {
  setWatchlist((prev) => prev.filter((m) => m.imdbID !== id));
};

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};