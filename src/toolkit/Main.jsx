import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  task: [],
  doneTasks: [],
};

export const MainTask = createSlice({
  name: "TASK",
  initialState,
  reducers: {
    veiwTasks(state, action) {
      state.task = action.payload;
    },
    markDone(state, action) {
      const found = state.task.find((el) => el.id === action.payload);
      if (found) {
        state.doneTasks.push(found);
        state.task = state.task.filter((el) => el.id !== action.payload);
      }
    },
    cancelTask(state, action) {
      state.task = state.task.filter((el) => el.id !== action.payload);
    },
    deleteFromDone(state, action) {
      state.doneTasks = state.doneTasks.filter(
        (el) => el.id !== action.payload
      );
    },
  },
});

export const { veiwTasks, markDone, cancelTask, deleteFromDone } =
  MainTask.actions;
export default MainTask.reducer;
