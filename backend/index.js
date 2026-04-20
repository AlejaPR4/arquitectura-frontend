const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ============ DATOS MOCK ============
let procesos = [
  { 
    id: 1, 
    nombre: "Demanda laboral", 
    estado: "Activo", 
    abogado: "Juan García", 
    juzgado: "Juzgado Civil No. 12", 
    monto: "150000.50",
    etapas: [
      { id: 1, procesoId: 1, nombre: "Presentación", observaciones: "Demanda presentada ante el juzgado", fechaInicial: "2024-01-15", fechaCierre: "2024-01-20" },
      { id: 2, procesoId: 1, nombre: "Admisión", observaciones: "Juzgado admite la demanda", fechaInicial: "2024-01-21", fechaCierre: "2024-02-10" }
    ],
    gastos: [
      { id: 1, procesoId: 1, tipo: "Honorarios abogado", fechaGasto: "2024-01-15", valor: 5000, realizadoPor: "Despacho Legal" },
      { id: 2, procesoId: 1, tipo: "Tasas judiciales", fechaGasto: "2024-01-16", valor: 2500, realizadoPor: "Juzgado Civil" }
    ],
    embargos: [
      { id: 1, procesoId: 1, tipoBien: "Vehículo", valorBien: 25000000, fechaEmbargo: "2024-03-01", descripcion: "Toyota Corolla modelo 2020" }
    ]
  },
  { 
    id: 2, 
    nombre: "Proceso de divorcio", 
    estado: "Finalizado", 
    abogado: "María López", 
    juzgado: "Juzgado de Familia No. 5", 
    monto: "350000.00",
    etapas: [
      { id: 3, procesoId: 2, nombre: "Demanda", observaciones: "Se presenta demanda de divorcio", fechaInicial: "2023-06-01", fechaCierre: "2023-06-15" },
      { id: 4, procesoId: 2, nombre: "Sentencia", observaciones: "Sentencia de divorcio dictada", fechaInicial: "2024-01-10", fechaCierre: "2024-01-15" }
    ],
    gastos: [
      { id: 3, procesoId: 2, tipo: "Honorarios abogado", fechaGasto: "2023-06-01", valor: 8000, realizadoPor: "Despacho Legal López" },
      { id: 4, procesoId: 2, tipo: "Peritajes", fechaGasto: "2023-08-20", valor: 3500, realizadoPor: "Perito Independiente" }
    ],
    embargos: []
  }
];

// ============ UTILIDADES DE VALIDACIÓN ============

/**
 * Valida que un proceso tenga los campos requeridos
 * @param {Object} data - Datos del proceso a validar
 * @returns {Object} { válido: boolean, mensaje: string }
 */
function validarProceso(data) {
  // Validar campos requeridos
  if (!data.nombre || typeof data.nombre !== 'string' || data.nombre.trim().length === 0) {
    return { válido: false, mensaje: 'El campo "nombre" es requerido y debe ser texto no vacío' };
  }

  if (!data.estado || typeof data.estado !== 'string' || data.estado.trim().length === 0) {
    return { válido: false, mensaje: 'El campo "estado" es requerido y debe ser texto no vacío' };
  }

  if (!data.abogado || typeof data.abogado !== 'string' || data.abogado.trim().length === 0) {
    return { válido: false, mensaje: 'El campo "abogado" es requerido y debe ser texto no vacío' };
  }

  // Validar campos opcionales si se proporcionan
  if (data.juzgado && typeof data.juzgado !== 'string') {
    return { válido: false, mensaje: 'El campo "juzgado" debe ser texto' };
  }

  if (data.monto && typeof data.monto !== 'string') {
    return { válido: false, mensaje: 'El campo "monto" debe ser texto (números con decimales)' };
  }

  // Validar formato de monto si se proporciona
  if (data.monto && !/^\d+(\.\d{1,2})?$/.test(data.monto)) {
    return { válido: false, mensaje: 'El campo "monto" debe ser un número válido (ej: 1500.50)' };
  }

  return { válido: true };
}

// ============ GET /procesos ============
/**
 * Obtiene la lista completa de procesos
 * @returns {Array} Array de procesos
 */
