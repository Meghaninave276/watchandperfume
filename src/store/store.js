import { configureStore } from "@reduxjs/toolkit";
import wpReducer from "../Slices/wpSlice"

const store = configureStore({
  reducer: {
    wp: wpReducer,
  },
});

export default store;
