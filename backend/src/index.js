// backend/src/index.js
const express = require("express");
const cors = require("cors");
const http = require("http");
require("dotenv").config();

const teamsRoutes = require("./routes/teams");

const app = express();
app.use(cors());
app.use(express.json());

// mount API
app.use("/api/teams", teamsRoutes);

const server = http.createServer(app);
const { Server } = require("socket.io");

// socket.io v4
const io = new Server(server, { cors: { origin: "*" } });
app.set("socketio", io);

io.on("connection", (socket) => {
  console.log("🟢 Socket connected:", socket.id);
  socket.on("disconnect", () => console.log("🔴 Socket disconnected:", socket.id));
});

// start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`🚀 Backend listening on http://localhost:${PORT}`));
