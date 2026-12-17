
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Sparkles,
} from "lucide-react";

import api from "../services/api";

function ChangePassword() {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
    setMessage("");
  };

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const getPasswordStrength = () => {
    const password = formData.newPassword;

    if (!password) return "";

    let score = 0;

    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 3) return "Medium";
    return "Strong";
  };

  const passwordStrength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!formData.currentPassword) {
      setError("Please enter your current password.");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    if (formData.newPassword === formData.currentPassword) {
      setError(
        "New password must be different from your current password."
      );
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.put("/password/change-password", {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      setMessage(
        response.data.message || "Password changed successfully!"
      );

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to change password. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="cinema-password-page">
      {/* HERO */}
      <section className="password-hero">
        <div className="password-hero-content">
          <span className="password-eyebrow">
            <Sparkles size={15} />
            ACCOUNT SECURITY
          </span>

          <h1>
            Protect Your
            <br />
            <span>Cinema Journey.</span>
          </h1>

          <p>
            Keep your CineScope account secure.
            Update your password and stay in control
            of your personal movie collection.
          </p>
        </div>

        <div className="password-hero-art">
          <ShieldCheck size={85} strokeWidth={1.1} />
        </div>
      </section>

      {/* PASSWORD FORM */}
      <section className="password-main-content">
        <div className="change-password-card password-premium-card">
          <div className="password-card-heading">
            <div className="password-card-icon">
              <KeyRound size={25} />
            </div>

            <span className="password-card-label">
              SECURITY SETTINGS
            </span>

            <h2>Change Password</h2>

            <p>
              Enter your current password and choose a new,
              secure password for your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* CURRENT PASSWORD */}
            <div className="password-input-group">
              <label htmlFor="currentPassword">
                Current Password
              </label>

              <div className="password-input-wrapper">
                <LockKeyhole size={17} className="password-field-icon" />

                <input
                  id="currentPassword"
                  type={showPasswords.current ? "text" : "password"}
                  name="currentPassword"
                  placeholder="Enter current password"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePassword("current")}
                  aria-label={
                    showPasswords.current
                      ? "Hide current password"
                      : "Show current password"
                  }
                >
                  {showPasswords.current ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* NEW PASSWORD */}
            <div className="password-input-group">
              <label htmlFor="newPassword">
                New Password
              </label>

              <div className="password-input-wrapper">
                <LockKeyhole size={17} className="password-field-icon" />

                <input
                  id="newPassword"
                  type={showPasswords.new ? "text" : "password"}
                  name="newPassword"
                  placeholder="Enter new password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePassword("new")}
                  aria-label={
                    showPasswords.new
                      ? "Hide new password"
                      : "Show new password"
                  }
                >
                  {showPasswords.new ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {formData.newPassword && (
                <div className="password-strength">
                  <div className="strength-track">
                    <div
                      className={`strength-fill strength-${passwordStrength.toLowerCase()}`}
                    />
                  </div>

                  <span>
                    Password Strength:
                    {" "}
                    <strong>{passwordStrength}</strong>
                  </span>
                </div>
              )}

              <small className="password-hint">
                Minimum 6 characters required.
              </small>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="password-input-group">
              <label htmlFor="confirmPassword">
                Confirm New Password
              </label>

              <div className="password-input-wrapper">
                <LockKeyhole size={17} className="password-field-icon" />

                <input
                  id="confirmPassword"
                  type={showPasswords.confirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm new password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePassword("confirm")}
                  aria-label={
                    showPasswords.confirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showPasswords.confirm ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {formData.confirmPassword && (
                <small
                  className={
                    formData.newPassword === formData.confirmPassword
                      ? "password-match-success"
                      : "password-match-error"
                  }
                >
                  {formData.newPassword === formData.confirmPassword
                    ? "Passwords match"
                    : "Passwords do not match"}
                </small>
              )}
            </div>

            {/* ERROR */}
            {error && (
              <div className="password-message password-error-message" role="alert">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {message && (
              <div className="password-message password-success-message" role="status">
                <CheckCircle2 size={18} />
                {message}
              </div>
            )}

            <button
              type="submit"
              className="update-password-btn"
              disabled={loading}
            >
              {loading ? (
                "Updating Password..."
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Update Password
                </>
              )}
            </button>
          </form>

          <Link to="/profile" className="password-back-link">
            <ArrowLeft size={16} />
            Back to Profile
          </Link>
        </div>

        {/* SECURITY NOTE */}
        <div className="password-security-note">
          <ShieldCheck size={19} />
          <p>
            Your account security matters. Never share your password
            with anyone.
          </p>
        </div>
      </section>
    </main>
  );
}

export default ChangePassword;
