let io = null;

function initSocket(server) {
  const { Server } = require("socket.io");

  io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("🟢 Client connecté :", socket.id);
  });
}

function getIO() {
  if (!io) {
    throw new Error("Socket.io n'est pas initialisé !");
  }
  return io;
}

module.exports = { initSocket, getIO };
