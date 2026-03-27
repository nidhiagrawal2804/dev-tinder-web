import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: [],
  reducers: {
    setFeeds: (state, action) => action.payload,
    removeFeeds: (state, action) => null,
  },
});

export const { setFeeds, removeFeeds } = feedSlice.actions;
export default feedSlice.reducer;