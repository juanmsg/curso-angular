const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Almacenamiento en memoria
const destinosEnMemoria = [
  { id: 1, nombre: 'Bariloche', imagenUrl: 'https://picsum.photos/seed/bariloche/600/400', votos: 0 },
  { id: 2, nombre: 'Buenos Aires', imagenUrl: 'https://picsum.photos/seed/buenosaires/600/400', votos: 0 },
  { id: 3, nombre: 'Barcelona', imagenUrl: 'https://picsum.photos/seed/barcelona/600/400', votos: 0 },
  { id: 4, nombre: 'Lima', imagenUrl: 'https://picsum.photos/seed/lima/600/400', votos: 0 }
];

let siguienteId = 5;

// GET: devolver destinos en formato JSON
app.get('/api/destinos', (req, res) => {
  res.json(destinosEnMemoria);
});

// POST: recibir un destino desde Angular y guardarlo en memoria
app.post('/api/destinos', (req, res) => {
  const { nombre, imagenUrl, votos } = req.body || {};

  if (!nombre || !imagenUrl) {
    return res.status(400).json({ error: 'Los campos nombre e imagenUrl son obligatorios.' });
  }

  const nuevoDestino = {
    id: siguienteId++,
    nombre: String(nombre).trim(),
    imagenUrl: String(imagenUrl).trim(),
    votos: typeof votos === 'number' ? votos : 0
  };

  destinosEnMemoria.push(nuevoDestino);
  return res.status(201).json(nuevoDestino);
});

app.listen(PORT, () => {
  console.log(`API Express en memoria escuchando en http://localhost:${PORT}/api/destinos`);
});
