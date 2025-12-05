import React, { useState } from "react";
import axios from "axios";

export default function ScoreModal({ onClose }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const submitTeam = async () => {
    if (!name || !score) return alert("Champs obligatoires");

    try {
      await axios.post("http://localhost:4000/teams", {
        name,
        score: Number(score)
      });

      alert("Équipe ajoutée ou mise à jour !");
      onClose();
    } catch (err) {
      console.error(err);
      alert("Erreur serveur");
    }
  };

  return (
    <div className="modal">
      <h2>Ajouter / Mettre à jour une équipe</h2>

      <input
        type="text"
        placeholder="Nom de l'équipe"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <button onClick={submitTeam}>Enregistrer</button>
      <button onClick={onClose}>Fermer</button>
    </div>
  );
}
