import { configureStore } from "@reduxjs/toolkit"
import { favoriteSlice, poketmonSlice } from "./slice.js";

export const store = configureStore({
  reducer: {
    poketmon: poketmonSlice.reducer,
    favorite: favoriteSlice.reducer
  }
})