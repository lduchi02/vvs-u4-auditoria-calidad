'use strict';

/**
 * Errores del dominio. La CLI los traduce a mensajes y códigos de salida;
 * cualquier otro error se considera inesperado.
 */
class ErrorValidacion extends Error {
  constructor(mensaje, campo) {
    super(mensaje);
    this.name = 'ErrorValidacion';
    this.campo = campo;
  }
}

class ErrorNoEncontrado extends Error {
  constructor(id) {
    super(`No existe una tarea con id ${id}`);
    this.name = 'ErrorNoEncontrado';
    this.id = id;
  }
}

class ErrorPersistencia extends Error {
  constructor(mensaje, causa) {
    super(mensaje);
    this.name = 'ErrorPersistencia';
    this.cause = causa;
  }
}

module.exports = { ErrorValidacion, ErrorNoEncontrado, ErrorPersistencia };
