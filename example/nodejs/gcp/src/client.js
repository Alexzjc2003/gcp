import WebSocket from "ws";
import { encode, decode } from "./message.js";
import { log } from "./log.js";

export class Client {
  url;
  ws;
  handlers = {};

  constructor(url) {
    this.url = url || "localhost:16793";
  }

  connect() {
    this.ws = new WebSocket(`ws://${this.url}`);

    this.ws.on("open", () => {
      log("info", `Connected to gcp server ${this.url}.`);
    });

    this.ws.on("close", () => log("info", "Disconnected from server."));

    this.ws.on("message", (msg) => {
      log("info", "Got message.");

      // try to parse the message here, make handlers accept gcp message only.
      const message = decode(msg.toString());

      if (message.command_args && message.command_args[0]) {
        const handlers = this.handlers[message.command_args[0]];
        if (handlers && handlers.length)
          handlers.forEach((handler) => {
            handler(message.command, message.command_args, message);
          });
        else console.log("command not supported");
      }
    });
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
}
