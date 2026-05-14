import GCP from "gcp";
import readline from "readline";

// GCP.log.useLogger({
//   log(level, msg, extra) {
//     printAsync(msg);
//   },
// });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "& ",
});
const client = new GCP.Client();
client.onCommand("ping", (cmd, args, msg) => {
  if (args?.[1] == "SERVER") {
    client.ws.send(GCP.encode(msg));
  } else {
    printAsync("Only support ping SERVER");
  }
});
client.onCommand("pong", (cmd, args, msg) => {
  printAsync(`Got pong from ${msg.from}`);
});
client.onCommand("result", (cmd, args, msg) => {
  printAsync(msg.context);
});
client.onCommand("list", (cmd, args, msg) => {
  client.ws.send(GCP.encode(msg));
});
client.onCommand("dm", (cmd, args, msg) => {
  // client.ws.send(GCP.encode())
  // TODO: support cli dm
});
client.connect();

rl.prompt();
rl.on("line", (input) => {
  if (input == "quit" || input == "exit") {
    client.ws.close();
    rl.close();
  } else {
    client.dispatchCommand(GCP.gcpCommand("ANONYMOUS", input));

    rl.prompt();
  }
});

function printAsync(msg) {
  const input = rl.line; // what user is typing
  const cursor = rl.cursor; // cursor position

  readline.clearLine(process.stdout, 0);
  readline.cursorTo(process.stdout, 0);

  console.log(msg);

  rl.prompt(true); // restore prompt
  rl.write(input); // restore typed text
  readline.cursorTo(process.stdout, rl.getPrompt().length + cursor);
}
