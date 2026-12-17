
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ShieldCheck,
  ArrowLeft,
  KeyRound,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import api from "../services/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage(
        response.data.message ||
          "If your email is registered, you will receive a password reset link."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send reset email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="cinema-forgot-page">
      {/* HERO */}
      <section className="forgot-hero">
        <div className="forgot-hero-content">
          <span className="forgot-eyebrow">
            <Sparkles size={15} />
            ACCOUNT RECOVERY
          </span>

          <h1>
            Lost Access?
            <br />
            <span>We've Got You.</span>
          </h1>

          <p>
            Don't worry. Recover your CineScope account
            and get back to discovering your favourite movies.
          </p>
        </div>

        <div className="forgot-hero-art">
          <KeyRound size={78} strokeWidth={1.1} />
        </div>
      </section>

      {/* RESET FORM */}
      <section className="forgot-main-content">
        <div className="auth-card forgot-premium-card">
          <div className="forgot-card-icon">
            <Mail size={27} />
          </div>

          <span className="forgot-card-label">
            PASSWORD RECOVERY
          </span>

          <h2>Forgot Password?</h2>

          <p className="forgot-description">
            Enter your registered email address.
            We'll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="forgot-input-group">
              <label htmlFor="forgotEmail">
                Email Address
              </label>

              <div className="forgot-input-wrapper">
                <Mail size={18} />

                <input
                  id="forgotEmail"
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setMessage("");
                  }}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {message && (
              <div className="forgot-message forgot-success" role="status">
                <CheckCircle2 size={18} />
                <span>{message}</span>
              </div>
            )}

            {error && (
              <div className="forgot-message forgot-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="forgot-submit-btn"
              disabled={loading}
            >
              {loading ? (
                "Sending Reset Link..."
              ) : (
                <>
                  <Mail size={18} />
                  Send Reset Link
                </>
              )}
            </button>
          </form>

          <Link to="/login" className="forgot-login-link">
            <ArrowLeft size={16} />
            Remember your password? Login
          </Link>
        </div>

        <div className="forgot-security-note">
          <ShieldCheck size={19} />
          <p>
            Your account security matters. Never share your
            password reset link with anyone.
          </p>
        </div>

        <Link to="/" className="forgot-home-link">
          <ArrowLeft size={15} />
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default ForgotPassword;
