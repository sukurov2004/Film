import { useState, useEffect } from "react";
import { fetchMovies } from "@/services/omdbApi";

const DEFAULT_QUERIES = ["action", "love", "war", "life", "dark", "man", "star", "world"];

const useFetchMovies = (search) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovies = async () => {
      setLoading(true);

      if (search) {
        // Search modu
        const data = await fetchMovies(search);
        setMovies(data.Search || []);
      } else {
        // Default mod — paralel sorğular
        const results = await Promise.all(
          DEFAULT_QUERIES.map((q) =>
            fetchMovies(q).then((d) => d.Search || [])
          )
        );
        const merged = Object.values(
          results.flat().reduce((acc, m) => {
            acc[m.imdbID] = m;
            return acc;
          }, {})
        );
        setMovies(merged);
      }

      setLoading(false);
    };

    getMovies();
  }, [search]);

  return { movies, loading };
};

export default useFetchMovies;