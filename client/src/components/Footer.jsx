
import { Link } from "react-router-dom";
import { Film, Clapperboard, Heart, ArrowUpRight } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer footer-premium">
      <div className="footer-content">
        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <Film size={25} />
            </span>
            <span>
              Cine<span className="footer-logo-highlight">Scope</span>
            </span>
          </Link>

          <p className="footer-description">
            Discover movies, explore stories and create your
            personal movie watchlist. Your next favourite film
            is just one click away.
          </p>

          <div className="footer-tagline">
            <Clapperboard size={16} />
            <span>Your Cinema Journey Starts Here.</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/">
            Home <ArrowUpRight size={14} />
          </Link>

          <Link to="/discover">
            Discover <ArrowUpRight size={14} />
          </Link>

          <Link to="/search">
            Search Movies <ArrowUpRight size={14} />
          </Link>

          <Link to="/watchlist">
            My Watchlist <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* About Section */}
        <div className="footer-about">
          <h3>About CineScope</h3>

          <p>
            CineScope makes it easier to discover movies,
            explore cinematic stories and keep track of
            the films you love.
          </p>

          <p className="footer-made-with">
            Made with <Heart size={14} fill="currentColor" /> for movie lovers.
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>
          © {currentYear} CineScope. All rights reserved.
        </p>

        <p className="footer-tmdb">
          Movie data provided by TMDB.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
