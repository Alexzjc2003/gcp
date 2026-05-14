# Websocket-based GCP example in nodejs

## Introdution

This is a websocket-based implementation for GCP, written in nodejs.

## Run

```
$ npm run server # run server
$ npm run client # run client
```

## Impletation

This specific implementation weakens the difference between server and client. Just as in websocket, where the difference is just a server controls multiple sockets and a client controls only one, and they both care about sockets, we make both GCP client and server "message-driven". More interestingly, when resolving messages, we don't care where it comes from. That is to say, remote and local messages are passed to handlers equally.

> Honestly, I don't the consequences of such design. I just find it intereting. 