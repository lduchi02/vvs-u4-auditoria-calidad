'use strict';

const { ErrorValidacion } = require('./errores');

const ESTADOS = Object.freeze(['pendiente', 'en_progreso', 'completada']);
const PRIORIDADES = Object.freeze(['baja', 'media', 'alta']);
const TITULO_MIN = 3;
const TITULO_MAX = 100;
const DESCRIPCION_MAX = 500;

function validarTitulo(titulo) {
  if (typeof titulo !== 'string') {
    throw new ErrorValidacion('El título es obligatorio y debe ser un texto', 'titulo');
  }
  const limpio = titulo.trim();
  if (limpio.length < TITULO_MIN || limpio.length > TITULO_MAX) {
    throw new ErrorValidacion(
      `El título debe tener entre ${TITULO_MIN} y ${TITULO_MAX} caracteres`,
      'titulo'
    );
  }
  return limpio;
}

function validarDescripcion(descripcion) {
  if (descripcion === undefined || descripcion === null) return '';
  if (typeof descripcion !== 'string') {
    throw new ErrorValidacion('La descripción debe ser un texto', 'descripcion');
  }
  const limpia = descripcion.trim();
  if (limpia.length > DESCRIPCION_MAX) {
    throw new ErrorValidacion(
      `La descripción no puede superar ${DESCRIPCION_MAX} caracteres`,
      'descripcion'
    );
  }
  return limpia;
}

function validarPrioridad(prioridad) {
  if (prioridad === undefined) return 'media';
  if (!PRIORIDADES.includes(prioridad)) {
    throw new ErrorValidacion(
      `Prioridad no válida. Valores permitidos: ${PRIORIDADES.join(', ')}`,
      'prioridad'
    );
  }
  return prioridad;
}

function validarEstado(estado) {
  if (!ESTADOS.includes(estado)) {
    throw new ErrorValidacion(
      `Estado no válido. Valores permitidos: ${ESTADOS.join(', ')}`,
      'estado'
    );
  }
  return estado;
}

/** Acepta enteros positivos o su representación en texto (argumentos de la CLI). */
function validarId(id) {
  const valor = typeof id === 'string' && /^\d+$/.test(id.trim()) ? Number(id) : id;
  if (!Number.isInteger(valor) || valor < 1) {
    throw new ErrorValidacion('El id debe ser un número entero positivo', 'id');
  }
  return valor;
}

module.exports = {
  ESTADOS,
  PRIORIDADES,
  TITULO_MIN,
  TITULO_MAX,
  DESCRIPCION_MAX,
  validarTitulo,
  validarDescripcion,
  validarPrioridad,
  validarEstado,
  validarId,
};
