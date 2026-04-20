const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let procesos = [
  { id: 1, nombre: "Proceso 1", estado: "Activo", abogado: "Juan", juzgado: "Numero 12", monto: "150.345" },
  { id: 2, nombre: "Proceso 2", estado: "Finalizado", abogado: "Maria", juzgado: "Numero 125", monto: "356.345"  }
];

app.get('/procesos', (req, res) => {
  console.log('GET /procesos');
  res.status(200).json(procesos);
});

app.get('/procesos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const proceso = procesos.find(p => p.id === id);

  if (!proceso) {
    return res.status(404).json({ message: 'No encontrado' });
  }

  res.json(proceso);
});

app.post('/procesos', (req, res) => {
  const nuevo = {
    id: Date.now(),
    ...req.body
  };

  procesos.push(nuevo);

  console.log('Proceso creado:', nuevo);

  res.status(201).json(nuevo);
});

app.listen(3000, () => {
  console.log('API corriendo en http://localhost:3000');
});