import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  projectName: string;
  isInitialized: boolean;
}

const initialState: AppState = {
  projectName: 'Energy Digital Twin Client',
  isInitialized: true,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setProjectName: (state, action: PayloadAction<string>) => {
      state.projectName = action.payload;
    },
  },
});

export const { setProjectName } = appSlice.actions;
export default appSlice.reducer;
