// backend/src/routes/teams.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/teamsController");

router.get("/", controller.getTeams);
router.post("/", controller.addTeam);
router.put("/:id", controller.updateTeam);
router.put("/:id/score", controller.updateScore);
router.delete("/:id", controller.deleteTeam);

module.exports = router;
