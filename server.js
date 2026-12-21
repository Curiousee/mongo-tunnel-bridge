const net = require('net');
const { WebSocketServer } = require('ws');

const SECRET_KEY = process.env.SECRET_KEY || 'change-this-secret';
const wss = new WebSocketServer({ port: process.env.PORT || 8080 });

wss.on('connection', (ws, req) => {
  const targetHost = req.headers['x-target'];
  if (req.headers['x-secret'] !== SECRET_KEY || !targetHost) {
    return ws.close();
  }

  const tcp = net.connect(27017, targetHost);

  ws.on('message', (data) => tcp.write(data));
  tcp.on('data', (data) => ws.send(data));

  ws.on('close', () => tcp.end());
  tcp.on('close', () => ws.close());
  tcp.on('error', () => ws.close());
  ws.on('error', () => tcp.end());
});
