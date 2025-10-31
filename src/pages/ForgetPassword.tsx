import { useState, type FormEvent } from "react";

// Mock API for demonstration purposes
const AuthAPI = {
  forgetPassword: (email: string): Promise<void> => {
    console.log(`Password reset requested for: ${email}`);
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (email.includes("fail")) {
          reject({
            response: { data: { message: "Invalid email format on server." } },
          });
        } else {
          resolve();
        }
      }, 1500);
    });
  },
};

// You can keep translations in a separate object or file
const t = {
  titlePassword: "Forgot Password",
  email: "Email",
  resetButton: "Send Reset Link",
};

// --- Component ---
const ForgetPassword = () => {
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await AuthAPI.forgetPassword(email);
      setSubmitted(true);
    } catch (err: unknown) {
      let message = "Request failed. Please try again.";

      if (err instanceof Error) {
        // If it's a regular Error
        message = err.message;
      } else if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof (err as { response?: { data?: { message?: string } } }).response
          ?.data?.message === "string"
      ) {
        // If it matches our Axios-like structure
        message =
          (
            err as {
              response?: { data?: { message?: string } };
            }
          ).response?.data?.message ?? message;
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // --- Confirmation Screen ---
  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7fff7] p-4 font-['Helvetica_Neue',_sans-serif]">
        <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-lg">
          <h2 className="mb-4 text-2xl font-bold text-[#084d23]">
            📧 Check Your Email
          </h2>
          <p className="mb-4 text-[#2e3a25]">
            If an account with{" "}
            <strong className="font-semibold text-[#084d23]">{email}</strong>{" "}
            exists, a password reset link has been sent.
          </p>
          <p className="text-sm text-[#2e3a25]/80">
            Didn't receive the email? Check your spam folder or try again.
          </p>
        </div>
      </div>
    );
  }

  // --- Password Reset Form ---
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7fff7] p-4 font-['Helvetica_Neue',_sans-serif]">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h3 className="mb-6 text-center text-2xl font-bold text-[#084d23]">
          {t.titlePassword}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label
              htmlFor="email"
              className="mb-2 block font-semibold text-[#2e3a25]"
            >
              {t.email}
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-[#6cd96c] p-3 text-base text-[#084d23] placeholder:text-[#2e3a25]/60 focus:border-[#4db44d] focus:outline-none focus:ring-1 focus:ring-[#33a833]"
            />
          </div>
          {error && (
            <p className="mb-4 text-center text-sm text-[#d63636]">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !email}
            className="w-full rounded-lg bg-[#33a833] py-3 font-semibold text-white transition-colors duration-200 ease-in-out hover:bg-[#4db44d] disabled:cursor-not-allowed disabled:bg-[#33a833]/60"
          >
            {loading ? "Sending..." : t.resetButton}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
