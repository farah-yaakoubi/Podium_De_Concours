import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    api.get("/teams").then(res => setTeams(res.data));
  }, []);

  return (
    <div>
      <h1>Classement</h1>
      <ul>
        {teams.map(t => (
          <li key={t.id}>
            {t.name} — {t.points} pts
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
