'use strict';

const { crearEntorno } = require('./utilidades');
const { ErrorValidacion, ErrorNoEncontrado } = require('../src/errores');

let env;
beforeEach(() => {
  env = crearEntorno();
});
afterEach(() => env.limpiar());

describe('Operaciones básicas (casos positivos)', () => {
  test('CP-01 crear tarea válida: valores por defecto y persistencia en JSON', () => {
    const t = env.gestor.crear({ titulo: 'Preparar informe de calidad' });
    expect(t).toMatchObject({
      id: 1,
      titulo: 'Preparar informe de calidad',
      descripcion: '',
      prioridad: 'media',
      estado: 'pendiente',
    });
    expect(t.creadaEn).toBe(t.actualizadaEn);
    expect(env.leerArchivo().tareas).toEqual([t]);
  });

  test('CP-01 crear tarea con descripción y prioridad (normaliza espacios)', () => {
    const t = env.gestor.crear({
      titulo: '  Revisar matriz  ',
      descripcion: '  Validar trazabilidad ',
      prioridad: 'alta',
    });
    expect(t.titulo).toBe('Revisar matriz');
    expect(t.descripcion).toBe('Validar trazabilidad');
    expect(t.prioridad).toBe('alta');
  });

  test('CP-02 consultar: listar todas y obtener por id (número o texto)', () => {
    env.gestor.crear({ titulo: 'Tarea uno' });
    env.gestor.crear({ titulo: 'Tarea dos' });
    expect(env.gestor.listar().map((t) => t.titulo)).toEqual(['Tarea uno', 'Tarea dos']);
    expect(env.gestor.obtener(2).titulo).toBe('Tarea dos');
    expect(env.gestor.obtener('1').titulo).toBe('Tarea uno');
  });

  test('CP-03 filtrar la consulta por estado', () => {
    env.gestor.crear({ titulo: 'Tarea uno' });
    env.gestor.crear({ titulo: 'Tarea dos' });
    env.gestor.actualizarEstado(2, 'completada');
    expect(env.gestor.listar({ estado: 'completada' }).map((t) => t.id)).toEqual([2]);
    expect(env.gestor.listar({ estado: 'pendiente' }).map((t) => t.id)).toEqual([1]);
  });

  test('CP-04 actualizar estado pendiente → en_progreso → completada', () => {
    const creada = env.gestor.crear({ titulo: 'Configurar Jest' });
    const enProgreso = env.gestor.actualizarEstado(1, 'en_progreso');
    expect(enProgreso.estado).toBe('en_progreso');
    expect(enProgreso.actualizadaEn > creada.actualizadaEn).toBe(true);
    env.gestor.actualizarEstado('1', 'completada');
    expect(env.leerArchivo().tareas[0].estado).toBe('completada');
    expect(env.leerArchivo().tareas[0].creadaEn).toBe(creada.creadaEn);
  });

  test('CP-05 eliminar una tarea existente sin afectar a las demás', () => {
    env.gestor.crear({ titulo: 'Tarea uno' });
    env.gestor.crear({ titulo: 'Tarea dos' });
    env.gestor.crear({ titulo: 'Tarea tres' });
    const eliminada = env.gestor.eliminar(2);
    expect(eliminada.titulo).toBe('Tarea dos');
    expect(env.leerArchivo().tareas.map((t) => t.id)).toEqual([1, 3]);
  });

  test('CP-06 los ids no se repiten después de eliminar', () => {
    env.gestor.crear({ titulo: 'Tarea uno' });
    env.gestor.crear({ titulo: 'Tarea dos' });
    env.gestor.crear({ titulo: 'Tarea tres' });
    env.gestor.eliminar(2);
    const nueva = env.gestor.crear({ titulo: 'Tarea cuatro' });
    expect(nueva.id).toBe(4);
    const ids = env.gestor.listar().map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('CP-06 un archivo sin siguienteId continúa desde el id máximo', () => {
    env.repositorio.guardar({
      version: 1,
      tareas: [
        { id: 1, titulo: 'Antigua uno', estado: 'pendiente' },
        { id: 5, titulo: 'Antigua cinco', estado: 'completada' },
      ],
    });
    expect(env.gestor.crear({ titulo: 'Nueva' }).id).toBe(6);
  });
});

describe('Entradas inválidas en operaciones (casos negativos)', () => {
  test.each(['terminada', '', undefined, 'COMPLETADA'])(
    'CP-09 estado no válido (%p) se rechaza y la tarea no cambia',
    (estado) => {
      env.gestor.crear({ titulo: 'Tarea uno' });
      expect(() => env.gestor.actualizarEstado(1, estado)).toThrow(ErrorValidacion);
      expect(env.gestor.obtener(1).estado).toBe('pendiente');
    }
  );

  test('CP-10 id inexistente en consultar, actualizar y eliminar', () => {
    env.gestor.crear({ titulo: 'Tarea uno' });
    expect(() => env.gestor.obtener(99)).toThrow(ErrorNoEncontrado);
    expect(() => env.gestor.actualizarEstado(99, 'completada')).toThrow(ErrorNoEncontrado);
    expect(() => env.gestor.eliminar(99)).toThrow('No existe una tarea con id 99');
    expect(env.leerArchivo().tareas).toHaveLength(1);
  });

  test.each(['abc', 0, -1, 1.5, '', null])('CP-10 id con formato inválido (%p)', (id) => {
    expect(() => env.gestor.eliminar(id)).toThrow(ErrorValidacion);
  });
});
