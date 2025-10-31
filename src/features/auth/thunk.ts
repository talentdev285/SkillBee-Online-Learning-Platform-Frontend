// src/features/auth/thunk.ts
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AuthAPI } from "../../api/authAPI";

// --- Async Thunk Example ---
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await AuthAPI.loginUser(email, password);
      return response.data; // { token, user }
    } catch (error: unknown) {
      let message = "Login failed. Please try again.";

      // Narrow the type
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message ?? message;
      }

      return rejectWithValue(message);
    }
  }
);

// ✅ FIXED — Properly declare your initialState
export const initialState = {
  isAuthenticated: !!localStorage.getItem("token"),
  token: localStorage.getItem("token") || null,
  user: null,
  loading: false,
  error: null,
  registrationSuccess: false,
  resendSuccess: false,
  forgetPasswordSuccess: false,
  resetPasswordSuccess: false,
  verificationSuccess: false,
};
