import { createSlice } from "@reduxjs/toolkit";
import { fetchMultiplePoketmonById } from "./thunk";

export const poketmonSlice = createSlice({
  name: 'poketmon',
  initialState: {
    data:[],
    loading: true,
    },
  reducers: {} ,
  extraReducers: (builder) => {
    builder
      .addCase(fetchMultiplePoketmonById.pending, (state) => 
      {
        state.loading = true;
    })
      .addCase(fetchMultiplePoketmonById.rejected, (state) => 
      {
        state.loading = false
    })
      .addCase(fetchMultiplePoketmonById.fulfilled, (state, action) => 
      {
        state.loading = false;
        state.data = action.payload
    })
  } 
})

export const favoriteSlice = createSlice({
  name: 'favorite',
  initialState: [1, 2, 3],
  reducers: {
    addToFavorite (state, action) { state.push(action.payload.poketmonId) },
    removeFromFavorite(state, action){ 
      const index = state.indexOf(action.payload.poketmonId)
      if (index !== -1) state.splice(index, 1)
    }
  }
})