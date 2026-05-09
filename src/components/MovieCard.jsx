import { useContext } from "react";
import { Link } from "react-router-dom";
import { WatchlistContext } from "@/context/WatchlistContext";
import Toast from "@/components/Toast";
import useToast from "@/hooks/useToast";
import { FaHeart, FaRegHeart } from "react-icons/fa";

const MovieCard = ({ movie, onOpenModal }) => {
  const { watchlist, addToWatchlist, removeFromWatchlist } =
    useContext(WatchlistContext);

  const { toast, showToast, hideToast } = useToast();

  const isSaved = watchlist.some(
    (m) => m.imdbID === movie.imdbID
  );

  const handleToggleWatchlist = () => {
    if (isSaved) {
      removeFromWatchlist(movie.imdbID);
      showToast(`"${movie.Title}" silindi`, "warning");
    } else {
      addToWatchlist(movie);
      showToast(`✓ "${movie.Title}" əlavə edildi!`, "success");
    }
  };

  return (
    <>
      <div className="card border-0 shadow h-100 overflow-hidden movie-card">
        {/* Poster */}
        <div className="position-relative">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450"
            }
            alt={movie.Title}
            className="card-img-top"
            style={{ height: "360px", objectFit: "cover" }}
          />

          {/* IMDb Badge */}
          <span className="badge bg-dark position-absolute top-0 start-0 m-2">
            ⭐ IMDb
          </span>

          {/* Heart */}
          <button
            onClick={handleToggleWatchlist}
            className="btn position-absolute top-0 end-0 m-2 border-0 bg-transparent"
          >
            {isSaved ? (
              <FaHeart className="text-danger fs-4" />
            ) : (
              <FaRegHeart className="text-white fs-4" />
            )}
          </button>
        </div>

        {/* Body */}
        <div className="card-body d-flex flex-column p-3">
          <h5 className="fw-bold fs-6 mb-1 text-truncate">
            {movie.Title}
          </h5>

          <p className="text-muted small mb-3">{movie.Year}</p>

          {/* Buttons */}
          <div className="mt-auto d-flex gap-2">
            <button
              className="btn btn-dark btn-sm flex-fill"
              onClick={() => onOpenModal?.(movie)}
            >
              Modal
            </button>

            <Link
              to={`/movies/${movie.imdbID}`}
              className="btn btn-primary btn-sm flex-fill"
            >
              Details
            </Link>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </>
  );
};

export default MovieCard;