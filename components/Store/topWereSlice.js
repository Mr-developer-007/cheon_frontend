import {  createAsyncThunk,createSlice} from "@reduxjs/toolkit";
import { base_url } from "../utlis";


export const getTopWere = createAsyncThunk("topWere/getTopWere",async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${base_url}/all/product/topwere`);

      const data = await response.json();

      if (!response.ok || data?.success === false) {
        return rejectWithValue(
          data?.message ||
            "Failed to fetch top-wear products"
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
  topWereProducts: [],
  loading: false,
  error: null,
  success: false,
};

const topWereSlice = createSlice({
  name: "topWere",
  initialState,



  extraReducers: (builder) => {
    builder
      /* Pending */
      .addCase(getTopWere.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      /* Success */
      .addCase(getTopWere.fulfilled, (state, action) => {
        state.loading = false;
        state.topWereProducts = Array.isArray(
          action.payload
        )
          ? action.payload
          : [];
        state.success = true;
      })

      /* Error */
      .addCase(getTopWere.rejected, (state, action) => {
        state.loading = false;
        state.topWereProducts = [];
        state.error =
          action.payload ||
          action.error?.message ||
          "Unable to fetch products";
        state.success = false;
      });
  },
});



export default topWereSlice.reducer;

