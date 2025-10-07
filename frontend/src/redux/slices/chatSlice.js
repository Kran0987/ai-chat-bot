import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../utils/axios";

export const sendMessage = createAsyncThunk("chat/send", async (msg) => {
  const res = await axios.post("/chat/send-message", { message: msg });
  return res.data.messages;
});

export const fetchHistory = createAsyncThunk("chat/history", async () => {
  const res = await axios.get("/chat/get-history");
  return res.data[0]?.messages || [];
});

const chatSlice = createSlice({
  name: "chat",
  initialState: { messages: [], loading: false, error: null },
  reducers: {
    clearChat: (state) => { state.messages = []; state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload;
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchHistory.pending, (state) => { state.error = null; })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.messages = action.payload;
      })
      .addCase(fetchHistory.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const { clearChat } = chatSlice.actions;
export default chatSlice.reducer;
