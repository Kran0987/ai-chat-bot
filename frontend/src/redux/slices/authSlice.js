import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../utils/axios";

export const registerUser = createAsyncThunk("auth/register", async (data) => {
  const res = await axios.post("/auth/register", data);
  localStorage.setItem("token", res.data.token);
  return res.data.user;
});

export const verifyOTP = createAsyncThunk("auth/verifyOTP", async (data) => {
  const res = await axios.post("/auth/verify-otp", data);
  localStorage.setItem("token", res.data.token);
  return res.data.user;
});

export const loginUser = createAsyncThunk("auth/login", async (data) => {
  const res = await axios.post("/auth/login", data);
  localStorage.setItem("token", res.data.token);
  return res.data.user;
});

export const forgotPassword = createAsyncThunk("auth/forgotPassword", async (data) => {
  const res = await axios.post("/auth/forgot-password", data);
  return res.data;
});

export const resetPassword = createAsyncThunk("auth/resetPassword", async (data) => {
  const res = await axios.post("/auth/reset-password", data);
  return res.data;
});

export const getProfile = createAsyncThunk("auth/profile", async () => {
  const res = await axios.get("/user/profile");
  return res.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: localStorage.getItem("token"), loading: false, error: null },
  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => { state.loading = true; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload; state.token = localStorage.getItem("token");
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message;
      })
      .addCase(verifyOTP.pending, (state) => { state.loading = true; })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload; state.token = localStorage.getItem("token");
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message;
      })
      .addCase(loginUser.pending, (state) => { state.loading = true; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload; state.token = localStorage.getItem("token");
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message;
      })
      .addCase(forgotPassword.pending, (state) => { state.loading = true; })
      .addCase(forgotPassword.fulfilled, (state, action) => { state.loading = false; })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message;
      })
      .addCase(resetPassword.pending, (state) => { state.loading = true; })
      .addCase(resetPassword.fulfilled, (state, action) => { state.loading = false; })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false; state.error = action.error.message;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
