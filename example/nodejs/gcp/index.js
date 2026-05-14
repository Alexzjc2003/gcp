import { decode, encode, gcpCommand } from "./src/message.js";
import { Server } from "./src/server.js";
import { Client } from "./src/client.js";
import * as log from "./src/log.js";

export default class GCP {
  static encode = encode;
  static decode = decode;
  static gcpCommand = gcpCommand;
  static log = log;

  static Server = Server;
  static Client = Client;
}
