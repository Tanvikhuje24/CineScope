
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Bookmark,
  Star,
  Trophy,
  Film,
  LockKeyhole,
  Clapperboard,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { useWatchlist } from "../context/WatchlistContext";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function Profile() {
  const { watchlist } = useWatchlist();

  const user = getStoredUser();

  const averageRating =
    watchlist.length > 0
      ? (
          watchlist.reduce(
            (total, movie) =>
              total + Number(movie.vote_average || 0),
            0
          ) / watchlist.length
        ).toFixed(1)
      : "0.0";

  const highestRated =
    watchlist.length > 0
      ? Math.max(
          ...watchlist.map((movie) =>
            Number(movie.vote_average || 0)
          )
        ).toFixed(1)
      : "0.0";

  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <main className="cinema-profile-page">
      {/* PROFILE HERO */}
      <section className="profile-hero">
        <div className="profile-hero-content">
          <span className="profile-eyebrow">
            <Sparkles size={15} />
            CINESCOPE ACCOUNT
          </span>

          <h1>
            Your Profile.
            <br />
            <span>Your Cinema Journey.</span>
          </h1>

          <p>
            Your personal space to manage your account,
            explore your collection and celebrate your
            love for movies.
          </p>
        </div>

        <div className="profile-hero-art">
          <Clapperboard size={90} strokeWidth={1} />
          <span className="profile-hero-star">
            <Star size={23} fill="currentColor" />
          </span>
        </div>
      </section>

      <section className="profile-main-content">
        {/* USER CARD */}
        <div className="profile-card profile-premium-card">
          <div className="profile-user-section">
            <div className="profile-avatar profile-premium-avatar">
              {initial}
            </div>

            <span className="profile-member-badge">
              <ShieldCheck size={14} />
              CineScope Member
            </span>

            <h2>{user?.name || "Movie Lover"}</h2>

            <p className="profile-email">
              <Mail size={15} />
              {user?.email || "Email not available"}
            </p>
          </div>

          <div className="profile-divider" />

          {/* ACCOUNT INFORMATION */}
          <section className="profile-details">
            <div className="profile-section-heading">
              <div>
                <span className="profile-section-eyebrow">
                  PERSONAL DETAILS
                </span>
                <h3>Account Information</h3>
              </div>

              <UserRound size={23} />
            </div>

            <div className="profile-detail-row">
              <span>
                <UserRound size={16} />
                Full Name
              </span>
              <strong>{user?.name || "Not available"}</strong>
            </div>

            <div className="profile-detail-row">
              <span>
                <Mail size={16} />
                Email Address
              </span>
              <strong>{user?.email || "Not available"}</strong>
            </div>

            <div className="profile-detail-row">
              <span>
                <ShieldCheck size={16} />
                Account Type
              </span>
              <strong>Standard Member</strong>
            </div>
          </section>

          <div className="profile-divider" />

          {/* MOVIE STATISTICS */}
          <section className="profile-stats-section">
            <div className="profile-section-heading">
              <div>
                <span className="profile-section-eyebrow">
                  YOUR COLLECTION
                </span>
                <h3>Your Movie Statistics</h3>
              </div>

              <Film size={23} />
            </div>

            <div className="profile-stats">
              <div className="profile-stat-card">
                <span className="profile-stat-icon">
                  <Bookmark size={21} />
                </span>
                <h2>{watchlist.length}</h2>
                <p>Saved Movies</p>
              </div>

              <div className="profile-stat-card">
                <span className="profile-stat-icon">
                  <Star size={21} />
                </span>
                <h2>{averageRating}</h2>
                <p>Average Rating</p>
              </div>

              <div className="profile-stat-card">
                <span className="profile-stat-icon">
                  <Trophy size={21} />
                </span>
                <h2>{highestRated}</h2>
                <p>Highest Rating</p>
              </div>
            </div>
          </section>

          <div className="profile-divider" />

          {/* ACCOUNT ACTIONS */}
          <section className="profile-actions-section">
            <div>
              <span className="profile-section-eyebrow">
                ACCOUNT SETTINGS
              </span>
              <h3>Manage Your Account</h3>
              <p>Access your saved movies or update your password.</p>
            </div>

            <div className="profile-actions">
              <Link
                to="/watchlist"
                className="profile-watchlist-btn"
              >
                <Bookmark size={17} />
                View My Watchlist
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/change-password"
                className="profile-password-btn"
              >
                <LockKeyhole size={17} />
                Change Password
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="profile-footer-note">
          <Clapperboard size={19} />
          <p>
            Every movie tells a story. Keep building yours with CineScope.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Profile;
