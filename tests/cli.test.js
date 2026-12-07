'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { crearEntorno } = require('./utilidades');
const { ejecutar, AYUDA } = require('../src/cli');

const CLI = path.join(__dirname, '..', 'src', 'cli.js');

let env;
let salida;
let errores;
const correr = (...args) =>
  ejecutar(args, {
    archivo: env.archivo,
    salida: (m) => salida.push(m),
    error: (m) => errores.push(m),
  });

beforeEach(() => {
  env = crearEntorno();
  salida = [];
  errores = [];
});
afterEach(() => env.limpiar());

describe('Interfaz de línea de comandos (integración)', () => {
  test('CP-14 flujo completo: crear, listar, ver, estado y eliminar', () => {
    expect(correr('crear', 'Estudiar ISO 25010', '--prioridad', 'alta')).toBe(0);
    expect(correr('crear', 'Escribir README', '--descripcion', 'Pasos reproducibles')).toBe(0);
    expect(correr('listar')).toBe(0);
    expect(correr('ver', '2')).toBe(0);
    expect(correr('estado', '1', 'completada')).toBe(0);
    expect(correr('listar', '--estado', 'completada')).toBe(0);
    expect(correr('eliminar', '1')).toBe(0);
    expect(correr('listar', '--estado', 'completada')).toBe(0);
    expect(salida).toEqual([
      'Tarea creada: #1 [pendiente] Estudiar ISO 25010 (prioridad alta)',
      'Tarea creada: #2 [pendiente] Escribir README (prioridad media) - Pasos reproducibles',
      '#1 [pendiente] Estudiar ISO 25010 (prioridad alta)',
      '#2 [pendiente] Escribir README (prioridad media) - Pasos reproducibles',
      '#2 [pendiente] Escribir README (prioridad media) - Pasos reproducibles',
      'Estado actualizado: #1 [completada] Estudiar ISO 25010 (prioridad alta)',
      '#1 [completada] Estudiar ISO 25010 (prioridad alta)',
      'Tarea eliminada: #1 Estudiar ISO 25010',
      'No hay tareas registradas.',
    ]);
    expect(errores).toEqual([]);
  });

  test.each([
    [['crear', '  '], /título/],
    [['estado', '1', 'terminada'], /Estado no válido/],
    [['eliminar', '7'], /No existe una tarea con id 7/],
    [['crear', 'Tarea', '--prioridad'], /Falta el valor de la opción --prioridad/],
    [['borrar', '1'], /comando desconocido "borrar"/],
  ])('CP-14 error controlado con código 1: %j', (args, mensaje) => {
    expect(correr(...args)).toBe(1);
    expect(errores[0]).toMatch(mensaje);
  });

  test('CP-14 ayuda sin comando', () => {
    expect(correr()).toBe(0);
    expect(correr('ayuda')).toBe(0);
    expect(salida).toEqual([AYUDA, AYUDA]);
  });

  test('CP-14 error de persistencia devuelve código 2', () => {
    fs.mkdirSync(env.archivo);
    expect(correr('listar')).toBe(2);
    expect(errores[0]).toMatch(/^Error de persistencia/);
    const otro = path.join(env.dir, 'otro.json');
    fs.mkdirSync(`${otro}.tmp`);
    const r = ejecutar(['crear', 'Tarea'], {
      archivo: otro,
      salida: () => {},
      error: (m) => errores.push(m),
    });
    expect(r).toBe(2);
    expect(errores[1]).toMatch(/No se pudo guardar/);
  });

  test('CP-14 proceso real: códigos de salida y archivo dañado (CP-13 de extremo a extremo)', () => {
    const opts = { env: { ...process.env, TAREAS_ARCHIVO: env.archivo }, encoding: 'utf8' };
    const ok = spawnSync(process.execPath, [CLI, 'crear', 'Tarea desde consola'], opts);
    expect(ok.status).toBe(0);
    expect(ok.stdout).toMatch(/Tarea creada: #1/);

    fs.writeFileSync(env.archivo, '{ esto no es JSON');
    const rec = spawnSync(process.execPath, [CLI, 'listar'], opts);
    expect(rec.status).toBe(0);
    expect(rec.stderr).toMatch(/^Aviso: El archivo de datos estaba dañado/);
    expect(rec.stdout).toMatch(/No hay tareas registradas/);

    const mal = spawnSync(process.execPath, [CLI, 'ver', 'abc'], opts);
    expect(mal.status).toBe(1);
    expect(mal.stderr).toMatch(/entero positivo/);
  });
});
