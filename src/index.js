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

function Booklist() {
  return (
    <>
      <Book title="Micordegree" author="Manu" age={30} />
      <Book title="Namma kannada" author="sachin" />
    </>
  );
}

// Child component
// function add(a, b) {
//   return a + b;
// }

function Book(props) {
  console.log(props.title);
  return (
    <>
      <h1>{props.title}</h1>
      <p>{props.author}</p>
      <h4>{props.age}</h4>
    </>
  );
}

// Create root
const root = createRoot(document.getElementById("root"));

// Render component
root.render(<Booklist />);
