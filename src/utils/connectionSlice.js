import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
  name: "connections",
  initialState: [],
  reducers: {
    setConnections: (state, action) => action.payload,
    removeConnections: (state, action) => null,
  },
});

export const { setConnections, removeConnections } = connectionSlice.actions;
export default connectionSlice.reducer;