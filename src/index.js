import React from "react";
import { createRoot } from "react-dom/client";

//CSS
import "./index.css";
import { render } from "@testing-library/react";
import { books } from "./books";
import Book from "./Book";
// props-intruduction
// parent component

const title = "MicorDegree";
const author = "Manu";

function Booklist() {
  return (
    <>
      {books.map((book) => {
        return <Book book={book} />;
      })}
    </>
  );
}

// Create root
const root = createRoot(document.getElementById("root"));

// Render component
root.render(<Booklist />);
