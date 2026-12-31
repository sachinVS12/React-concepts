import React, { useState } from "react";
import { data } from "./data";

function App() {
  const [teams, setTeam] = useState(data);

  function clearTeam() {
    setTeam([]);
  }
  return (
    <>
      {teams.map((team) => {
        return (
          <div key={team.id}>
            <h4>{team.name}</h4>
          </div>
        );
      })}
      <button onClick={clearTeam}>Clear Team</button>
    </>
  );
}

export default App;
