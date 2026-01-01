import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Launch } from "../types/launchesPast";

interface LaunchState {
  selectedLaunch: Launch | null;
}

const initialState: LaunchState = {
  selectedLaunch: null,
};

const launchSlice = createSlice({
  name: "launch",
  initialState,
  reducers: {
    setSelectedLaunch: (state, action: PayloadAction<Launch>) => {
      state.selectedLaunch = action.payload;
    },
    clearSelectedLaunch: (state) => {
      state.selectedLaunch = null;
    },
  },
});

export const { setSelectedLaunch, clearSelectedLaunch } = launchSlice.actions;
export default launchSlice.reducer;