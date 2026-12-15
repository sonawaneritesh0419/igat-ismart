import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { toApiError } from "@/shared/api";
import { queryClient } from "@/shared/lib";
import type { ApiError, AuthUser } from "@/shared/types";
import { authApi, refreshAccessToken } from "../api/authApi";
import type { AuthState, LoginFormValues, LogoutReason } from "../types";
import { broadcastLogout } from "../utils/authBroadcast";
import { financialYearStorage, tokenStorage } from "../utils/tokenStorage";

// =====================================================================
// authSlice: Stores only user, permissions, financial year, and location in Redux .
// The token is not stored here; it is kept in tokenStorage (memory).
// =====================================================================

const initialState: AuthState = {
  
  // Checks if the user is already logged in when the app starts.
  // If the user is logged in, it tries to restore the session.

  status: "restoring",
  user: null,
  permissions: [],
  financialYear: null,
  location: null,
  logoutReason: null,
};

type SessionPayload = { user: AuthUser; financialYear: string | null };

// ---- Login  ----
export const login = createAsyncThunk<SessionPayload, LoginFormValues, { rejectValue: ApiError }>(
  "auth/login",
  async (values, { rejectWithValue }) => {
    try {
      const response = await authApi.login({
        userName: values.userName.trim(),
        password: values.password,
        financialYear: values.financialYear,
      });
      tokenStorage.set(response.accessToken, response.expiresIn);
      financialYearStorage.set(values.financialYear);
      return { user: response.user, financialYear: values.financialYear };
    } catch (error) {
      return rejectWithValue(toApiError(error));
    }
  },
);


// On page reload or in a new tab, refresh the token and get the current user details. refresh -> /auth/me 

let restoreInFlight = false;

export const restoreSession = createAsyncThunk<
  SessionPayload,
  void,
  { rejectValue: ApiError; state: { auth: AuthState } }
>(
  "auth/restoreSession",
  async (_, { rejectWithValue }) => {
    restoreInFlight = true;
    try {
      await refreshAccessToken();
      const user = await authApi.me();
      return { user, financialYear: financialYearStorage.get() };
    } catch (error) {
      tokenStorage.clear();
      return rejectWithValue(toApiError(error));
    } finally {
      restoreInFlight = false;
    }
  },
  {
    
    // Runs only once when the app starts, even in React StrictMode.

    condition: (_, { getState }) => getState().auth.status === "restoring" && !restoreInFlight,
  },
);

// ---- Logout (doc section 18) ----
export const logout = createAsyncThunk<LogoutReason, LogoutReason | undefined>(
  "auth/logout",
  async (reason = "manual") => {
    // Another tab has already logged out from the server, so only clear the local session here.
    if (reason !== "other-tab") {
      try {
        await authApi.logout();
      } catch {
        // Clear the local session even if the server returns an error during logout.
      }
    }
    tokenStorage.clear();
    financialYearStorage.clear();
    queryClient.clear();
    if (reason !== "other-tab") broadcastLogout();
    return reason;
  },
);

function applySession(state: AuthState, payload: SessionPayload) {
  state.status = "authenticated";
  state.user = payload.user;
  state.permissions = payload.user.permissions;
  state.location = payload.user.location;
  state.financialYear = payload.financialYear;
  state.logoutReason = null;
}

function clearSession(state: AuthState) {
  state.status = "unauthenticated";
  state.user = null;
  state.permissions = [];
  state.financialYear = null;
  state.location = null;
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Clears the previous logout message from the login page.
    clearLogoutReason(state) {
      state.logoutReason = null;
    },
    setFinancialYear(state, action: PayloadAction<string>) {
      state.financialYear = action.payload;
      financialYearStorage.set(action.payload);
    },
    // Location changed on Home. The backend team will confirm whether this needs to be sent to the backend.
    setLocation(state, action: PayloadAction<string>) {
      state.location = action.payload;
    },
    // Update the header with the new name after saving My Profile.
    displayNameChanged(state, action: PayloadAction<string>) {
      if (state.user) state.user.displayName = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => applySession(state, action.payload))
      .addCase(restoreSession.fulfilled, (state, action) => applySession(state, action.payload))
      .addCase(restoreSession.rejected, (state) => {
        clearSession(state);
      })
      .addCase(logout.pending, (state, action) => {
        // Logs out the user immediately in the UI while the server request runs in the background.
        clearSession(state);
        state.logoutReason = action.meta.arg ?? "manual";
      });
  },
});

export const { clearLogoutReason, setFinancialYear, setLocation, displayNameChanged } = authSlice.actions;
export const authReducer = authSlice.reducer;

// ---- Selectors ----
type WithAuth = { auth: AuthState };
export const selectAuth = (state: WithAuth) => state.auth;
export const selectAuthStatus = (state: WithAuth) => state.auth.status;
export const selectUser = (state: WithAuth) => state.auth.user;
export const selectPermissions = (state: WithAuth) => state.auth.permissions;
