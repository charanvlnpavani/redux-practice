import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addbook, emptyBooks } from "./store/Slices/socialSlices";
import {
  addBooks,
  emptyBooks as emptyMathBooks,
} from "./store/Slices/mathSlices";
function App() {
  let books = useSelector((state) => state.social.books);
  let bookMath = useSelector((state) => state.math.books);
  const dispatch = useDispatch();
  //Math Book Items
  function addMathToTheSlices() {
    console.log("addMath");
    dispatch(addBooks("Math Books 3"));
  }
  function emptyMathToTheSlices() {
    dispatch(emptyMathBooks());
    console.log("Math books are empty");
  }
  function printMathBooks() {
    console.log("CurrentBooks", bookMath);
  }
  //Social Books Items
  function addBookToTheSlices() {
    console.log("hello");
    dispatch(addbook("Social Books 3"));
  }
  function emptyAllBooks() {
    dispatch(emptyBooks());
    console.log("Empty all books");
  }
  function printCurrentBooks() {
    console.log("CurrentBooks", books);
  }
  return (
    <>
      <button onClick={addMathToTheSlices}>Math - add</button>
      <button onClick={printMathBooks}>Math - get</button>
      <button onClick={emptyMathToTheSlices}>Math - empty</button>
      <button onClick={addBookToTheSlices}>Social - add</button>
      <button onClick={printCurrentBooks}>Social - get</button>
      <button onClick={emptyAllBooks}>Social - empty</button>
    </>
  );
}

export default App;
