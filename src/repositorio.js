'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { ErrorPersistencia } = require('./errores');
const { ESTADOS } = require('./validacion');

const datosVacios = () => ({ version: 1, siguienteId: 1, tareas: [] });

function esTareaValida(t) {
  return (
    t !== null &&
    typeof t === 'object' &&
    Number.isInteger(t.id) &&
    t.id > 0 &&
    typeof t.titulo === 'string' &&
    ESTADOS.includes(t.estado)
  );
}

function esEstructuraValida(datos) {
  return (
    datos !== null &&
    typeof datos === 'object' &&
    Array.isArray(datos.tareas) &&
    datos.tareas.every(esTareaValida)
  );
}

/** Garantiza un siguienteId mayor que cualquier id existente (archivos antiguos no lo traen). */
function normalizar(datos) {
  const maximo = datos.tareas.reduce((max, t) => Math.max(max, t.id), 0);
  const siguienteId =
    Number.isInteger(datos.siguienteId) && datos.siguienteId > maximo
      ? datos.siguienteId
      : maximo + 1;
  return { version: 1, siguienteId, tareas: datos.tareas };
}

const marcaTiempo = () => new Date().toISOString().replace(/[:.]/g, '-');

/**
 * Persistencia en un archivo JSON.
 * - Archivo inexistente: se trabaja con una lista vacía y se crea al guardar.
 * - Archivo dañado: se conserva una copia (.corrupto-<fecha>) y se continúa con una lista vacía.
 * - Escritura atómica: se escribe un temporal y luego se renombra.
 */
class RepositorioJSON {
  constructor(archivo, { avisar = () => {} } = {}) {
    this.archivo = path.resolve(archivo);
    this.avisar = avisar;
  }

  cargar() {
    let contenido;
    try {
      contenido = fs.readFileSync(this.archivo, 'utf8');
    } catch (err) {
      if (err.code === 'ENOENT') return datosVacios();
      throw new ErrorPersistencia(`No se pudo leer ${this.archivo}: ${err.message}`, err);
    }

    let datos;
    try {
      datos = JSON.parse(contenido);
    } catch (err) {
      return this.recuperar(`JSON inválido: ${err.message}`);
    }
    if (!esEstructuraValida(datos)) {
      return this.recuperar('estructura de datos no reconocida');
    }
    return normalizar(datos);
  }

  recuperar(motivo) {
    const respaldo = `${this.archivo}.corrupto-${marcaTiempo()}`;
    fs.renameSync(this.archivo, respaldo);
    this.avisar(
      `El archivo de datos estaba dañado (${motivo}). ` +
        `Se guardó una copia en ${path.basename(respaldo)} y se inicia una lista vacía.`
    );
    return datosVacios();
  }

  guardar(datos) {
    const temporal = `${this.archivo}.tmp`;
    try {
      fs.mkdirSync(path.dirname(this.archivo), { recursive: true });
      fs.writeFileSync(temporal, `${JSON.stringify(datos, null, 2)}\n`, 'utf8');
      fs.renameSync(temporal, this.archivo);
    } catch (err) {
      throw new ErrorPersistencia(`No se pudo guardar ${this.archivo}: ${err.message}`, err);
    }
  }
}

module.exports = { RepositorioJSON, esEstructuraValida };
