// backend-api/server.js

import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Base de datos simulada
let posts = [];

// Endpoint para obtener datos
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

// Endpoint VULNERABLE (Guarda el ataque sin limpiar)
app.post('/api/posts', (req, res) => {
  const { content } = req.body;
  posts.push({ id: Date.now(), content });
  res.status(201).json({ message: 'Guardado sin mirar' });
});

app.listen(3000, () => console.log('🔥 Backend running on http://localhost:3000'));