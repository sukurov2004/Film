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
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        color: "#f0e8d8",
        fontFamily: "'Crimson Pro', serif",
      }}
    >
      {/* HERO */}
      <section
        className="position-relative overflow-hidden"
        style={{
          borderBottom: "1px solid rgba(184,144,42,0.15)",
        }}
      >
        {/* background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${movie.Poster})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(20px)",
            opacity: 0.18,
            transform: "scale(1.1)",
          }}
        />

        {/* overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(10,10,15,0.7), rgba(10,10,15,1))",
          }}
        />

        <div className="container position-relative py-5">
          {/* BACK */}
          <button
            className="btn mb-5"
            onClick={() => navigate(-1)}
            style={{
              background: "transparent",
              border: "1px solid rgba(184,144,42,0.3)",
              color: "#f0e8d8",
              borderRadius: "0",
              padding: "10px 20px",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            ← GERİ QAYIT
          </button>

          <div className="row align-items-center g-5">
            {/* POSTER */}
            <div className="col-lg-4 text-center">
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/400x600"
                }
                alt={movie.Title}
                className="img-fluid shadow-lg"
                style={{
                  maxHeight: "650px",
                  objectFit: "cover",
                  border: "1px solid rgba(184,144,42,0.2)",
                }}
              />
            </div>

            {/* INFO */}
            <div className="col-lg-8">
              <p
                style={{
                  color: "#b8902a",
                  letterSpacing: "0.25em",
                  fontSize: "13px",
                  fontFamily: "'Bebas Neue', sans-serif",
                  marginBottom: "1rem",
                }}
              >
                — MOVIE DETAIL —
              </p>

              <h1
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(50px, 8vw, 90px)",
                  lineHeight: 0.95,
                  letterSpacing: "0.04em",
                  marginBottom: "1.5rem",
                }}
              >
                {movie.Title}
              </h1>

              {/* BADGES */}
              <div className="d-flex flex-wrap gap-3 mb-4">
                <div
                  className="px-3 py-2"
                  style={{
                    background: "#111118",
                    border: "1px solid rgba(184,144,42,0.2)",
                    color: "#b8902a",
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  🎬 {movie.Year}
                </div>

                <div
                  className="px-3 py-2"
                  style={{
                    background: "#111118",
                    border: "1px solid rgba(184,144,42,0.2)",
                    color: "#b8902a",
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  ⭐ IMDb {movie.imdbRating}
                </div>

                <div
                  className="px-3 py-2"
                  style={{
                    background: "#111118",
                    border: "1px solid rgba(184,144,42,0.2)",
                    color: "#b8902a",
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  {movie.Genre}
                </div>
              </div>

              {/* PLOT */}
              <p
                style={{
                  color: "#b8b0a0",
                  fontSize: "18px",
                  lineHeight: 1.9,
                  maxWidth: "800px",
                }}
              >
                {movie.Plot}
              </p>

              {/* INFO GRID */}
              <div className="row mt-5 g-4">
                <div className="col-md-6">
                  <div
                    className="h-100 p-4"
                    style={{
                      background: "#111118",
                      border: "1px solid rgba(184,144,42,0.12)",
                    }}
                  >
                    <h5
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        color: "#b8902a",
                        letterSpacing: "0.08em",
                        marginBottom: "1.5rem",
                      }}
                    >
                      CREW
                    </h5>

                    <p className="mb-3">
                      <strong style={{ color: "#f0e8d8" }}>
                        🎥 Director:
                      </strong>
                      <br />
                      <span style={{ color: "#a89f90" }}>
                        {movie.Director}
                      </span>
                    </p>

                    <p className="mb-0">
                      <strong style={{ color: "#f0e8d8" }}>
                        🎭 Actors:
                      </strong>
                      <br />
                      <span style={{ color: "#a89f90" }}>
                        {movie.Actors}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div
                    className="h-100 p-4"
                    style={{
                      background: "#111118",
                      border: "1px solid rgba(184,144,42,0.12)",
                    }}
                  >
                    <h5
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        color: "#b8902a",
                        letterSpacing: "0.08em",
                        marginBottom: "1.5rem",
                      }}
                    >
                      DETAILS
                    </h5>

                    <p className="mb-3">
                      <strong style={{ color: "#f0e8d8" }}>
                        ⏳ Runtime:
                      </strong>
                      <br />
                      <span style={{ color: "#a89f90" }}>
                        {movie.Runtime}
                      </span>
                    </p>

                    <p className="mb-0">
                      <strong style={{ color: "#f0e8d8" }}>
                        🌍 Language:
                      </strong>
                      <br />
                      <span style={{ color: "#a89f90" }}>
                        {movie.Language}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MovieDetail;