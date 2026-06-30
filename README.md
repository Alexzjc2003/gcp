# Game Communcation Protocol

## Definition

**G**ame **C**ommunication **P**rotocol, or GCP, is an application protocol for c-s architecture. The main goal for this protocol is to define a series of game actions, or more precisely, a series of messages for actions that inevitably involving c-s communications.
A typical use case could be the implementation for a board game. Board games usually involves thousands of user interactions. (Actually, games should just be made up of the interactions of players.) In such cases, gcp helps define a format for committing the user's game action as a message.

```
1771476740
@zjc
dm @alex

What's ur identity?
```

> Above shows an example of a dm message/action from @zjc (, which is a named/non-anonymous player) to @alex. The format spec will be introduced in the following chapter.

## Format

```
MESSAGE :=
    TIMESTAMP EOL
    SENDER EOL
    COMMAND [ARGS] EOL
    EOL
    CONTEXT EOL
```

The _EOL_ should be "\r\n" for compatibility.

### Timestamp

The timestamp is the time the cli/srv send the message. A message is **in-time** if

```
time_rcv - time_snd <= IN_TIME_MAX
```

otherwise, **out-of-date**.

> The IN_TIME_MAX macro is const defined by the server. Whether a message is in-time or out-of-date does not affect GCP itself, but GCP declares it for convenience.

### Sender

```
SENDER :=
    SERVER |
    ANONYMOUS |
    & player_id |
    @ player_name |
```

Each player in GCP should be given a uuid, marked as player_id. There are 2 ways in GCP to distiguish a player, one by player_id mentioned above, the other by player_name. Note that it is the server's duty to check for the rule for a player_name being unique/existing, but GCP forces player_id to be uuid.

### Command

Command indicates the main purpose for this message, for example, client may send this message to server for the execution of the command.
GCP defines some basic commands that are supposed to be implemented on every GCP server.

#### Built-in commands

##### Server should accept

- `help`

  ask for help on possible commands

- `ping`

  ping to a server for test, server should answer `pong`. can be used as heartbeat message

- `list [objs]`

  show list of certain things

- `dm <player>`

  send direct message to another player

- `name <name>`

  name urself

##### Server would respond

- `result <success|error|info>`

  server result for any command/request sent by the client

#### Notice

It's recommended to put the payload in the message section rather than in args.

### Communication & Implementation

Though c-s architecture GCP was designed for, GCP does not force the actual way or implementation. Inside the repo is a websocket-based implementation of `nodejs`, taking a really interesting design, that weakens the difference between server and client. 