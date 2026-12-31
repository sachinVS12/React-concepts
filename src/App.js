import React, { useState } from "react";

// To use state in react we user usestate--> hook
// use state is function
//useStae --> return san array with 2 values, 1-->undefined 2-->function

function App() {
  // console.log(useState("hello world"));
  // const value = useState(1)[0];
  // const handler = useState(1)[1];
  // console.log(value, handler);
  const [text, setText] = useState("Micordegere");
  function handleClick() {
    if ((text = "Micrdegree")) {
    } else {
      setText("Manu");
    }
  }
  return (
    <>
      <h1>{text}</h1>
      <button type="button" onClick={handleClick}>
        change Title
      </button>
    </>
  );
}
// useState
//useEffect
export default App;
