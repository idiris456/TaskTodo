import { configureStore } from "@reduxjs/toolkit";
import MainTask from "./Main";

export const main = configureStore({
  reducer: {
    mainReducer: MainTask,
  },
});
