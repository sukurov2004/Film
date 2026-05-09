import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieById } from "@/services/omdbApi";
import Loader from "@/components/Loader";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchMovieById(id).then(setMovie);
  }, [id]);

  if (!movie) {
    return <Loader />;
  }

  return (
    <div className="container py-5">
      {/* Back Button */}
      <button
        className="btn btn-dark mb-4 d-flex align-items-center gap-2"
        onClick={() => navigate(-1)}
      >
        ← Geri Qayıt
      </button>

      <div className="card shadow-lg border-0 overflow-hidden rounded-4">
        <div className="row g-0">
          {/* Poster */}
          <div className="col-md-4">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/400x600"
              }
              alt={movie.Title}
              className="img-fluid h-100 w-100"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Info */}
          <div className="col-md-8">
            <div className="card-body p-4 p-lg-5">
              <h2 className="fw-bold mb-3">{movie.Title}</h2>

              <div className="d-flex gap-3 flex-wrap mb-3">
                <span className="badge bg-dark px-3 py-2">
                  🎬 {movie.Year}
                </span>

                <span className="badge bg-warning text-dark px-3 py-2">
                  ⭐ {movie.imdbRating}
                </span>

                <span className="badge bg-primary px-3 py-2">
                  {movie.Genre}
                </span>
              </div>

              <p className="text-secondary fs-5">{movie.Plot}</p>

              <hr />

              <div className="row mt-4">
                <div className="col-md-6">
                  <p>
                    <strong>🎥 Director:</strong> {movie.Director}
                  </p>

                  <p>
                    <strong>🎭 Actors:</strong> {movie.Actors}
                  </p>
                </div>

                <div className="col-md-6">
                  <p>
                    <strong>⏳ Runtime:</strong> {movie.Runtime}
                  </p>

                  <p>
                    <strong>🌍 Language:</strong> {movie.Language}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;