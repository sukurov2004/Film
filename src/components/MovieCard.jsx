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
      <div
        className="movie-card h-100 overflow-hidden"
        style={{
          background: "#111118",
          border: "1px solid rgba(184,144,42,0.15)",
          transition: "0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.background = "#17171f";
          e.currentTarget.style.border =
            "1px solid rgba(184,144,42,0.35)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0px)";
          e.currentTarget.style.background = "#111118";
          e.currentTarget.style.border =
            "1px solid rgba(184,144,42,0.15)";
        }}
      >
        {/* POSTER */}
        <div className="position-relative overflow-hidden">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450"
            }
            alt={movie.Title}
            className="w-100"
            style={{
              height: "380px",
              objectFit: "cover",
            }}
          />

          {/* overlay */}
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.15))",
            }}
          />

          {/* IMDb */}
          <div
            className="position-absolute top-0 start-0 m-3 px-2 py-1"
            style={{
              background: "#0a0a0f",
              color: "#b8902a",
              fontSize: "12px",
              letterSpacing: "0.08em",
              fontFamily: "'Bebas Neue', sans-serif",
              border: "1px solid rgba(184,144,42,0.25)",
            }}
          >
            ⭐ IMDb
          </div>

          {/* Heart */}
          <button
            onClick={handleToggleWatchlist}
            className="btn position-absolute top-0 end-0 m-2 border-0 shadow-none"
            style={{ background: "transparent" }}
          >
            {isSaved ? (
              <FaHeart
                className="fs-4"
                style={{ color: "#b8902a" }}
              />
            ) : (
              <FaRegHeart
                className="fs-4 text-light"
              />
            )}
          </button>

          {/* info */}
          <div className="position-absolute bottom-0 start-0 w-100 p-3">
            <p
              className="mb-1"
              style={{
                color: "#8f8678",
                fontSize: "13px",
                letterSpacing: "0.08em",
                fontFamily: "'Bebas Neue', sans-serif",
              }}
            >
              {movie.Year}
            </p>

            <h5
              className="mb-0 text-truncate"
              style={{
                color: "#f0e8d8",
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: "0.04em",
                fontSize: "26px",
              }}
            >
              {movie.Title}
            </h5>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="p-3 d-flex gap-2">
          <button
            className="btn flex-fill"
            onClick={() => onOpenModal?.(movie)}
            style={{
              background: "transparent",
              border: "1px solid rgba(184,144,42,0.3)",
              color: "#f0e8d8",
              borderRadius: "0",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            MODAL
          </button>

          <Link
            to={`/movies/${movie.imdbID}`}
            className="btn flex-fill"
            style={{
              background: "#b8902a",
              color: "#0a0a0f",
              borderRadius: "0",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            DETAILS
          </Link>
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