import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoggedIn: false,
    tasks: [],
    isLoaded: false, 
    taskCount: 0,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logoutSuccess: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      state.tasks = []; // Clear tasks on logout
      state.isLoaded = false;
    },
    // --- TASK REDUCERS ---
    setTasks: (state, action) => {
      state.tasks = action.payload;
      state.isLoaded = true; // Prevents re-fetching
      state.taskCount = action.payload.length;
    },
    addTask: (state, action) => {
      state.tasks = [action.payload, ...state.tasks];
      state.taskCount += 1;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task._id !== action.payload);
      state.taskCount -= 1;
    },
    updateTask: (state, action) => {
      const index = state.tasks.findIndex((task) => task._id === action.payload._id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
  },
});

export const {
  loginSuccess,
  logoutSuccess,
  setTasks,
  addTask,
  deleteTask,
  updateTask,
} = authSlice.actions;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectTasks = (state) => state.auth.tasks;
export const selectIsLoaded = (state) => state.auth.isLoaded;
export const selectTaskCount = (state) => state.auth.taskCount;

export default authSlice.reducer;