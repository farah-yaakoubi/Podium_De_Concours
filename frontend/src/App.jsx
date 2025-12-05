import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const API = "http://localhost:4000/api/teams";

export default function App() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState("");
  const [score, setScore] = useState(0); // champ score du formulaire (ajout / edition)
  const [edit, setEdit] = useState(null); // team en cours d'édition
  const [incrementMode, setIncrementMode] = useState("preset"); // pour boutons +/custom
  const [presetValue, setPresetValue] = useState(1);
  const [customValue, setCustomValue] = useState("");
  const socketRef = useRef(null);

  // Charger les équipes
  const fetchTeams = async () => {
    try {
      const res = await axios.get(API);
      setTeams(res.data);
    } catch (err) {
      console.error("Erreur fetch équipes :", err);
    }
  };

  // Init + socket
  useEffect(() => {
    fetchTeams();

    const socket = io("http://localhost:4000", { transports: ["websocket"] });
    socketRef.current = socket;
    socket.on("teams_update", (updated) => {
      // backend envoie le tableau trié ; fallback : fetch si besoin
      if (Array.isArray(updated)) setTeams(updated);
      else fetchTeams();
    });

    socket.on("connect_error", (e) => console.warn("Socket connect_error:", e));

    return () => socket.disconnect();
  }, []);

  // ===== CRUD & actions =====

  // Ajouter une équipe (avec score)
  const addTeam = async (e) => {
    e?.preventDefault();
    if (!name.trim()) return alert("Nom requis");
    try {
      await axios.post(API, { name: name.trim(), score: Number(score || 0) });
      setName("");
      setScore(0);
      // on attend le broadcast, mais on force fetch au cas où
      await fetchTeams();
    } catch (err) {
      console.error("Erreur ajout :", err);
      alert("Erreur lors de l'ajout");
    }
  };

  // Préparer édition
  const startEdit = (team) => {
    setEdit(team);
    setName(team.name);
    setScore(team.score ?? 0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Sauvegarder édition
  const saveEdit = async (e) => {
    e?.preventDefault();
    if (!edit) return;
    if (!name.trim()) return alert("Nom requis");
    try {
      await axios.put(`${API}/${edit.id}`, { name: name.trim(), score: Number(score || 0) });
      setEdit(null);
      setName("");
      setScore(0);
      await fetchTeams();
    } catch (err) {
      console.error("Erreur update :", err);
      alert("Erreur lors de la modification");
    }
  };

  // Annuler édition
  const cancelEdit = () => {
    setEdit(null);
    setName("");
    setScore(0);
  };

  // Supprimer
  const deleteTeam = async (id) => {
    if (!window.confirm("Supprimer cette équipe ?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      await fetchTeams();
    } catch (err) {
      console.error("Erreur suppression :", err);
      alert("Erreur lors de la suppression");
    }
  };

  // Mise à jour du score par amount (peut être négatif)
  const updateScore = async (id, amount) => {
    if (typeof amount !== "number" || isNaN(amount)) return alert("Valeur invalide");
    try {
      await axios.put(`${API}/${id}/score`, { amount });
      await fetchTeams();
    } catch (err) {
      console.error("Erreur mise à jour score :", err);
      alert("Erreur lors de la mise à jour du score");
    }
  };

  // Handler du bouton "Ajouter points" dans chaque carte (gère preset/custom)
  const applyIncrement = (teamId) => {
    let amt = 0;
    if (incrementMode === "preset") amt = Number(presetValue || 0);
    else amt = Number(customValue || 0);

    if (!amt || isNaN(amt)) return alert("Valeur invalide");
    updateScore(teamId, amt);
    setCustomValue("");
    // ne pas reset preset
  };

  // ===== UI =====
  return (
    <div className="container">
      <header className="header">
        <h1 className="title">🏆 Podium Esport Live</h1>
        <p className="subtitle">Realtime</p>
      </header>

      {/* Formulaire ajout / édition */}
      <form className="form-card" onSubmit={edit ? saveEdit : addTeam} aria-label="Formulaire équipe">
        <h2>{edit ? "Modifier l'équipe" : "Ajouter une équipe"}</h2>

        <label htmlFor="teamName">Nom</label>
        <input
          id="teamName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex : Team Rocket"
          required
        />

        <label htmlFor="teamScore">Score initial</label>
        <input
          id="teamScore"
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value === "" ? "" : Number(e.target.value))}
          min="0"
        />

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" className="btn-primary">
            {edit ? "Sauvegarder" : "Ajouter"}
          </button>

          {edit && (
            <button type="button" className="btn-secondary" onClick={cancelEdit}>
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* Liste / leaderboard */}
      <section className="right" aria-live="polite">
        {teams.length === 0 ? (
          <p style={{ color: "#99a", textAlign: "center" }}>Aucune équipe.</p>
        ) : (
          teams
            .slice() // clone
            .sort((a, b) => b.score - a.score)
            .map((team, idx) => (
              <article className="team-card" key={team.id}>
                <div className="team-left">
                  <div className="rank">#{idx + 1}</div>
                  <div className="meta">
                    <div className="team-name">{team.name}</div>
                    <div className="team-score">⭐ {team.score}</div>
                  </div>
                </div>

                {/* controls: increment / edit / delete */}
                <div className="controls" style={{ alignItems: "flex-end" }}>
                  <div className="incr" style={{ marginBottom: 8 }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <input
                        type="radio"
                        name={`mode-${team.id}`}
                        checked={incrementMode === "preset"}
                        onChange={() => setIncrementMode("preset")}
                      />
                      Preset
                    </label>

                    <select
                      value={presetValue}
                      onChange={(e) => setPresetValue(Number(e.target.value))}
                    >
                      <option value={1}>+1</option>
                      <option value={5}>+5</option>
                      <option value={10}>+10</option>
                    </select>

                    <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <input
                        type="radio"
                        name={`mode-${team.id}`}
                        checked={incrementMode === "custom"}
                        onChange={() => setIncrementMode("custom")}
                      />
                      Custom
                    </label>

                    {incrementMode === "custom" && (
                      <input
                        type="number"
                        placeholder="Ex: 42"
                        value={customValue}
                        onChange={(e) => setCustomValue(e.target.value)}
                        style={{ width: 90 }}
                      />
                    )}

                    <button className="btn-score" onClick={() => applyIncrement(team.id)}>
                      Ajouter
                    </button>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn-edit" onClick={() => startEdit(team)}>
                      Éditer
                    </button>
                    <button className="btn-delete" onClick={() => deleteTeam(team.id)}>
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            ))
        )}
      </section>
    </div>
  );
}
