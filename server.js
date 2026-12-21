const http = require("http");
const tls = require("tls");
const { WebSocketServer } = require("ws");

const SECRET_KEY = process.env.SECRET_KEY;
if (!SECRET_KEY || !SECRET_KEY.trim() || SECRET_KEY.trim() === "change-this-secret") {
  console.error("SECRET_KEY must be set to a non-placeholder value.");
  process.exit(1);
}
const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Mongo Tunnel Bridge is running\n");
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
  const targetHost = req.headers["x-target"];
  if (req.headers["x-secret"] !== SECRET_KEY || !targetHost) {
    return ws.close();
  }

  // Connect to Atlas using TLS with proper SNI (servername)
  const mongoSocket = tls.connect({
    host: targetHost,
    port: 27017,
    servername: targetHost
  });

  ws.on("message", (data) => mongoSocket.write(data));
  mongoSocket.on("data", (data) => ws.send(data));

  ws.on("close", () => mongoSocket.end());
  mongoSocket.on("close", () => ws.close());
  ws.on("error", () => mongoSocket.end());
  mongoSocket.on("error", () => ws.close());
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Bridge listening on port ${PORT}`);
});
