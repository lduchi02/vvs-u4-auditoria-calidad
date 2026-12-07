'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { ErrorPersistencia } = require('./errores');

const datosVacios = () => ({ version: 1, tareas: [] });

/**
 * Persistencia en un archivo JSON.
 * - Archivo inexistente: se trabaja con una lista vacía y se crea al guardar.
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

    return JSON.parse(contenido);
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

module.exports = { RepositorioJSON };