app.get('/procesos', (req, res) => {
  console.log('[GET] /procesos - Listado de procesos');
  res.status(200).json(procesos);
});

// ============ GET /procesos/:id ============
/**
 * Obtiene un proceso específico por ID
 * @param {number} id - ID del proceso
 * @returns {Object} Proceso encontrado o error 404
 */
app.get('/procesos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // Validar que el ID sea un número válido
  if (isNaN(id)) {
    console.log(`[GET] /procesos/:id - ID inválido: ${req.params.id}`);
    return res.status(400).json({ 
      error: 'El ID debe ser un número válido',
      recibiido: req.params.id
    });
  }

  const proceso = procesos.find(p => p.id === id);

  if (!proceso) {
    console.log(`[GET] /procesos/:id - Proceso no encontrado. ID: ${id}`);
    return res.status(404).json({ 
      error: 'Proceso no encontrado',
      id: id
    });
  }

  console.log(`[GET] /procesos/:id - Proceso encontrado. ID: ${id}`);
  res.status(200).json(proceso);
});

// ============ POST /procesos ============
/**
 * Crea un nuevo proceso
 * @body {Object} Datos del nuevo proceso (nombre, estado, abogado, juzgado, monto)
 * @returns {Object} Proceso creado con ID generado (201) o error de validación (400)
 */
app.post('/procesos', (req, res) => {
  console.log('[POST] /procesos - Nuevo proceso');
  console.log('Datos recibidos:', req.body);

  // Validar datos
  const validacion = validarProceso(req.body);
  if (!validacion.válido) {
    console.log(`[POST] /procesos - Validación fallida: ${validacion.mensaje}`);
    return res.status(400).json({ 
      error: 'Validación fallida',
      mensaje: validacion.mensaje
    });
  }

  // Crear nuevo proceso
  const nuevoId = Math.max(...procesos.map(p => p.id), 0) + 1;
  const nuevoProceso = {
    id: nuevoId,
    nombre: req.body.nombre.trim(),
    estado: req.body.estado.trim(),
    abogado: req.body.abogado.trim(),
    juzgado: req.body.juzgado ? req.body.juzgado.trim() : '',
    monto: req.body.monto ? req.body.monto.trim() : '0.00'
  };

  procesos.push(nuevoProceso);

  console.log('[POST] /procesos - Proceso creado exitosamente');
  console.log('Nuevo proceso:', nuevoProceso);

  res.status(201).json(nuevoProceso);
});

// ============ PUT /procesos/:id ============
/**
 * Actualiza un proceso existente
 * @param {number} id - ID del proceso
 * @body {Object} Datos actualizados (nombre, estado, abogado, juzgado, monto)
 * @returns {Object} Proceso actualizado (200), error 404 si no existe, o error 400 por validación
 */
app.put('/procesos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // Validar que el ID sea un número válido
  if (isNaN(id)) {
    console.log(`[PUT] /procesos/:id - ID inválido: ${req.params.id}`);
    return res.status(400).json({ 
      error: 'El ID debe ser un número válido',
      recibido: req.params.id
    });
  }

  console.log(`[PUT] /procesos/:id - Actualizar proceso. ID: ${id}`);
  console.log('Datos recibidos:', req.body);

  // Buscar el proceso
  const procesoIndex = procesos.findIndex(p => p.id === id);
  if (procesoIndex === -1) {
    console.log(`[PUT] /procesos/:id - Proceso no encontrado. ID: ${id}`);
    return res.status(404).json({ 
      error: 'Proceso no encontrado',
      id: id
    });
  }

  // Validar datos
  const validacion = validarProceso(req.body);
  if (!validacion.válido) {
    console.log(`[PUT] /procesos/:id - Validación fallida: ${validacion.mensaje}`);
    return res.status(400).json({ 
      error: 'Validación fallida',
      mensaje: validacion.mensaje
    });
  }

  // Actualizar proceso
  procesos[procesoIndex] = {
    id: id,
    nombre: req.body.nombre.trim(),
    estado: req.body.estado.trim(),
    abogado: req.body.abogado.trim(),
    juzgado: req.body.juzgado ? req.body.juzgado.trim() : procesos[procesoIndex].juzgado,
    monto: req.body.monto ? req.body.monto.trim() : procesos[procesoIndex].monto
  };

  console.log('[PUT] /procesos/:id - Proceso actualizado exitosamente');
  console.log('Proceso actualizado:', procesos[procesoIndex]);

  res.status(200).json(procesos[procesoIndex]);
});

