import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "nav-link text-white border border-white rounded px-2"
      : "nav-link text-white";

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg px-3">
      <Link className="navbar-brand text-danger fw-bold" to="/">
        Full Film Izle
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <div className="navbar-nav ms-auto d-flex gap-lg-3">
          <NavLink className={navLinkClass} to="/movies">
            All Movies
          </NavLink>

          <NavLink className={navLinkClass} to="/watchlist">
            WatchList
          </NavLink>

          <NavLink className={navLinkClass} to="/year/1950-2000">
            1950–2000
          </NavLink>

          <NavLink className={navLinkClass} to="/year/2000-2023">
            2000–2023
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;