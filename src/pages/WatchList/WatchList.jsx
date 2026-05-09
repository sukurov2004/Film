import {useState, useContext } from "react";
import { WatchlistContext } from "@/context/WatchlistContext";
import MovieCard from "@/components/MovieCard";
import Modal from "@/components/Modal";
const WatchList = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const { watchlist } = useContext(WatchlistContext);

  return (
    <div className="container py-4">
      <h2 className="mb-4">My Watchlist</h2>

      {watchlist.length === 0 ? (
        <p className="text-muted">Watchlist boşdur. Film əlavə et!</p>
      ) : (
        <div className="row g-4">
          {watchlist.map((movie) => (
            <div key={movie.imdbID} className="col-6 col-md-4 col-lg-3">
              <MovieCard movie={movie} onOpenModal={setSelectedMovie} />
            </div>
          ))}
        </div>
      )}

        <Modal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
};

export default WatchList;