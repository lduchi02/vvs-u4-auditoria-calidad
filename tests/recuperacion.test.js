'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { crearEntorno } = require('./utilidades');
const { RepositorioJSON } = require('../src/repositorio');
const { GestorTareas } = require('../src/gestor');

let env;
beforeEach(() => {
  env = crearEntorno();
});
afterEach(() => env.limpiar());

const respaldos = () => fs.readdirSync(env.dir).filter((f) => f.includes('.corrupto-'));

describe('Recuperación ante fallos de persistencia', () => {
  test('CP-12 archivo inexistente: lista vacía y se crea al guardar', () => {
    expect(fs.existsSync(env.archivo)).toBe(false);
    expect(env.gestor.listar()).toEqual([]);
    expect(env.gestor.crear({ titulo: 'Primera tarea' }).id).toBe(1);
    expect(env.leerArchivo().tareas).toHaveLength(1);
  });

  test('CP-12 directorio de datos inexistente se crea automáticamente', () => {
    const archivo = path.join(env.dir, 'sub', 'datos', 'tareas.json');
    const gestor = new GestorTareas(new RepositorioJSON(archivo));
    gestor.crear({ titulo: 'Tarea en subcarpeta' });
    expect(fs.existsSync(archivo)).toBe(true);
  });

  test('CP-13 JSON truncado: no se cae, respalda el archivo y continúa', () => {
    const danado = '{"version":1,"siguienteId":3,"tareas":[{"id":1,"titulo":"Tar';
    fs.writeFileSync(env.archivo, danado);
    expect(() => env.gestor.listar()).not.toThrow();
    expect(respaldos()).toHaveLength(1);
    expect(fs.readFileSync(path.join(env.dir, respaldos()[0]), 'utf8')).toBe(danado);
    expect(env.avisos[0]).toMatch(/dañado/);
    expect(env.gestor.crear({ titulo: 'Después de recuperar' }).id).toBe(1);
  });

  test('CP-13 estructura no reconocida se trata como archivo dañado', () => {
    fs.writeFileSync(env.archivo, JSON.stringify({ tareas: 'no es una lista' }));
    expect(env.gestor.listar()).toEqual([]);
    expect(respaldos()).toHaveLength(1);
    expect(env.avisos).toHaveLength(1);
  });

  test('CP-13 tarea con estado desconocido invalida el archivo', () => {
    fs.writeFileSync(
      env.archivo,
      JSON.stringify({ tareas: [{ id: 1, titulo: 'X', estado: 'perdida' }] })
    );
    expect(env.gestor.listar()).toEqual([]);
    expect(respaldos()).toHaveLength(1);
  });

  test('CP-13 la escritura es atómica: no quedan archivos temporales', () => {
    env.gestor.crear({ titulo: 'Tarea uno' });
    env.gestor.actualizarEstado(1, 'completada');
    expect(fs.readdirSync(env.dir)).toEqual(['tareas.json']);
  });
});
