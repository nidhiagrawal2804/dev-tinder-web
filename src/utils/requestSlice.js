import { createSlice } from "@reduxjs/toolkit";

const requestSlice = createSlice({
  name: "requests",
  initialState: [],
  reducers: {
    setRequests: (state, action) => action.payload,
    removeRequests: (state, action) => {
      const newRequest = state.filter((state) => state.id !== action.payload);
      return newRequest;
    },
  },
});

export const { setRequests, removeRequests } = requestSlice.actions;
export default requestSlice.reducer;