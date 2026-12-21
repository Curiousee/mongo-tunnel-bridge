# Mongo Tunnel Bridge

A WebSocket-to-TLS bridge that forwards MongoDB wire-protocol traffic to a host on port `27017`.

## Run

Requires Node.js and npm.

```sh
npm install
SECRET_KEY="<long-random-secret>" PORT=8080 npm start
```

Set `SECRET_KEY` before starting. The server exits if it is missing, blank, or set to the old public placeholder `change-this-secret`. `PORT` defaults to `8080`.

## Connect

Connect to `ws://<bridge-host>:8080/` with upgrade headers `x-target: <MongoDB-hostname>` and `x-secret: <SECRET_KEY>`. The target host is contacted over TLS on port `27017`. The HTTP endpoint returns `Mongo Tunnel Bridge is running` for a basic health check.

## Security

The bridge accepts any target hostname from `x-target`; restrict access to trusted clients and destinations. The built-in server does not encrypt client-to-bridge traffic, so use a protected network or TLS-terminating reverse proxy. Keep the secret private and rotate it if exposed.
