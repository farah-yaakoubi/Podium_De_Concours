// backend/src/controllers/teamsController.js
const db = require("../db");

// helper: broadcast current teams
async function broadcast(req) {
  const io = req.app.get("socketio");
  const [rows] = await db.query("SELECT * FROM teams ORDER BY score DESC");
  io.emit("teams_update", rows);
}

// GET /api/teams
exports.getTeams = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM teams ORDER BY score DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
};

// POST /api/teams
exports.addTeam = async (req, res) => {
  try {
    const { name, score } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Name required" });
    }

    const [result] = await db.query(
      "INSERT INTO teams (name, score) VALUES (?, ?)",
      [name.trim(), Number(score) || 0]
    );

    await broadcast(req);
    res.status(201).json({
      id: result.insertId,
      name: name.trim(),
      score: Number(score) || 0
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB insert error" });
  }
};

// PUT /api/teams/:id
exports.updateTeam = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;

    await db.query(
      "UPDATE teams SET name = COALESCE(?, name) WHERE id = ?",
      [name || null, id]
    );

    await broadcast(req);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB update error" });
  }
};

// PUT /api/teams/:id/score
exports.updateScore = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { amount } = req.body;

    if (amount == null) {
      return res.status(400).json({ error: "Amount required" });
    }

    await db.query(
      "UPDATE teams SET score = score + ? WHERE id = ?",
      [Number(amount), id]
    );

    await broadcast(req);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB score error" });
  }
};

// DELETE /api/teams/:id
exports.deleteTeam = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await db.query("DELETE FROM teams WHERE id = ?", [id]);

    await broadcast(req);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB delete error" });
  }
};
