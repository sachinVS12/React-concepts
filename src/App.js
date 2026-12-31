import React, { useState, useEffect } from "react";

// by default runs after evry re-render
// clenup function
// second parameter

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count > 0) {
      console.log("call useEffect");
    }
  }, [count]); // for the intial rendering

  useEffect(() => {
    console.log("hello");
  }, []);

  function increaseValue() {
    setCount(count + 1);
  }
  return (
    <>
      <h2>{count}</h2>
      <button onClick={increaseValue}>Click me</button>
    </>
  );
}

export default App;
