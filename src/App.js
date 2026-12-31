import React from "react";

// To use state in react we user usestate--> hook

function App() {
  let title = "Microdegree";
  function handleClick() {
    console.log("Manu");
    title = "Manu";
  }
  return (
    <>
      <h2>{title}</h2>
      <button type="button" onClick={handleClick}>
        change Title
      </button>
    </>
  );
}
// useState
//useEffect
export default App;
