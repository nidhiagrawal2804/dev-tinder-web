import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import connectionReducer from "./feedSlice";
import requestReducer from "./feedSlice";

const appStore = configureStore({
    reducer:{
        user: userReducer,
        feeds: feedReducer,
        connections: connectionReducer,
        requests: requestReducer
    }
})

export default appStore;