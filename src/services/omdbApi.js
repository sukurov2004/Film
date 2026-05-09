const API_KEY = "fc1fef96";
const BASE_URL = "https://www.omdbapi.com/";

export const fetchMovies = async (search = "all", page = 1) => {
  const res = await fetch(`${BASE_URL}?s=${search}&page=${page}&apikey=${API_KEY}`);
  return res.json();
};

export const fetchMovieById = async (id) => {
  const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
  return res.json();
};