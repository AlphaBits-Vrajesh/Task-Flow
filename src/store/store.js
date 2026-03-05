import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../authSlice";

const store = configureStore({
  reducer: {
    auth: authReducer, // state.auth.user, state.auth.isLoggedIn
  },
});

export default store;
