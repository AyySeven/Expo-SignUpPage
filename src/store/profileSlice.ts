import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProfileState {
  name: string;
  avatarUrl: string;
}

const initialState: ProfileState = {
  name: "",
  avatarUrl: "",
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setGithubProfile: (state, action: PayloadAction<ProfileState>) => {
      state.name = action.payload.name;
      state.avatarUrl = action.payload.avatarUrl;
    },
  },
});

export const { setGithubProfile } = profileSlice.actions;

export default profileSlice.reducer;
