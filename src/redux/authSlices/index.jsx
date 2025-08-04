import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";
import { setUserData, setUserURL, setBaseURL } from "../userSlices";
import { useNavigate } from "react-router-dom";
import { setTokens } from "../../api/auth";

const initialState = {
  isAuthenticated: false,
  loading: false,
  error: null,
  token: null,
  refreshToken: null,
  tokenExpirationTime: 30,
  tokenIssuedAt: null,
};

const TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";


export const login = createAsyncThunk(
  "users/user/login_user",
  async ({ username, password, id_varcher }, { dispatch, rejectWithValue }) => {
    const url = "http://localhost:8000/api/auth/token/"
    try {
      const response = await apiClient.post(url, {
        username,
        password,
        id_varcher,
        paneltype: "website"
      },
      );
      // const navigate = useNavigate()
      setTokens(response.data.access, response.data.refresh)
      dispatch(setUserData(response.data.user_data));
      { console.log("userdata----", response.data) }
      dispatch(setUserURL(response.data.user_urls));
      dispatch(setBaseURL(response.data.base_urls[0]?.base_url));
      // navigate("/UserDashboard")
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);

    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.refreshToken = null;
      state.error = null;
      state.tokenIssuedAt = null;
    },
    refreshTokens: (state, action) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.tokenIssuedAt = new Date().toISOString();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.loading = false;
        state.error = null;
        state.token = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenIssuedAt = new Date().toISOString();
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;

        const errorMap = {
          404: "No user found.",
          401: "Password Incorrect",
        };

        const match = action.error.message?.match(/status code (\d+)/);
        const statusCode = match ? parseInt(match[1]) : null;

        state.error =
          statusCode && errorMap[statusCode]
            ? errorMap[statusCode]
            : "Failed to login";
      });
  },
});

export const { logout, refreshTokens } = authSlice.actions;

export default authSlice.reducer;
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import apiClient from "../../api/apiClient";
// import { setUserData, setUserURL } from "../userSlices";

// const initialState = {
//   isAuthenticated: false,
//   loading: false,
//   error: null,
//   token: null,
//   refreshToken: null,
//   tokenExpirationTime: 30,
//   tokenIssuedAt: null,
//   username: null, // Added to store username
// };

// export const login = createAsyncThunk(
//   "users/user/login_user",
//   async ({ username, password, id_varcher }, { dispatch, rejectWithValue }) => {
//     const url = "http://localhost:8000/api/auth/token/";
//     try {
//       const response = await apiClient.post(url, {
//         username,
//         password,
//         id_varcher,
//         paneltype: "website",
//       });
//       dispatch(setUserData(response.data.userData));
//       console.log("userdata----", response.data.userData);
//       dispatch(setUserURL(response.data.userURL));
//       // Return user details along with tokens
//       return {
//         accessToken: response.data.accessToken,
//         refreshToken: response.data.refreshToken,
//         username: response.data.userData?.username || "User", // Assuming username is in userData
//       };
//     } catch (error) {
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.isAuthenticated = false;
//       state.token = null;
//       state.refreshToken = null;
//       state.error = null;
//       state.tokenIssuedAt = null;
//       state.username = null; // Clear username on logout
//     },
//     refreshTokens: (state, action) => {
//       state.isAuthenticated = true;
//       state.token = action.payload.token;
//       state.refreshToken = action.payload.refreshToken;
//       state.tokenIssuedAt = new Date().toISOString();
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(login.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(login.fulfilled, (state, action) => {
//         state.isAuthenticated = true;
//         state.loading = false;
//         state.error = null;
//         state.token = action.payload.accessToken;
//         state.refreshToken = action.payload.refreshToken;
//         state.tokenIssuedAt = new Date().toISOString();
//         state.username = action.payload.username; // Store username
//       })
//       .addCase(login.rejected, (state, action) => {
//         state.loading = false;

//         const errorMap = {
//           404: "No user found.",
//           401: "Password Incorrect",
//         };

//         const match = action.error.message?.match(/status code (\d+)/);
//         const statusCode = match ? parseInt(match[1]) : null;

//         state.error =
//           statusCode && errorMap[statusCode]
//             ? errorMap[statusCode]
//             : "Failed to login";
//       });
//   },
// });

// export const { logout, refreshTokens } = authSlice.actions;

// export default authSlice.reducer;