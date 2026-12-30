import React from "react";
import { createRoot } from "react-dom/client";

//CSS
import "./index.css";
import { render } from "@testing-library/react";

// props-intruduction
// parent component

const title = "MicorDegree";
const author = "Manu";

// const firstBook = {
//   title: "MicroDegree",
//   author: "Manu",
// };

// const secondBook = {
//   title: "Namma Kannada",
//   author: "Sachin",
// };

const books = [
  {
    title: "Micordegree",
    author: "Manu",
  },
  {
    title: "Namma karantaka",
    author: "Sachin",
  },
];

function Booklist() {
  return (
    <>
      {books.map((book) => {
        return <Book book={book} />;
      })}
    </>
  );
}

// Child component
// function add(a, b) {
//   return a + b;
// }

function Book(porps) {
  //console.log(props);
  //const { title, author } = props;
  return (
    <>
      <h1>{porps.book.title}</h1>
      <p>{porps.book.author}</p>
    </>
  );
}

// Create root
const root = createRoot(document.getElementById("root"));

// Render component
root.render(<Booklist />);
