
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import api from "../services/api";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!/(?=.*[A-Za-z])(?=.*\d)/.test(password)) {
      setError("Password must contain at least one letter and one number.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!token) {
      setError("Invalid or missing password reset link.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        `/auth/reset-password/${token}`,
        { password }
      );

      alert(response.data.message || "Password reset successfully!");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Password reset failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cinema-reset-page">
      <div className="reset-hero">
        <div className="reset-hero-content">
          <span className="reset-eyebrow">
            <Sparkles size={15} />
            ACCOUNT SECURITY
          </span>

          <h1>
            A Fresh Start.
            <br />
            <span>One New Password.</span>
          </h1>

          <p>
            Create a strong new password and get back to discovering
            your next favourite movie.
          </p>
        </div>
      </div>

      <div className="reset-main-content">
        <div className="reset-premium-card">
          <div className="reset-icon">
            <KeyRound size={28} />
          </div>

          <h2>Reset Your Password</h2>
          <p className="reset-description">
            Enter your new password below to secure your CineScope account.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="reset-input-group">
              <label htmlFor="new-password">New Password</label>

              <div className="reset-input-wrapper">
                <KeyRound size={18} />

                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="reset-visibility-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="reset-input-group">
              <label htmlFor="confirm-password">Confirm New Password</label>

              <div className="reset-input-wrapper">
                <KeyRound size={18} />

                <input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            <div className="reset-password-rules">
              <p>Password requirements:</p>
              <ul>
                <li>At least 8 characters</li>
                <li>At least one letter</li>
                <li>At least one number</li>
              </ul>
            </div>

            <label className="reset-show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              Show passwords
            </label>

            {error && (
              <div className="reset-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="reset-submit-btn"
              disabled={loading}
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>
          </form>

          <div className="reset-security-note">
            <ShieldCheck size={18} />
            <span>Your new password will be securely protected.</span>
          </div>

          <div className="reset-login-link">
            Remember your password? <Link to="/login">Login</Link>
          </div>
        </div>

        <Link to="/login" className="reset-back-link">
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default ResetPassword;
