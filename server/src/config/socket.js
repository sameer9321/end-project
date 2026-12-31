import { Server } from "socket.io";
import jwt from "jsonwebtoken";

let ioInstance = null;

export const initSocket = (httpServer) => {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    },
  });

  ioInstance.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Unauthorized"));
    try {
      socket.user = jwt.verify(token, process.env.JWT_SECRET);
      return next();
    } catch {
      return next(new Error("Invalid token"));
    }
  });

  ioInstance.on("connection", (socket) => {
    socket.on("join_room", (roomId) => socket.join(roomId));
    socket.on("leave_room", (roomId) => socket.leave(roomId));
  });

  return ioInstance;
};

export const getIO = () => ioInstance;
