import React, { useState } from "react";

export default function TeamForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ name, score });
      setName("");
      setScore(0);
    } catch (err) {
      console.error(err);
      alert("Erreur ajout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-card" onSubmit={submit} aria-label="Formulaire ajouter équipe">
      <h2>Ajouter une équipe</h2>

      <label>Nom</label>
      <input value={name} onChange={(e) => setName(e.target.value)} required />

      <label>Score initial</label>
      <input
        type="number"
        value={score}
        onChange={(e) => setScore(Number(e.target.value))}
        min="0"
      />

      <button className="btn-primary" type="submit" disabled={loading}>
        {loading ? "Ajout..." : "Ajouter"}
      </button>
    </form>
  );
}
