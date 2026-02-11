import { createSlice } from "@reduxjs/toolkit";

const mathSlices = createSlice({
  name: "math",
  initialState: {
    books: ["Mathematics - 1", "Mathematics - 2"],
  },
  reducers: {
    addBooks: (state, action) => {
      state.books.push(action.payload);
    },
    emptyBooks: (state, action) => {
      state.books = [];
    },
  },
});

export const { addBooks, emptyBooks } = mathSlices.actions;
export default mathSlices.reducer;
