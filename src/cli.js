#!/usr/bin/env node
'use strict';

const path = require('node:path');
const { GestorTareas } = require('./gestor');
const { RepositorioJSON } = require('./repositorio');
const { ErrorValidacion, ErrorNoEncontrado, ErrorPersistencia } = require('./errores');

const AYUDA = `Gestor de tareas (CLI)

Uso: node src/cli.js <comando> [argumentos]

Comandos:
  crear "<título>" [--descripcion "<texto>"] [--prioridad baja|media|alta]
  listar [--estado pendiente|en_progreso|completada]
  ver <id>
  estado <id> <pendiente|en_progreso|completada>
  eliminar <id>
  ayuda

Archivo de datos: variable TAREAS_ARCHIVO (por defecto data/tareas.json)`;

function separarOpciones(args) {
  const posicionales = [];
  const opciones = {};
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const clave = arg.slice(2);
      const valor = args[i + 1];
      if (valor === undefined || valor.startsWith('--')) {
        throw new ErrorValidacion(`Falta el valor de la opción --${clave}`, clave);
      }
      opciones[clave] = valor;
      i += 1;
    } else {
      posicionales.push(arg);
    }
  }
  return { posicionales, opciones };
}

function formatear(t) {
  const descripcion = t.descripcion ? ` - ${t.descripcion}` : '';
  return `#${t.id} [${t.estado}] ${t.titulo} (prioridad ${t.prioridad})${descripcion}`;
}

/** Ejecuta un comando y devuelve el código de salida (0 = correcto, 1 = error de uso, 2 = persistencia). */
function ejecutar(argv, opciones = {}) {
  const {
    archivo = process.env.TAREAS_ARCHIVO || path.join(process.cwd(), 'data', 'tareas.json'),
    salida = console.log,
    error = console.error,
  } = opciones;
  const repositorio = new RepositorioJSON(archivo, { avisar: (m) => error(`Aviso: ${m}`) });
  const gestor = new GestorTareas(repositorio);
  const [comando, ...resto] = argv;

  try {
    const { posicionales: p, opciones: o } = separarOpciones(resto);
    switch (comando) {
      case 'crear': {
        const t = gestor.crear({ titulo: p[0], descripcion: o.descripcion, prioridad: o.prioridad });
        salida(`Tarea creada: ${formatear(t)}`);
        return 0;
      }
      case 'listar': {
        const tareas = gestor.listar({ estado: o.estado });
        if (tareas.length === 0) salida('No hay tareas registradas.');
        tareas.forEach((t) => salida(formatear(t)));
        return 0;
      }
      case 'ver':
        salida(formatear(gestor.obtener(p[0])));
        return 0;
      case 'estado': {
        const t = gestor.actualizarEstado(p[0], p[1]);
        salida(`Estado actualizado: ${formatear(t)}`);
        return 0;
      }
      case 'eliminar': {
        const t = gestor.eliminar(p[0]);
        salida(`Tarea eliminada: #${t.id} ${t.titulo}`);
        return 0;
      }
      case undefined:
      case 'ayuda':
        salida(AYUDA);
        return 0;
      default:
        error(`Error: comando desconocido "${comando}". Use "ayuda" para ver los comandos.`);
        return 1;
    }
  } catch (e) {
    if (e instanceof ErrorValidacion || e instanceof ErrorNoEncontrado) {
      error(`Error: ${e.message}`);
      return 1;
    }
    if (e instanceof ErrorPersistencia) {
      error(`Error de persistencia: ${e.message}`);
      return 2;
    }
    throw e;
  }
}

if (require.main === module) {
  process.exitCode = ejecutar(process.argv.slice(2));
}

module.exports = { ejecutar, AYUDA };
