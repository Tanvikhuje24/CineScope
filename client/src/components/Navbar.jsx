

import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Film,
  Search,
  Bookmark,
  Home,
  Compass,
  User,
  Menu,
  X,
  LogOut,
} from "lucide-react";

import { useWatchlist } from "../context/WatchlistContext";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function Navbar() {
  const { watchlist } = useWatchlist();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(getStoredUser);

  useEffect(() => {
    const updateUser = () => {
      setUser(getStoredUser());
    };

    window.addEventListener("authChanged", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    closeMenu();

    window.dispatchEvent(new Event("authChanged"));

    alert("Logged out successfully!");
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    isActive ? "navbar-link active" : "navbar-link";

  return (
    <nav className="navbar navbar-premium">
      {/* Logo */}
      <Link
        to="/"
        className="navbar-logo"
        onClick={closeMenu}
        aria-label="CineScope Home"
      >
        <span className="navbar-logo-icon">
          <Film size={25} strokeWidth={2.5} />
        </span>
        <span>
          Cine<span className="logo-highlight">Scope</span>
        </span>
      </Link>

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="navbar-menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      {/* Navigation Links */}
      <div className={`navbar-links ${menuOpen ? "navbar-open" : ""}`}>
        <NavLink
          to="/"
          end
          className={navLinkClass}
          onClick={closeMenu}
        >
          <Home size={17} />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/discover"
          className={navLinkClass}
          onClick={closeMenu}
        >
          <Compass size={17} />
          <span>Discover</span>
        </NavLink>

        <NavLink
          to="/search"
          className={navLinkClass}
          onClick={closeMenu}
        >
          <Search size={17} />
          <span>Search</span>
        </NavLink>

        <NavLink
          to="/watchlist"
          className={navLinkClass}
          onClick={closeMenu}
        >
          <Bookmark size={17} />
          <span>Watchlist</span>
          <span className="navbar-count">{watchlist.length}</span>
        </NavLink>

        {user ? (
          <>
            <NavLink
              to="/profile"
              className={navLinkClass}
              onClick={closeMenu}
            >
              <User size={17} />
              <span>Profile</span>
            </NavLink>

            <span className="navbar-greeting">
              Hi, {user.name?.split(" ")[0] || "User"}
            </span>

            <button
              type="button"
              className="navbar-logout"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={navLinkClass}
              onClick={closeMenu}
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="navbar-register"
              onClick={closeMenu}
            >
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
