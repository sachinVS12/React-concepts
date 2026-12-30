import React from "react";
import { createRoot } from "react-dom/client";

//CSS
import "./index.css";
import { render } from "@testing-library/react";
// components always render jsx
// return single element
// div/ section / article or fragment
// classname instedad of class
// close every element
//formatting

//onclick= camelcase
// function Greeting() {
//   return (
//     <>
//       <div className="">
//         <h1 onClick>Hello world</h1>
//       </div>
//       <ul>
//         <li>Hello</li>
//       </ul>
//       <div>
//         <h2>Hello world2</h2>
//         <input type="text" />
//       </div>
//     </>
//   );
// }

// function Greeting() {
//   return (
//     <>
//       <Helloworld />
//       <Message />
//     </>
//   );
// }

// function Helloworld() {
//   return <h1 className="heading">Hello world</h1>;
// }

// function Message() {
//   return (
//     <p style={{ color: "green", fontSize: "4rem" }}>Yes i am react developer</p>
//   );
// }
// // function Greeting() {
// //   return React.createElement(
// //     "div",
// //     {},
// //     React.createElement("h1", {}, "Helloworld"),
// //   );
// // }

// // Create a root element
// const root = createRoot(document.getElementById("root"));

// // render will take 2 params
// // i) what you want to render
// // ii) where yoy want to render
// // Render the component
// root.render(<Greeting />);

// props-intruduction
// paRENT component

const title = "MicorDegree";
const author = "Manu";

const firstBook = {
  title: "MicroDegree",
  author: "Manu",
};

const secondBook = {
  title: "Namma Kannada",
  author: "Sachin",
};

function Booklist() {
  return (
    <>
      <Book title={firstBook.title} author={firstBook.author} />
      <Book title={secondBook.title} author={secondBook.author} />
      <Book title="karnataka"></Book>
      <h3>This book is very good</h3>
      <Book />
    </>
  );
}

// Child component
// function add(a, b) {
//   return a + b;
// }

function Book({ title, author, children }) {
  //console.log(props);
  //const { title, author } = props;
  return (
    <>
      <h1>{title}</h1>
      <p>{author}</p>
      {children}
    </>
  );
}

// Create root
const root = createRoot(document.getElementById("root"));

// Render component
root.render(<Booklist />);
