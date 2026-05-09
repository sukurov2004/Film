import { useParams } from "react-router-dom";
import useFetchMovies from "@/hooks/useFetchMovies";
import MovieCard from "@/components/MovieCard";
import Modal from "@/components/Modal";
import { useState } from "react";

const subRanges = {
  "1950-2000": [
    { label: "1950–1975", min: 1950, max: 1975 },
    { label: "1975–2000", min: 1975, max: 2000 },
  ],
  "2000-2023": [
    { label: "2000–2010", min: 2000, max: 2010 },
    { label: "2010–2023", min: 2010, max: 2023 },
  ],
};

const MoviesByYear = () => {
  const { range } = useParams();
  const { movies, loading } = useFetchMovies();

  const [activeSubRange, setActiveSubRange] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [startYear, endYear] = range.split("-").map(Number);

  const ranges = subRanges[range] || [];

  const filtered = movies.filter((movie) => {
    const year = Number(movie.Year);

    if (activeSubRange) {
      return year >= activeSubRange.min && year < activeSubRange.max;
    }

    return year >= startYear && year <= endYear;
  });

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-center gap-4 mb-4 bg-secondary py-3 rounded">
        {ranges.map((r) => (
          <button
            key={r.label}
            className={`btn btn-link text-white fw-bold fs-5 text-decoration-none ${
              activeSubRange?.label === r.label
                ? "border-bottom border-white"
                : ""
            }`}
            onClick={() =>
              setActiveSubRange(activeSubRange?.label === r.label ? null : r)
            }
          >
            {r.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-white text-center">Loading...</p>
      ) : (
        <div className="row g-4">
          {filtered.map((movie) => (
            <div className="col-md-4" key={movie.imdbID}>
              <MovieCard
                movie={movie}
                onOpenModal={setSelectedMovie}
              />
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

export default MoviesByYear;