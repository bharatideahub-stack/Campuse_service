import { Server as NetServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import type { NextApiResponse } from "next";

export type NextApiResponseWithSocket = NextApiResponse & {
  socket: {
    server: NetServer & {
      io?: SocketIOServer;
    };
  };
};

export function initSocketServer(res: NextApiResponseWithSocket): SocketIOServer {
  if (!res.socket.server.io) {
    const io = new SocketIOServer(res.socket.server, {
      path: "/api/socket",
      addTrailingSlash: false,
      cors: {
        origin: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
        methods: ["GET", "POST"],
      },
    });

    io.on("connection", (socket) => {
      console.log("Socket connected:", socket.id);

      // Join a room for a specific order
      socket.on("join-order", (orderId: string) => {
        socket.join(`order:${orderId}`);
        console.log(`Socket ${socket.id} joined order:${orderId}`);
      });

      // Join a room for browsing requests (provider feed)
      socket.on("join-feed", () => {
        socket.join("feed");
      });

      // New chat message
      socket.on("send-message", (data: { orderId: string; message: object }) => {
        io.to(`order:${data.orderId}`).emit("new-message", data.message);
      });

      // New bid placed
      socket.on("new-bid", (data: { requestId: string; bid: object }) => {
        io.to(`request:${data.requestId}`).emit("bid-update", data.bid);
        io.to("feed").emit("request-updated", { requestId: data.requestId });
      });

      // Join a specific request room for live bidding
      socket.on("join-request", (requestId: string) => {
        socket.join(`request:${requestId}`);
      });

      // Order status change
      socket.on("update-order-status", (data: { orderId: string; status: string; customerId: string }) => {
        io.to(`order:${data.orderId}`).emit("order-status-changed", data);
      });

      // New request broadcast to all online providers
      socket.on("new-request", (request: object) => {
        io.to("feed").emit("request-added", request);
      });

      socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
      });
    });

    res.socket.server.io = io;
  }
  return res.socket.server.io;
}
