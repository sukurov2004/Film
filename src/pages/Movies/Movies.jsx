import { useState } from "react";
import useFetchMovies from "@/hooks/useFetchMovies";
import MovieCard from "@/components/MovieCard";
import Modal from "@/components/Modal";
import Loader from "@/components/Loader";

const Movies = () => {
  const [inputValue, setInputValue] = useState("");
  const [search, setSearch] = useState("");
  const { movies, loading } = useFetchMovies(search);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") setSearch(inputValue.trim());
  };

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
        className="text-center d-flex flex-column justify-content-center align-items-center position-relative overflow-hidden"
        style={{
          minHeight: "45vh",
          padding: "5rem 1rem",
          borderBottom: "1px solid rgba(184,144,42,0.15)",
        }}
      >
        {/* film strip */}
        <div
          className="position-absolute top-0 start-0 w-100"
          style={{
            height: "16px",
            background:
              "repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 20px, #b8902a 20px, #b8902a 36px, #1a1a1a 36px, #1a1a1a 56px)",
            opacity: 0.5,
          }}
        />

        <p
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: "0.3em",
            color: "#b8902a",
            fontSize: "13px",
            marginBottom: "1rem",
          }}
        >
          — Film Kütüphanesi —
        </p>

        <h1
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(55px, 10vw, 100px)",
            letterSpacing: "0.05em",
            lineHeight: 0.95,
          }}
        >
          MOVIES
        </h1>

        <p
          className="mt-3"
          style={{
            maxWidth: "550px",
            color: "#a89f90",
            fontSize: "18px",
            lineHeight: 1.8,
            fontStyle: "italic",
          }}
        >
          Favori filmlerini keşfet, detaylarına göz at ve watchlist’ine ekle.
        </p>
      </section>

      {/* SEARCH */}
      <div className="container py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6">
            <div
              className="d-flex p-2"
              style={{
                background: "#111118",
                border: "1px solid rgba(184,144,42,0.2)",
              }}
            >
              <input
                type="text"
                className="form-control border-0 shadow-none"
                placeholder="Search movie..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{
                  background: "transparent",
                  color: "#f0e8d8",
                  fontSize: "17px",
                }}
              />

              <button
                className="btn px-4"
                onClick={() => setSearch(inputValue.trim())}
                style={{
                  background: "#b8902a",
                  color: "#0a0a0f",
                  borderRadius: "0",
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                SEARCH
              </button>
            </div>
          </div>
        </div>

        {/* MOVIES */}
        {loading ? (
          <Loader />
        ) : movies?.length > 0 ? (
          <div className="row g-4">
            {movies.map((movie) => (
              <div key={movie.imdbID} className="col-6 col-md-4 col-lg-3">
                <MovieCard
                  movie={movie}
                  onOpenModal={setSelectedMovie}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <h3
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: "0.1em",
                color: "#b8902a",
              }}
            >
              Film Bulunamadı
            </h3>

            <p style={{ color: "#8f8678" }}>
              Aramak için yukarıdan bir film adı yaz.
            </p>
          </div>
        )}
      </div>

      <Modal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
};

export default Movies;