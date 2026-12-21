# Mongo Tunnel Bridge

A small WebSocket-to-TLS bridge for forwarding MongoDB traffic to a MongoDB-compatible host. The bridge accepts WebSocket connections and forwards their byte stream to the requested host on port `27017` using TLS with SNI.

## Requirements

- Node.js
- npm

## Run

```sh
npm install
SECRET_KEY="replace-with-a-long-random-secret" PORT=8080 npm start
```

Configure `SECRET_KEY` with a long, random value before starting the server. Startup fails if it is unset, blank or set to the old public placeholder `change-this-secret`. `PORT` defaults to `8080`.

## Connect

Open a WebSocket connection to the bridge and include these HTTP upgrade headers:

- `x-target`: MongoDB host name (without a port; the bridge uses port `27017`)
- `x-secret`: the configured `SECRET_KEY
For example, the bridge can be reached at `ws://<bridge-host>:8080/`. After connection, send and receive the MongoDB wire-protocol bytes over the WebSocket. The bridge connects to the target using TLS. Connections without a valid secret or target are closed.

The HTTP endpoint responds with `Mongo Tunnel Bridge is running` and can be used as a basic health check.

## Security

The bridge can connect to any host supplied in `x-target`; restrict network access to trusted clients and destinations. Do not expose it directly to the public internet. Use a TLS-terminating reverse proxy or another protected transport for client-to-bridge traffic, since the built-in HTTP/WebSocket server does not enable TLS. Keep the secret private and rotate it if exposed.
