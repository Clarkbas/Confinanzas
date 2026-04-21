// server.js 
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// IMPORTANTE: Servir archivos estáticos CORRECTAMENTE
app.use(express.static(path.join(__dirname, 'public'))); // Carpeta 'public'

// Fallback para servir index.html en todas las rutas (Express 5 compatible)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rutas API
app.get('/api/ping', (req, res) => {
  res.json({ ok: true, mensaje: 'Backend funcionando' });
});

app.post('/api/contacto', (req, res) => {
  console.log('📧 Contacto recibido:', req.body);
  res.json({ ok: true, mensaje: 'Contacto guardado en servidor' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor en http://localhost:${PORT}`);
});
