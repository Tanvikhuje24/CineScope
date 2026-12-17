
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Film,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { email, password } = formData;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      window.dispatchEvent(new Event("authChanged"));

      alert("Login successful!");
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cinema-login-page">
      <div className="login-hero">
        <div className="login-hero-content">
          <span className="login-eyebrow">
            <Sparkles size={15} />
            YOUR CINEMA JOURNEY
          </span>

          <h1>
            Every Great Story
            <br />
            <span>Starts Here.</span>
          </h1>

          <p>
            Sign in to explore movies, build your watchlist,
            and keep your favourite stories close.
          </p>
        </div>
      </div>

      <div className="login-main-content">
        <div className="login-premium-card">
          <div className="login-icon">
            <Film size={30} />
          </div>

          <h2>Welcome Back!</h2>

          <p className="login-description">
            Login to continue your CineScope journey.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
              <label htmlFor="login-email">Email Address</label>

              <div className="login-input-wrapper">
                <Mail size={18} />

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="login-input-group">
              <label htmlFor="login-password">Password</label>

              <div className="login-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-visibility-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="login-forgot-row">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                "Logging in..."
              ) : (
                <>
                  Login to CineScope
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="login-divider">
            <span>NEW TO CINESCOPE?</span>
          </div>

          <p className="login-register-text">
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>

          <div className="login-security-note">
            <ShieldCheck size={17} />
            <span>Your account is protected and secure.</span>
          </div>
        </div>

        <Link to="/" className="login-back-link">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
