import type { NextApiRequest } from "next";
import type { NextApiResponseWithSocket } from "@/lib/socket";
import { initSocketServer } from "@/lib/socket";

export default function handler(req: NextApiRequest, res: NextApiResponseWithSocket) {
  if (res.socket.server.io) {
    res.end();
    return;
  }
  initSocketServer(res);
  res.end();
}
