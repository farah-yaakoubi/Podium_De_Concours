import React, { useState } from "react";
import { motion } from "framer-motion";

export default function EditModal({ team, onClose, onSave }) {
  const [name, setName] = useState(team.name || "");

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="modal-card" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
        <h3>Éditer {team.name}</h3>

        <label>Nom</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button
            className="btn-primary"
            onClick={() => onSave({ name: name.trim() })}
          >
            Sauvegarder
          </button>

          <button className="btn-secondary" onClick={onClose}>Annuler</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
