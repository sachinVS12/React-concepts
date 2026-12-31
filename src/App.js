import React, { useState, useEffect } from "react";

const url = "https://api.github.com/users";

function App() {
  const [gusers, setGusers] = useState([]);

  async function getData() {
    const response = await fetch(url);
    const users = await response.json();

    setGusers(users); // Update state
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <h1>GitHub Users</h1>

      {gusers.map((guser) => {
        return (
          <li key={guser.id}>
            <img src={guser.avatar_url} alt={guser.login} width="50" />
            {guser.login}
          </li>
        );
      })}
    </>
  );
}

export default App;
