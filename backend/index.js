const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Datos en memoria (siempre disponibles)
let procesos = [
  { id: 1, nombre: "Proceso 1", estado: "Activo", abogado: "Juan" },
  { id: 2, nombre: "Proceso 2", estado: "Finalizado", abogado: "Maria" }
];

// 🔹 GET ALL (IMPORTANTE: siempre responde)
app.get('/procesos', (req, res) => {
  console.log('GET /procesos'); // 👈 para verificar
  res.status(200).json(procesos);
});

// 🔹 GET BY ID
app.get('/procesos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const proceso = procesos.find(p => p.id === id);

  if (!proceso) {
    return res.status(404).json({ message: 'No encontrado' });
  }

  res.json(proceso);
});

// 🔹 POST
app.post('/procesos', (req, res) => {
  const nuevo = {
    id: Date.now(),
    ...req.body
  };

  procesos.push(nuevo);

  console.log('Proceso creado:', nuevo);

  res.status(201).json(nuevo);
});

// 🔥 ARRANQUE SEGURO
app.listen(3000, () => {
  console.log('🚀 API corriendo en http://localhost:3000');
});