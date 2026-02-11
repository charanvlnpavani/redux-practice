import { configureStore } from "@reduxjs/toolkit";
import socialSlices from "./Slices/socialSlices";
import mathSlices from "./Slices/mathSlices";
const store = configureStore({

  reducer: {
    social: socialSlices,
    math: mathSlices,
  },
});
export default store;
