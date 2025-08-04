import { createSlice } from "@reduxjs/toolkit";
import { logout } from "../authSlices";

const initialUserData = {
  username: "",
  email: "",
  firstname: "",
  lastname: "",
  gender: "",
  userCode: "",
  isActive: 0,
  UserType: 2,
  status: 0,
  id_varcher:"",
  app_name: "",
  id: "",
};

const userSlice = createSlice({
  name: "user",
  initialState: {
    userData: initialUserData,
    selectedTab: 0,
    userURL: [],
    baseURL: "",
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setUserURL: (state, action) => {
      state.userURL = action.payload;
    },
    setBaseURL: (state, action) => {
      state.baseURL = action.payload;
    },
    setUserTab: (state, action) => {
      state.selectedTab = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout, (state) => {
      state.userData = initialUserData;
      state.selectedTab = 0;
      state.userURL = [];
      state.baseURL = "";
    });
  },
});

export const { setUserData, setUserTab, setUserURL, setBaseURL } =
  userSlice.actions;

export default userSlice.reducer;
