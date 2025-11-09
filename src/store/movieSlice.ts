import { createSlice } from "@reduxjs/toolkit";

type MovieState = {
  bannerData: any[];
  imageURL: string;
};

const initialState: MovieState = {
  bannerData: [],
  imageURL: "",
};

const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    setBannerData: (state, action) => {
      state.bannerData = action.payload;
    },
    setImageURL: (state, action) => {
      state.imageURL = action.payload;
    },
  },
});

export const { setBannerData, setImageURL } = movieSlice.actions;
export default movieSlice.reducer;
