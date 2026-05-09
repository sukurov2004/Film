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
    <div className="container py-4">
      <h2 className="mb-4">Movies</h2>

      <div className="mb-4 d-flex justify-content-center">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search movie..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="row g-4">
          {movies?.map((movie) => (
            <div key={movie.imdbID} className="col-6 col-md-4 col-lg-3">
              <MovieCard movie={movie} onOpenModal={setSelectedMovie} />
            </div>
          ))}
        </div>
      )}

      <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
};

export default Movies;