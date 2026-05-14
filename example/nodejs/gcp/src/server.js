import { WebSocketServer } from "ws";
import { decode, encode, gcpCommand } from "./message.js";
import { log } from "./log.js";

export class Server {
  wss;
  port;
  sockets = {};
  handlers = {};
  players = {};

  constructor(port) {
    this.port = port || 16793; // "gcp"_b32 in _b10
  }

  start() {
    this.wss = new WebSocketServer({ port: this.port });
    this.wss.on("connection", (ws) => {
      const uuid = crypto.randomUUID();
      this.sockets[uuid] = {
        socket: ws,
        uuid: uuid,
      };

      log("info", "New connection.", uuid);

      this.players[uuid] = { uuid: uuid };

      ws.on("close", () => {
        log("info", "Connection closed.", uuid);
        delete this.sockets[uuid];
        delete this.players[uuid];
      });

      ws.on("message", (msg) => {
        log("info", `Got message.`, uuid);

        // try to parse the message here, make handlers accept gcp message only.
        const message = decode(msg.toString());
        message.player = this.players[uuid];

        if (message.command_args && message.command_args[0]) {
          const handlers = this.handlers[message.command_args[0]];
          if (handlers && handlers.length)
            handlers.forEach((handler) => {
              handler(message.command, message.command_args, message);
            });
          else ws.send(encode(gcpCommand("SERVER", "result error")));
        }
      });
    });

    log("info", `GCP server listening on port ${this.port}`);
  }

  onCommand(command, handler) {
    if (!this.handlers[command]) this.handlers[command] = [];
    this.handlers[command].push(handler);
  }

  dispatchCommand(message) {
    const handlers = this.handlers[message.command_args[0]];
    if (handlers && handlers.length)
      handlers.forEach((handler) => {
        handler(message.command, message.command_args, message);
      });
    else log("warning", `No handler for command(${message.command_args[0]}).`);
  }

  getPlayer(player) {
    if (player.startsWith("&")) {
      const uuid = player.substr(1);
      return this.players[uuid];
    }

    if (player.startsWith("@")) {
      return this.players.filter((p) => p.name == player.substr(1))?.[0];
    }
  }
}
