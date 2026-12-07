'use strict';

const { ErrorNoEncontrado } = require('./errores');
const {
  validarTitulo,
  validarDescripcion,
  validarPrioridad,
  validarEstado,
  validarId,
} = require('./validacion');

/** Reglas de negocio del gestor de tareas. No conoce el formato del archivo ni la consola. */
class GestorTareas {
  constructor(repositorio, { reloj = () => new Date() } = {}) {
    this.repositorio = repositorio;
    this.reloj = reloj;
  }

  crear({ titulo, descripcion, prioridad } = {}) {
    const ahora = this.reloj().toISOString();
    const nueva = {
      id: 0,
      titulo: validarTitulo(titulo),
      descripcion: validarDescripcion(descripcion),
      prioridad: validarPrioridad(prioridad),
      estado: 'pendiente',
      creadaEn: ahora,
      actualizadaEn: ahora,
    };
    const datos = this.repositorio.cargar();
    nueva.id = datos.siguienteId;
    datos.siguienteId += 1;
    datos.tareas.push(nueva);
    this.repositorio.guardar(datos);
    return { ...nueva };
  }

  listar({ estado } = {}) {
    const { tareas } = this.repositorio.cargar();
    return estado ? tareas.filter((t) => t.estado === estado) : tareas;
  }

  obtener(id) {
    const buscado = validarId(id);
    const tarea = this.repositorio.cargar().tareas.find((t) => t.id === buscado);
    if (!tarea) throw new ErrorNoEncontrado(buscado);
    return tarea;
  }

  actualizarEstado(id, estado) {
    const buscado = validarId(id);
    const nuevoEstado = validarEstado(estado);
    const datos = this.repositorio.cargar();
    const tarea = datos.tareas.find((t) => t.id === buscado);
    if (!tarea) throw new ErrorNoEncontrado(buscado);
    tarea.estado = nuevoEstado;
    tarea.actualizadaEn = this.reloj().toISOString();
    this.repositorio.guardar(datos);
    return { ...tarea };
  }

  eliminar(id) {
    const buscado = validarId(id);
    const datos = this.repositorio.cargar();
    const indice = datos.tareas.findIndex((t) => t.id === buscado);
    if (indice === -1) throw new ErrorNoEncontrado(buscado);
    const [eliminada] = datos.tareas.splice(indice, 1);
    this.repositorio.guardar(datos);
    return eliminada;
  }
}

module.exports = { GestorTareas };
