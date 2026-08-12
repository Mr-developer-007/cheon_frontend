import {  createAsyncThunk,createSlice} from "@reduxjs/toolkit";
import { base_url } from "../utlis";


export const getBottomWere = createAsyncThunk("topWere/bottomwere",async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${base_url}/all/product/bottomwere`);

      const data = await response.json();

      if (!response.ok || data?.success === false) {
        return rejectWithValue(
          data?.message ||
            "Failed to fetch bottom-wear products"
        );
      }

     
      return data?.data;
    } catch (error) {
      return rejectWithValue(
        error?.message ||
          "Something went wrong while fetching products"
      );
    }
  }
);

const initialState = {
  bottomWereProducts: [],
  loading: false,
  error: null,
  success: false,
};

const bottomWereSlice = createSlice({
  name: "bottomWere",
  initialState,



  extraReducers: (builder) => {
    builder
      /* Pending */
      .addCase(getBottomWere.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      /* Success */
      .addCase(getBottomWere.fulfilled, (state, action) => {
        state.loading = false;
        state.bottomWereProducts = Array.isArray(
          action.payload
        )
          ? action.payload
          : [];
        state.success = true;
      })

      /* Error */
      .addCase(getBottomWere.rejected, (state, action) => {
        state.loading = false;
        state.bottomWereProducts = [];
        state.error =
          action.payload ||
          action.error?.message ||
          "Unable to fetch products";
        state.success = false;
      });
  },
});



export default bottomWereSlice.reducer;

