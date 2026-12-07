'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { RepositorioJSON } = require('../src/repositorio');
const { GestorTareas } = require('../src/gestor');

/** Reloj controlado: cada llamada avanza un minuto para poder comparar fechas. */
function relojDePrueba(inicio = '2026-12-01T10:00:00.000Z') {
  let actual = new Date(inicio).getTime();
  return () => {
    const fecha = new Date(actual);
    actual += 60 * 1000;
    return fecha;
  };
}

/** Crea un directorio temporal aislado con su archivo de datos, repositorio y gestor. */
function crearEntorno() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tareas-'));
  const archivo = path.join(dir, 'tareas.json');
  const avisos = [];
  const repositorio = new RepositorioJSON(archivo, { avisar: (m) => avisos.push(m) });
  const gestor = new GestorTareas(repositorio, { reloj: relojDePrueba() });
  const leerArchivo = () => JSON.parse(fs.readFileSync(archivo, 'utf8'));
  const limpiar = () => fs.rmSync(dir, { recursive: true, force: true });
  return { dir, archivo, avisos, repositorio, gestor, leerArchivo, limpiar };
}

module.exports = { crearEntorno, relojDePrueba };
