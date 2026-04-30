import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  username: string;
  email?: string;
  role?: string; // <-- important
  password?: string; // optional, in case needed
}

interface UserState {
  user: User | null;
}

const storedUser = localStorage.getItem("loggedInUser");

const initialState: UserState = {
  user: storedUser ? JSON.parse(storedUser) : null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      localStorage.setItem("loggedInUser", JSON.stringify(action.payload));
    },
    logoutUser(state) {
      state.user = null;
      localStorage.removeItem("loggedInUser");
    },
  },
});

export const { loginUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
