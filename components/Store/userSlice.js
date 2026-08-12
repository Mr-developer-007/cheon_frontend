import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { base_url } from "../utlis";

export const getUser = createAsyncThunk(
  "user/getUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${base_url}/user/auth/verify`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        return rejectWithValue(
          data.message || "Failed to fetch user"
        );
      }

      return data.user;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  }
);

const initialState = {
  isLoading: false,
  isAuthenticated: false,
  userData: null,
  isError: false,
  errorMessage: null,
  isChecked: false,
};

const userSlice = createSlice({
  name: "user",

  initialState,


reducers:{
  addCart:(state)=>{
     if (state.userData) {
    state.userData.cart = (state.userData.cart || 0) + 1;
  }

  },
   removeCart:(state)=>{
       if (state.userData) {
    state.userData.cart = (state.userData.cart || 0) - 1;
  }
  },

  cartdeleteAll:(state)=>{
   if (state.userData) {
    state.userData.cart = 0;
  }
  }

},
  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })

      .addCase(getUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.userData = action.payload;
        state.isError = false;
        state.errorMessage = null;
        state.isChecked = true;
      })

      .addCase(getUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.userData = null;
        state.isError = true;
        state.errorMessage =
          action.payload || "Authentication failed";
        state.isChecked = true;
      });
  },
});


export const {addCart,removeCart,cartdeleteAll} = userSlice.actions;

export default userSlice.reducer;