import GCP from "gcp";
import iq from "inspirational-quotes";

GCP.log.defaultLogger();
const server = new GCP.Server();

server.onCommand("ping", (cmd, args, msg) => {
  if (args && args[1] && args[1] == "SERVER")
    server.dispatchCommand(
      GCP.gcpCommand("SERVER", `pong &${msg.player.uuid}`),
    );

  // TODO: support ping players
});

server.onCommand("pong", (cmd, args, msg) => {
  if (args && args[1]) {
    const player = server.getPlayer(args[1]);
    if (player) {
      server.sockets[player.uuid].socket.send(GCP.encode(msg));
    }
  }
});

server.onCommand("list", (cmd, args, msg) => {
  const quote = iq.getQuote();

  server.sockets[msg.player.uuid].socket.send(
    GCP.encode(
      GCP.gcpCommand(
        "SERVER",
        "result info",
        `
GCP websocket implemention
usage:
    ping <target> 
      - test connection, will return pong
    list
      - show this message

"${quote.text}"
      -- ${quote.author}
      `,
      ),
    ),
  );
});

server.onCommand("dm", (cmd, args, msg) => {
  if (args[1]) {
    const target = server.getPlayer(args[1]);

    if (target) {
      server.sockets[target.uuid].socket.send(
        GCP.encode(
          GCP.gcpCommand("SERVER", "result info", `Got dm.\n\n${msg.context}`),
        ),
      ); // TODO: show where the msg is from
      server.sockets[msg.player.uuid].socket.send(
        GCP.encode(GCP.gcpCommand("SERVER", "result info", "DM sent.")),
      );
      return;
    }
  }

  server.sockets[msg.player.uuid].socket.send(
    GCP.encode(GCP.gcpCommand("SERVER", "result error", "Bad syntax for dm.")),
  );
});

server.start();