// ============ DELETE /procesos/:id ============
/**
 * Elimina un proceso existente
 * @param {number} id - ID del proceso
 * @returns {Object} Proceso eliminado (200), o error 404 si no existe
 */
app.delete('/procesos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // Validar que el ID sea un número válido
  if (isNaN(id)) {
    console.log(`[DELETE] /procesos/:id - ID inválido: ${req.params.id}`);
    return res.status(400).json({ 
      error: 'El ID debe ser un número válido',
      recibido: req.params.id
    });
  }

  console.log(`[DELETE] /procesos/:id - Eliminar proceso. ID: ${id}`);

  // Buscar el proceso
  const procesoIndex = procesos.findIndex(p => p.id === id);
  if (procesoIndex === -1) {
    console.log(`[DELETE] /procesos/:id - Proceso no encontrado. ID: ${id}`);
    return res.status(404).json({ 
      error: 'Proceso no encontrado',
      id: id
    });
  }

  // Eliminar proceso
  const procesoEliminado = procesos.splice(procesoIndex, 1)[0];

  console.log('[DELETE] /procesos/:id - Proceso eliminado exitosamente');
  console.log('Proceso eliminado:', procesoEliminado);

  res.status(200).json({ 
    mensaje: 'Proceso eliminado exitosamente',
    proceso: procesoEliminado
  });
});

// ============ ENDPOINTS PARA ETAPAS ============

/**
 * POST /procesos/:id/etapas - Crea una nueva etapa para un proceso
 */
app.post('/procesos/:id/etapas', (req, res) => {
  const procesoId = parseInt(req.params.id);
  const proceso = procesos.find(p => p.id === procesoId);
  
  if (!proceso) {
    return res.status(404).json({ error: 'Proceso no encontrado' });
  }

  if (!proceso.etapas) proceso.etapas = [];
  
  const nueva = {
    id: Math.max(...proceso.etapas.map(e => e.id || 0), 0) + 1,
    procesoId: procesoId,
    nombre: req.body.nombre,
    observaciones: req.body.observaciones,
    fechaInicial: req.body.fechaInicial,
    fechaCierre: req.body.fechaCierre
  };
  
  proceso.etapas.push(nueva);
  res.status(201).json(nueva);
});

/**
 * DELETE /procesos/:procesoId/etapas/:etapaId - Elimina una etapa
 */
app.delete('/procesos/:procesoId/etapas/:etapaId', (req, res) => {
  const procesoId = parseInt(req.params.procesoId);
  const etapaId = parseInt(req.params.etapaId);
  
  const proceso = procesos.find(p => p.id === procesoId);
  if (!proceso || !proceso.etapas) {
    return res.status(404).json({ error: 'Proceso no encontrado' });
  }
  
  const index = proceso.etapas.findIndex(e => e.id === etapaId);
  if (index === -1) {
    return res.status(404).json({ error: 'Etapa no encontrada' });
  }
  
  const etapaEliminada = proceso.etapas.splice(index, 1)[0];
  res.status(200).json({ mensaje: 'Etapa eliminada', etapa: etapaEliminada });
});

// ============ ENDPOINTS PARA GASTOS ============

/**
 * POST /procesos/:id/gastos - Crea un nuevo gasto para un proceso
 */
app.post('/procesos/:id/gastos', (req, res) => {
  const procesoId = parseInt(req.params.id);
  const proceso = procesos.find(p => p.id === procesoId);
  
  if (!proceso) {
    return res.status(404).json({ error: 'Proceso no encontrado' });
  }

  if (!proceso.gastos) proceso.gastos = [];
  
  const nuevo = {
    id: Math.max(...proceso.gastos.map(g => g.id || 0), 0) + 1,
    procesoId: procesoId,
    tipo: req.body.tipo,
    fechaGasto: req.body.fechaGasto,
    valor: parseFloat(req.body.valor),
    realizadoPor: req.body.realizadoPor
  };
  
  proceso.gastos.push(nuevo);
  res.status(201).json(nuevo);
});

