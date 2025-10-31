//authAPI.ts

import axios, { type AxiosResponse } from "axios";

// --- 1. Type Definitions for API Payloads and Responses ---
// These interfaces define the "shape" of the data you send and receive.

// The data your `registerUser` function expects.
// This should match the `RegisterUserArgs` in your authSlice.
interface RegisterUserPayload {
  fullName: string;
  username: string;
  email: string;
  password: string;
  phone?: string;
  company?: string;
  profession?: string;
}

// The structure of the user object from the backend.
interface User {
  id: string;
  fullName: string;
  email: string;
  // ... any other user properties
}

// The data you expect back from a successful login.
interface LoginResponse {
  token: string;
  user: User;
}

// --- 2. Define the shape of the AuthAPI service itself (optional but good practice) ---
// This interface ensures your AuthAPI object has all the correct methods with the right types.
interface AuthApiService {
  registerUser: (userData: RegisterUserPayload) => Promise<AxiosResponse<void>>;
  loginUser: (
    email: string,
    password: string
  ) => Promise<AxiosResponse<LoginResponse>>;
  verifyEmailCode: (
    email: string,
    code: string
  ) => Promise<AxiosResponse<void>>;
  resendVerificationCode: (email: string) => Promise<AxiosResponse<void>>;
  forgetPassword: (email: string) => Promise<AxiosResponse<void>>;
  resetConfirmPassword: (
    token: string,
    newPassword: string
  ) => Promise<AxiosResponse<void>>;
}

// --- Your existing code, now typed ---

const api = axios.create({
  baseURL: "http://localhost:4000", // Adjust as needed
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// We apply our AuthApiService type here to enforce the contract.
export const AuthAPI: AuthApiService = {
  // 3. Add types to function parameters and use generics for the response type.
  registerUser: (userData: RegisterUserPayload) =>
    api.post<void>("/api/auth/register", userData),

  loginUser: (email: string, password: string) =>
    api.post<LoginResponse>("/api/auth/login", { email, password }),

  verifyEmailCode: (email: string, code: string) =>
    api.post<void>("/api/auth/verify-email", { email, code }),

  resendVerificationCode: (email: string) =>
    api.post<void>("/api/auth/resend-verification", { email }),

  forgetPassword: (email: string) =>
    api.post<void>("/api/auth/forget-password", { email }),

  resetConfirmPassword: (token: string, newPassword: string) =>
    api.post<void>(`/api/auth/reset-password/${token}`, {
      password: newPassword,
    }),
};

export default api;
