const { PeerServer } = require('peer');
const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('✅ FusionChat PeerJS Server corriendo');
});

const PORT = process.env.PORT || 9000;

const peerServer = PeerServer({
  port: PORT,
  path: '/peerjs',
  proxied: true,
  allow_discovery: false,
});

peerServer.on('connection', (client) => {
  console.log('Cliente conectado:', client.getId());
});

peerServer.on('disconnect', (client) => {
  console.log('Cliente desconectado:', client.getId());
});

console.log(`PeerJS Server corriendo en puerto ${PORT}`);
