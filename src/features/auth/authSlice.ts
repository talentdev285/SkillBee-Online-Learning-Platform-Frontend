import { AxiosError } from "axios";

import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { AuthAPI } from "../../api/authAPI"; // Adjust path if needed

// --- 1. Define all necessary types ---

// The structure of the user object returned by the API
interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  // ... other properties like isVerified, etc.
}

// The structure of the successful login API response
interface LoginResponse {
  token: string;
  user: User;
}

// The complete shape of the auth slice state
interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  loading: boolean;
  error: unknown; // Use `unknown` for better type safety than 'any' or 'object'
  registrationSuccess: boolean;
  verificationSuccess: boolean;
  resendSuccess: boolean;
  forgetPasswordSuccess: boolean;
  resetPasswordSuccess: boolean;
}

// --- 2. Define types for Async Thunk arguments ---
// This makes your thunks strongly typed and self-documenting.

interface RegisterUserArgs {
  fullName: string;
  username: string; // <<< ADD THIS LINE
  email: string;
  password: string;
  phone?: string;
  company?: string;
  profession?: string;
}

interface VerifyCodeArgs {
  email: string;
  code: string;
}

interface ResendVerificationArgs {
  email: string;
}

interface ForgetPasswordArgs {
  email: string;
}

interface ResetPasswordArgs {
  token: string;
  newPassword: string;
}

// --- 3. Fully Typed Async Thunks ---

export const loginUser = createAsyncThunk<
  LoginResponse,
  { email: string; password: string },
  { rejectValue: string | object }
>("auth/loginUser", async ({ email, password }, { rejectWithValue }) => {
  try {
    const response = await AuthAPI.loginUser(email, password);
    return response.data;
  } catch (error: unknown) {
    if (error instanceof AxiosError && error.response) {
      return rejectWithValue(error.response.data);
    }
    return rejectWithValue("Login failed");
  }
});

export const registerUser = createAsyncThunk<
  void, // ✅ No specific return data
  RegisterUserArgs, // ✅ Arguments type
  { rejectValue: string | object } // ✅ Reject payload type
>("auth/registerUser", async (userData, { rejectWithValue }) => {
  try {
    await AuthAPI.registerUser(userData);
  } catch (error: unknown) {
    // ✅ Type-safe Axios error handling
    if (error instanceof AxiosError && error.response) {
      return rejectWithValue(error.response.data);
    }

    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue("Registration failed");
  }
});

export const verifyEmailCode = createAsyncThunk<
  void, // ✅ No specific return data on success
  VerifyCodeArgs, // ✅ Arguments type (email, code)
  { rejectValue: string | object } // ✅ Reject payload type
>("auth/verifyEmailCode", async ({ email, code }, { rejectWithValue }) => {
  try {
    await AuthAPI.verifyEmailCode(email, code);
  } catch (error: unknown) {
    // ✅ Proper type-safe error handling for Axios
    if (error instanceof AxiosError && error.response) {
      return rejectWithValue(error.response.data);
    }

    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue("Verification failed");
  }
});

// --- AFTER THE FIX ---
export const resendVerification = createAsyncThunk<
  void, // ✅ no return data on success
  ResendVerificationArgs, // ✅ expected argument type
  { rejectValue: string | object } // ✅ type for rejectWithValue payload
>("auth/resendVerification", async ({ email }, { rejectWithValue }) => {
  try {
    await AuthAPI.resendVerificationCode(email);
  } catch (error: unknown) {
    // ✅ safe error handling
    if (error instanceof AxiosError && error.response) {
      return rejectWithValue(error.response.data);
    }

    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue("Resend failed");
  }
});

export const forgetPassword = createAsyncThunk<
  void, // ✅ no return data on success
  ForgetPasswordArgs, // ✅ argument type
  { rejectValue: string | object } // ✅ reject payload type
>("auth/forgetPassword", async ({ email }, { rejectWithValue }) => {
  try {
    await AuthAPI.forgetPassword(email);
  } catch (error: unknown) {
    // ✅ Proper type-safe Axios error handling
    if (error instanceof AxiosError && error.response) {
      return rejectWithValue(error.response.data);
    }

    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue("Request failed");
  }
});

// --- AFTER THE FIX ---
export const resetPassword = createAsyncThunk<
  void, // ✅ no return data on success
  ResetPasswordArgs, // ✅ expected argument type
  { rejectValue: string | object } // ✅ reject payload type
>("auth/resetPassword", async ({ token, newPassword }, { rejectWithValue }) => {
  try {
    await AuthAPI.resetConfirmPassword(token, newPassword);
  } catch (error: unknown) {
    // ✅ Safe and type-checked Axios error handling
    if (error instanceof AxiosError && error.response) {
      return rejectWithValue(error.response.data);
    }

    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue("Password reset failed");
  }
});

// --- 4. Safely Initialize State from localStorage ---
let user: User | null = null;
const storedUser = localStorage.getItem("user");
if (storedUser && storedUser !== "undefined") {
  try {
    user = JSON.parse(storedUser) as User; // Add 'as User' for type safety
  } catch (e) {
    console.error("Could not parse user from localStorage", e);
    localStorage.removeItem("user"); // Clean up bad data
  }
}

const token = localStorage.getItem("token");

const initialState: AuthState = {
  isAuthenticated: !!token && !!user, // More robust check
  token: token,
  user: user,
  loading: false,
  error: null,
  registrationSuccess: false,
  verificationSuccess: false,
  resendSuccess: false,
  forgetPasswordSuccess: false,
  resetPasswordSuccess: false,
};

// --- 5. The Slice with Comprehensive extraReducers ---
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    clearState: (state) => {
      state.error = null;
      state.registrationSuccess = false;
      state.verificationSuccess = false;
      state.resendSuccess = false;
      state.forgetPasswordSuccess = false;
      state.resetPasswordSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // --- Login ---
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.loading = false;
          state.isAuthenticated = true;
          state.token = action.payload.token;
          state.user = action.payload.user;
          localStorage.setItem("token", action.payload.token);
          localStorage.setItem("user", JSON.stringify(action.payload.user));
        }
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Register ---
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.registrationSuccess = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.registrationSuccess = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Verify Email Code ---
      .addCase(verifyEmailCode.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.verificationSuccess = false;
      })
      .addCase(verifyEmailCode.fulfilled, (state) => {
        state.loading = false;
        state.verificationSuccess = true;
      })
      .addCase(verifyEmailCode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Resend Verification ---
      .addCase(resendVerification.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.resendSuccess = false;
      })
      .addCase(resendVerification.fulfilled, (state) => {
        state.loading = false;
        state.resendSuccess = true;
      })
      .addCase(resendVerification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Forget Password ---
      .addCase(forgetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.forgetPasswordSuccess = false;
      })
      .addCase(forgetPassword.fulfilled, (state) => {
        state.loading = false;
        state.forgetPasswordSuccess = true;
      })
      .addCase(forgetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Reset Password ---
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.resetPasswordSuccess = false;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false;
        state.resetPasswordSuccess = true;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// --- 6. Selectors ---
// This selector takes the RootState and returns the isAuthenticated status.
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  state.auth.isAuthenticated;

export const { logout, clearState } = authSlice.actions;

export default authSlice.reducer;