/**
 * DELETE /procesos/:procesoId/gastos/:gastoId - Elimina un gasto
 */
app.delete('/procesos/:procesoId/gastos/:gastoId', (req, res) => {
  const procesoId = parseInt(req.params.procesoId);
  const gastoId = parseInt(req.params.gastoId);
  
  const proceso = procesos.find(p => p.id === procesoId);
  if (!proceso || !proceso.gastos) {
    return res.status(404).json({ error: 'Proceso no encontrado' });
  }
  
  const index = proceso.gastos.findIndex(g => g.id === gastoId);
  if (index === -1) {
    return res.status(404).json({ error: 'Gasto no encontrado' });
  }
  
  const gastoEliminado = proceso.gastos.splice(index, 1)[0];
  res.status(200).json({ mensaje: 'Gasto eliminado', gasto: gastoEliminado });
});

// ============ ENDPOINTS PARA EMBARGOS ============

/**
 * POST /procesos/:id/embargos - Crea un nuevo embargo para un proceso
 */
app.post('/procesos/:id/embargos', (req, res) => {
  const procesoId = parseInt(req.params.id);
  const proceso = procesos.find(p => p.id === procesoId);
  
  if (!proceso) {
    return res.status(404).json({ error: 'Proceso no encontrado' });
  }

  if (!proceso.embargos) proceso.embargos = [];
  
  const nuevo = {
    id: Math.max(...proceso.embargos.map(e => e.id || 0), 0) + 1,
    procesoId: procesoId,
    tipoBien: req.body.tipoBien,
    valorBien: parseFloat(req.body.valorBien),
    fechaEmbargo: req.body.fechaEmbargo,
    descripcion: req.body.descripcion
  };
  
  proceso.embargos.push(nuevo);
  res.status(201).json(nuevo);
});

/**
 * DELETE /procesos/:procesoId/embargos/:embargoId - Elimina un embargo
 */
app.delete('/procesos/:procesoId/embargos/:embargoId', (req, res) => {
  const procesoId = parseInt(req.params.procesoId);
  const embargoId = parseInt(req.params.embargoId);
  
  const proceso = procesos.find(p => p.id === procesoId);
  if (!proceso || !proceso.embargos) {
    return res.status(404).json({ error: 'Proceso no encontrado' });
  }
  
  const index = proceso.embargos.findIndex(e => e.id === embargoId);
  if (index === -1) {
    return res.status(404).json({ error: 'Embargo no encontrado' });
  }
  
  const embargoEliminado = proceso.embargos.splice(index, 1)[0];
  res.status(200).json({ mensaje: 'Embargo eliminado', embargo: embargoEliminado });
});

// ============ MANEJO DE ERRORES ============

// Ruta 404 - Endpoint no encontrado
app.use((req, res) => {
  console.log(`[${req.method}] ${req.path} - Endpoint no encontrado`);
  res.status(404).json({ 
    error: 'Endpoint no encontrado',
    método: req.method,
    ruta: req.path
  });
});

// ============ INICIAR SERVIDOR ============

const PORT = 3000;
app.listen(PORT, () => {
  console.log('═══════════════════════════════════════');
  console.log('   API MOCK - Sistema Legal');
  console.log('═══════════════════════════════════════');
  console.log(`✓ Servidor corriendo en http://localhost:${PORT}`);
  console.log('');
  console.log('Endpoints disponibles:');
  console.log('  GET    /procesos        - Listar todos los procesos');
  console.log('  GET    /procesos/:id    - Obtener un proceso específico');
  console.log('  POST   /procesos        - Crear un nuevo proceso');
  console.log('  PUT    /procesos/:id    - Actualizar un proceso existente');
  console.log('  DELETE /procesos/:id    - Eliminar un proceso');
  console.log('');
  console.log('═══════════════════════════════════════');
});