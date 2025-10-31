import React, {
  useState,
  useEffect,
  type FC,
  type FormEvent,
  type ChangeEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { type AppDispatch, type RootState } from "../../redux_stores/store";
import { registerUser, clearState } from "../../features/auth/authSlice";

const t = {
  // ... (translation object unchanged)
  titleRegister: "Create Your Account",
  fullName: "Full Name",
  username: "Username",
  email: "Email",
  password: "Password",
  confirmPassword: "Confirm Password",
  phone: "Phone Number",
  company: "Company (optional)",
  profession: "Profession",
  btnRegister: "Register",
  support: "To Contact Us +8801994015600",
  passwordMismatch: "Passwords do not match!",
  registrationSuccess:
    "Registration successful! Check your email to verify your account.",
  registrationFailed:
    "Registration failed. Please check the details and try again.",
};

const RegisterComponent: FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, registrationSuccess } = useSelector(
    (state: RootState) => state.auth
  );

  const [fullName, setFullName] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [profession, setProfession] = useState<string>("");

  useEffect(() => {
    if (error) {
      const errorMessage =
        typeof error === "string" ? error : t.registrationFailed;
      toast.error(errorMessage);
    }
  }, [error]);

  useEffect(() => {
    if (registrationSuccess) {
      toast.success(t.registrationSuccess);
      const timer = setTimeout(() => {
        navigate("/verify-email", { state: { email } });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [registrationSuccess, navigate, email]);

  useEffect(() => {
    return () => {
      dispatch(clearState());
    };
  }, [dispatch]);

  const handleRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error(t.passwordMismatch);
      return;
    }
    dispatch(
      registerUser({
        fullName,
        username,
        email,
        password,
        phone,
        company,
        profession,
      })
    );
  };

  const createChangeHandler =
    (setter: React.Dispatch<React.SetStateAction<string>>) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value);
    };

  // The .register-component styles are now on the form and its parent in Register.tsx
  return (
    <div className="w-full max-w-xl">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
      />

      {/* Form container with shadow, padding, and rounded corners */}
      <form
        className="bg-white p-8 md:p-10 rounded-2xl shadow-xl space-y-5"
        onSubmit={handleRegister}
      >
        <h2 className="text-center mb-6 text-gray-800 text-2xl font-bold">
          {t.titleRegister}
        </h2>

        {/* space-y-5 on the form handles the margin between these divs */}
        <div>
          <label
            htmlFor="fullName"
            className="block mb-2 font-semibold text-gray-600 text-sm"
          >
            {t.fullName}
          </label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={createChangeHandler(setFullName)}
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        <div>
          <label
            htmlFor="username"
            className="block mb-2 font-semibold text-gray-600 text-sm"
          >
            {t.username}
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={createChangeHandler(setUsername)}
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block mb-2 font-semibold text-gray-600 text-sm"
          >
            {t.email}
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={createChangeHandler(setEmail)}
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        {/* Responsive row for password fields */}
        <div className="flex flex-col sm:flex-row sm:gap-5">
          <div className="w-full sm:flex-1 mb-5 sm:mb-0">
            <label
              htmlFor="password"
              className="block mb-2 font-semibold text-gray-600 text-sm"
            >
              {t.password}
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={createChangeHandler(setPassword)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
          <div className="w-full sm:flex-1">
            <label
              htmlFor="confirmPassword"
              className="block mb-2 font-semibold text-gray-600 text-sm"
            >
              {t.confirmPassword}
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={createChangeHandler(setConfirmPassword)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block mb-2 font-semibold text-gray-600 text-sm"
          >
            {t.phone}
          </label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={createChangeHandler(setPhone)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        {/* Responsive row for optional fields */}
        <div className="flex flex-col sm:flex-row sm:gap-5">
          <div className="w-full sm:flex-1 mb-5 sm:mb-0">
            <label
              htmlFor="company"
              className="block mb-2 font-semibold text-gray-600 text-sm"
            >
              {t.company}
            </label>
            <input
              type="text"
              id="company"
              value={company}
              onChange={createChangeHandler(setCompany)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
          <div className="w-full sm:flex-1">
            <label
              htmlFor="profession"
              className="block mb-2 font-semibold text-gray-600 text-sm"
            >
              {t.profession}
            </label>
            <input
              type="text"
              id="profession"
              value={profession}
              onChange={createChangeHandler(setProfession)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
        </div>
        <button
          className="w-full py-3 px-4 bg-[var(--color-accent)] text-white font-semibold rounded-lg hover:bg-[var(--color-border-hover)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          type="submit"
          disabled={loading}
        >
          {loading ? "Registering..." : t.btnRegister}
        </button>
      </form>
    </div>
  );
};

export default RegisterComponent;
