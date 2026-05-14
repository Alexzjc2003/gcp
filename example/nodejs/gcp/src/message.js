export function gcpCommand(from, command_line, context) {
  return {
    timestamp: Date.parse(new Date()) / 1000,
    from: from,
    command: command_line,
    command_args: command_line.trim().split(/\s+/), // TODO: support string-literals
    context: context || "",
  };
}

export function decode(message) {
  const EOL = "\r\n";
  const lines = message.split(EOL, 5);

  return {
    timestamp: lines[0],
    from: lines[1],
    command: lines[2],
    command_args: lines[2].trim().split(/\s+/), // TODO: support string-literals
    context: lines[4],
  };
}

export function encode(msg) {
  const EOL = "\r\n";
  return [
    msg.timestamp || Date.parse(new Date()) / 1000,
    msg.from,
    msg.command,
    "",
    msg.context || "",
  ]
    .map((l) => `${l}${EOL}`)
    .join("");
}
