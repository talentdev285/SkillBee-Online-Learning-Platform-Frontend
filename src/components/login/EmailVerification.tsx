import {
  useState,
  useEffect,
  useRef,
  type FC,
  type FormEvent,
  type ChangeEvent,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { type AppDispatch, type RootState } from "../../redux_stores/store";

import {
  verifyEmailCode,
  resendVerification,
  clearState,
} from "../../features/auth/authSlice";

interface LocationState {
  email: string;
}

const EmailVerification: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, verificationSuccess, resendSuccess } = useSelector(
    (state: RootState) => state.auth
  );

  const [email, setEmail] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [isResendMode, setIsResendMode] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(60);
  const timerIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const locationState = location.state as LocationState | null;
    if (locationState?.email) {
      setEmail(locationState.email);
    }
  }, [location.state]);

  useEffect(() => {
    if (!isResendMode) {
      setTimer(60);
      timerIdRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            if (timerIdRef.current) clearInterval(timerIdRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerIdRef.current) clearInterval(timerIdRef.current);
    };
  }, [isResendMode]);

  useEffect(() => {
    if (
      error &&
      typeof error === "string" &&
      error.includes("Verification code expired")
    ) {
      setIsResendMode(true);
      setCode("");
    }
  }, [error]);

  useEffect(() => {
    if (verificationSuccess) {
      alert("Successfully Verified");
      navigate("/login");
    }
  }, [verificationSuccess, navigate]);

  useEffect(() => {
    if (resendSuccess) {
      setIsResendMode(false);
      setCode("");
      setTimer(60);
    }
  }, [resendSuccess]);

  useEffect(() => {
    return () => {
      dispatch(clearState());
    };
  }, [dispatch]);

  const handleCodeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !code) return;
    dispatch(verifyEmailCode({ email, code }));
  };

  const handleResendSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email");
      return;
    }
    dispatch(resendVerification({ email }));
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleCodeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCode(e.target.value);
  };

  return (
    <div className="bg-[#ffffff] p-8 sm:p-10 rounded-2xl shadow-lg max-w-md w-full mx-auto space-y-8 font-sans">
      <h2 className="text-3xl font-bold text-center text-[#084d23]">
        Email Verification
      </h2>

      {isResendMode ? (
        <form onSubmit={handleResendSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#2e3a25]"
            >
              Enter your email to resend code:
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              required
              className="mt-2 block w-full px-4 py-3 bg-[#f7fff7] border-2 border-[#6cd96c] rounded-lg text-[#084d23] focus:outline-none focus:border-[#4db44d] focus:ring-1 focus:ring-[#4db44d] transition-all duration-200 ease-in-out"
            />
          </div>
          <div className="flex flex-col gap-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 rounded-lg font-semibold text-white bg-[#33a833] hover:bg-[#2a8a2a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#33a833] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out"
            >
              {loading ? "Sending..." : "Resend Code"}
            </button>
            <button
              type="button"
              onClick={() => setIsResendMode(false)}
              className="w-full flex justify-center py-3 px-4 rounded-lg font-semibold text-[#33a833] bg-transparent border-2 border-[#6cd96c] hover:bg-[#f0f3f0] hover:border-[#4db44d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#33a833] transition-colors duration-200 ease-in-out"
            >
              Back to Verification
            </button>
          </div>
        </form>
      ) : (
        <>
          <form onSubmit={handleCodeSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="code"
                className="block text-sm font-medium text-center text-[#2e3a25]"
              >
                Enter the 6-digit code sent to your email
              </label>
              <input
                id="code"
                type="text"
                value={code}
                onChange={handleCodeChange}
                required
                maxLength={6}
                pattern="\d{6}"
                title="Enter the 6-digit code"
                className="mt-2 block w-full px-4 py-3 bg-[#f7fff7] border-2 border-[#6cd96c] rounded-lg text-[#084d23] text-center text-3xl font-semibold tracking-[0.3em] focus:outline-none focus:border-[#4db44d] focus:ring-1 focus:ring-[#4db44d] transition-all duration-200 ease-in-out"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code}
              className="w-full flex justify-center py-3 px-4 rounded-lg font-semibold text-white bg-[#33a833] hover:bg-[#2a8a2a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#33a833] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </form>
          <div className="flex items-center justify-between text-sm">
            <span
              className={
                timer > 0 ? "text-[#2e3a25]" : "text-[#d63636] font-semibold"
              }
            >
              {timer > 0 ? `Code expires in: ${timer}s` : "Code has expired!"}
            </span>
            <button
              onClick={() => setIsResendMode(true)}
              disabled={loading}
              className="font-medium text-[#33a833] hover:text-[#2a8a2a] disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out"
            >
              Resend Code
            </button>
          </div>
        </>
      )}

      {Boolean(error) && (
        <div className="p-4 rounded-lg bg-[#d63636]/10 border border-[#d63636]/30 text-sm font-medium text-center text-[#d63636]">
          {typeof error === "string"
            ? error
            : "An unexpected error occurred. Please try again."}
        </div>
      )}
    </div>
  );
};

export default EmailVerification;
