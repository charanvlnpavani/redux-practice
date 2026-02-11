import { createSlice } from "@reduxjs/toolkit";

const socialSlices = createSlice({
  name: "social",
  initialState: {
    books: ["Social book 1", "Social book 2"],
  },
  reducers: {
    addbook: (state, action) => {
      state.books.push(action.payload);
    },
    emptyBooks: (state, action) => {
      state.books = [];
      console.log(action);
    },
  },
});

export const { addbook, emptyBooks } = socialSlices.actions;
export default socialSlices.reducer;
