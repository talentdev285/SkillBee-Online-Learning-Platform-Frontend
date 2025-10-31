import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../hooks/hooks"; // adjust path
import { loginUser } from "../features/auth/authSlice";

import Seo from "../components/common/Seo";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // State for password visibility
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ✅ Dispatch the thunk
      const resultAction = await dispatch(loginUser({ email, password }));

      // Check if the thunk was fulfilled
      if (loginUser.fulfilled.match(resultAction)) {
        // Redirect on success
        navigate("/dashboard");
      } else {
        // Handle rejected
        if (resultAction.payload) setError(resultAction.payload as string);
        else setError("Login failed");
      }
    } catch (err: unknown) {
      console.error(err);
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  };

  // const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   setError("");
  //   setLoading(true);

  //   try {
  //     await loginUser({ email, password });

  //     // ✅ Redirect to saved path if exists
  //     navigate("/dashboard");
  //   } catch (err: unknown) {
  //     if (err instanceof Error) setError(err.message);
  //     else setError("Login failed");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    // Main wrapper to center the form on the page
    <div className="flex items-center justify-center min-h-screen bg-[var(--color-bg)] p-4 font-[var(--font-family)">
      <Seo
        title="Login"
        description="Online Learning platform in Bangladesh with provide AI services."
      />
      <div className="w-full max-w-md">
        {/* Header with Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-[var(--color-text-secondary)]">
            Welcome back to{" "}
            <span className="font-semibold text-[var(--color-accent)]">
              SkillBee
            </span>
          </h1>
          <p className="text-[var(--color-text-secondary)]/80 mt-2">
            Sign in to continue your learning journey.
          </p>
        </div>

        {/* Login Card with new border */}
        <div className="bg-[var(--color-bg-card)] rounded-2xl shadow-[var(--shadow-lg)] p-8 border border-[var(--color-border)]">
          <h2 className="text-2xl font-bold mb-8 text-center text-[var(--color-text-primary)] ">
            Login
          </h2>

          {/* Login Form */}
          <form className="flex flex-col gap-5" onSubmit={handleLogin}>
            {error && (
              <div
                className="bg-[var(--color-alert)]/10 border-l-4 border-[var(--color-alert)] text-[var(--color-alert)] px-4 py-3 rounded-md text-sm"
                role="alert"
              >
                <p className="font-bold">Login Failed</p>
                <p>{error}</p>
              </div>
            )}

            {/* Email Input with Icon */}
            <div className="relative">
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                </span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 p-3 text-sm bg-transparent border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-[var(--color-accent)] transition-all duration-[var(--transition-speed)]"
                />
              </div>
            </div>

            {/* Password Input with Icon and Show/Hide Toggle */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-text-secondary">
                  Password
                </label>
                <Link
                  to="/forget-password"
                  className="text-sm text-accent-green hover:underline font-medium"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"} // Dynamically change type
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-10 p-3 text-sm bg-transparent border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-[var(--color-accent)] transition-all duration-[var(--transition-speed)]"
                />
                {/* Show/Hide Password Toggle Button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-[var(--color-accent)] transition-colors"
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--color-accent)] text-white font-semibold py-3 px-4 rounded-lg hover:bg-[var(--color-border-hover)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-accent)] transition-all duration-[var(--transition-speed)] disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>

        {/* Footer Link */}
        <div className="text-center mt-6 text-sm">
          <span className="text-[var(--color-text-secondary)]/90">
            Don't have an account?{" "}
          </span>
          <Link
            to="/register"
            className="font-semibold text-[var(--color-accent)] hover:underline"
          >
            Create one now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
