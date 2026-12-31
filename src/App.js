import React, { useState } from "react";

function App() {
  // conditional rendering
  const [loading, setLoading] = useState(false);

  if (loading) {
    return <h1>Manu</h1>;
  }

  return (
    <>
      <h1>Microdegree</h1>
    </>
  );
}

export default App;
