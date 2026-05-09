import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home/Home";
import Movies from "@/pages/Movies/Movies";
import MovieDetail from "@/pages/Movies/MovieDetail";
import MoviesByYear from "@/pages/Movies/MoviesByYear";
import WatchList from "@/pages/WatchList/WatchList";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/movies/:id" element={<MovieDetail />} />
      <Route path="/watchlist" element={<WatchList />} />
      <Route path="/year/:range" element={<MoviesByYear />} />
    </Routes>
  );
};

export default AppRouter;