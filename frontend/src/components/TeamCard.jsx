import React, { useState } from "react";
import { motion } from "framer-motion";

export default function TeamCard({ team, rank, onEdit, onDelete, onAddPoints }) {
  const [mode, setMode] = useState("preset");
  const [preset, setPreset] = useState(1);
  const [custom, setCustom] = useState("");

  const apply = () => {
    const amount = mode === "preset" ? Number(preset) : Number(custom || 0);
    if (!amount || isNaN(amount)) {
      alert("Valeur invalide");
      return;
    }
    onAddPoints(amount);
  };

  return (
    <motion.article className="team-card" layout>
      <div className="team-left">
        <div className="rank">#{rank}</div>
        <div className="meta">
          <div className="team-name">{team.name}</div>
          <div className="team-score">⭐ {team.score}</div>
        </div>
      </div>

      {/* LOGO SUPPRIMÉ — Rien ici */}

      <div className="controls">
        <div className="incr">
          <label>
            <input
              type="radio"
              checked={mode === "preset"}
              onChange={() => setMode("preset")}
            />
            Preset
          </label>

          <select value={preset} onChange={(e) => setPreset(e.target.value)}>
            <option value={1}>+1</option>
            <option value={5}>+5</option>
            <option value={10}>+10</option>
          </select>

          <label>
            <input
              type="radio"
              checked={mode === "custom"}
              onChange={() => setMode("custom")}
            />
            Custom
          </label>

          {mode === "custom" && (
            <input
              type="number"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="Ex: 42"
            />
          )}

          <button className="btn-score" onClick={apply}>
            Ajouter
          </button>
        </div>

        <div className="crud">
          <button className="btn-edit" onClick={onEdit}>Éditer</button>
          <button className="btn-delete" onClick={onDelete}>Supprimer</button>
        </div>
      </div>
    </motion.article>
  );
}
