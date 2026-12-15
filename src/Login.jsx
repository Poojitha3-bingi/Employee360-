
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "./api/axios";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      const data = response.data;

      // Save login details
      if (rememberMe) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
      } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));

        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }

      // Redirect based on user role
      if (data.user.role === "HR") {
        navigate("/hr-dashboard");
      } else if (data.user.role === "Manager") {
        navigate("/manager-dashboard");
      } else if (data.user.role === "Employee") {
        navigate("/employee-dashboard");
      } else {
        setError("Invalid user role");
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-left">

        <div className="login-brand">
          <h2>Employee360</h2>
          <p>Employee Lifecycle Management</p>
        </div>

        <div className="login-content">

          <h1>Welcome Back!</h1>

          <p>
            Sign in to manage your employee journey
            and stay connected with your organization.
          </p>

          <div className="login-info">

            <h3>Manage People. Streamline Processes.</h3>

            <p>
              A complete platform for employee onboarding,
              access governance and offboarding management.
            </p>

          </div>

        </div>

        <p className="login-footer">
          © 2026 Employee360. All rights reserved.
        </p>

      </div>

      <div className="login-right">

        <div className="login-form-wrapper">

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

          <h2>Sign In</h2>

          <p className="form-subtitle">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <div className="password-wrapper">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {error && (
              <p className="login-error">
                {error}
              </p>
            )}

            <div className="login-options">

              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>

              <span className="forgot-password">
                Forgot password?
              </span>

            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          <p className="signup-text">
            Don't have an account?
            <span> Contact your HR Manager</span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
