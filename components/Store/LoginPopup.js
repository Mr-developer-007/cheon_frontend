import { createSlice } from "@reduxjs/toolkit";


const loginPopuSlice = createSlice({
    name:"popuplogin",
    initialState:{
        showPopup:false
    },

    reducers:{
        toggle:(state,action)=>{
       state.showPopup=action.payload
        }
    }
})

export  const {toggle} = loginPopuSlice.actions;

export default loginPopuSlice.reducer;
