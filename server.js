const { PeerServer } = require('peer');
const express = require('express');
const app = express();

const PORT = process.env.PORT || 10000; // Render suele usar puertos altos

app.get('/', (req, res) => {
  res.send('✅ FusionChat PeerJS Server corriendo');
});

// Crear el servidor HTTP de Express
const server = app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});

// Vincular PeerServer al servidor de Express
const peerServer = PeerServer({
  path: '/peerjs',
  server: server, // ¡Importante!
  proxied: true
});

peerServer.on('connection', (client) => {
  console.log('Cliente conectado:', client.getId());
});
    
