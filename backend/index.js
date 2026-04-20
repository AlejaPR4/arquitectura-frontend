const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ============ DATOS MOCK ============
let procesos = [
  { id: 1, nombre: "Demanda laboral", estado: "Activo", abogado: "Juan García", juzgado: "Juzgado Civil No. 12", monto: "150000.50" },
  { id: 2, nombre: "Proceso de divorcio", estado: "Finalizado", abogado: "María López", juzgado: "Juzgado de Familia No. 5", monto: "350000.00" }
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