import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Mock API for demonstration purposes
const AuthAPI = {
  resetConfirmPassword: (
    token: string | undefined,
    password: string
  ): Promise<{ message: string }> => {
    return new Promise((resolve, reject) => {
      console.log("Submitting with token:", token, "and password:", password);
      if (password.length < 8) {
        return reject({
          response: {
            data: { message: "Password must be at least 8 characters long." },
          },
        });
      }
      setTimeout(
        () => resolve({ message: "Password reset successfully!" }),
        1000
      );
    });
  },
};

export default function ConfirmPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await AuthAPI.resetConfirmPassword(token, password);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err: unknown) {
      if (err && typeof err === "object" && "response" in err) {
        const response = (err as { response?: { data?: { message?: string } } })
          .response;
        setError(
          response?.data?.message || "Password reset failed. Please try again."
        );
      } else {
        setError("Password reset failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // Main container using the custom background color
    <div className="flex items-center justify-center min-h-screen bg-brand-bg p-4 font-sans">
      {/* Card using the specified card background and shadow */}
      <div className="w-full max-w-md p-8 space-y-6 bg-brand-card rounded-xl shadow-lg">
        {success ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-brand-text-primary">
              Success!
            </h2>
            <p className="mt-2 text-brand-text-secondary">
              Your password has been reset. Redirecting to the login page...
            </p>
          </div>
        ) : (
          <>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-brand-text-primary">
                Reset Your Password
              </h2>
              <p className="mt-2 text-brand-text-secondary">
                Enter a new password for your account.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-left text-brand-text-secondary"
                >
                  New Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  // The @tailwindcss/forms plugin handles most of this, but we override for custom branding
                  className="mt-1 block w-full px-3 py-2 bg-white border border-brand-border rounded-md text-brand-text-primary placeholder-brand-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-border-hover transition-all duration-200 ease-in-out"
                />
              </div>

              {error && (
                <p className="text-sm text-brand-alert text-center">{error}</p>
              )}

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-border-hover)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out"
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
