import dotenv from "dotenv";
dotenv.config();

import http from "http";

import { Server } from "socket.io";
import app from "./app.js";
import connectDB from "./library/db.js";
// ✅ CONNECT DB HERE
await connectDB();

const server = http.createServer(app);

// socket
export const io = new Server(server, {
  cors: { origin: "*" }
});

export const userSocketMap = {};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId) userSocketMap[userId] = socket.id;

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

// start server
const port = process.env.PORT || 5001;

server.listen(port, () => {
  console.log("Server running on", port);
});