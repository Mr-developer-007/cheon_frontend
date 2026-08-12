import { configureStore } from "@reduxjs/toolkit";
import category from "./categorySlice"
import top from "./topWereSlice"
import bottom from "./bottomWereSlice"
import toggleUser  from "./LoginPopup"
import user from "./userSlice"
const store = configureStore({
    reducer:{
category,
top,
bottom,
toggleUser,
user}
})

export default store