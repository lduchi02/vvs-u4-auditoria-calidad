'use strict';

const fs = require('node:fs');
const { crearEntorno } = require('./utilidades');
const { ErrorValidacion } = require('../src/errores');
const { TITULO_MIN, TITULO_MAX, DESCRIPCION_MAX } = require('../src/validacion');

let env;
beforeEach(() => {
  env = crearEntorno();
});
afterEach(() => env.limpiar());

describe('Validación de entradas (negativos y valores límite)', () => {
  test.each([
    ['vacío', ''],
    ['solo espacios', '   '],
    ['espacios y una letra', '  a  '],
    ['omitido', undefined],
  ])('CP-07 título %s se rechaza y no se crea el archivo', (_nombre, titulo) => {
    expect(() => env.gestor.crear({ titulo })).toThrow(ErrorValidacion);
    expect(fs.existsSync(env.archivo)).toBe(false);
  });

  test.each([
    [TITULO_MIN - 1, false],
    [TITULO_MIN, true],
    [TITULO_MAX, true],
    [TITULO_MAX + 1, false],
  ])('CP-08 límite de título con %i caracteres → válido: %p', (largo, valido) => {
    const crear = () => env.gestor.crear({ titulo: 'x'.repeat(largo) });
    if (valido) expect(crear().titulo).toHaveLength(largo);
    else expect(crear).toThrow(`entre ${TITULO_MIN} y ${TITULO_MAX}`);
  });

  test.each([
    [DESCRIPCION_MAX, true],
    [DESCRIPCION_MAX + 1, false],
  ])('CP-08 límite de descripción con %i caracteres → válido: %p', (largo, valido) => {
    const crear = () => env.gestor.crear({ titulo: 'Tarea', descripcion: 'd'.repeat(largo) });
    if (valido) expect(crear().descripcion).toHaveLength(largo);
    else expect(crear).toThrow(ErrorValidacion);
  });

  test.each([
    ['título numérico', { titulo: 123 }, 'titulo'],
    ['título null', { titulo: null }, 'titulo'],
    ['título objeto', { titulo: { texto: 'x' } }, 'titulo'],
    ['descripción numérica', { titulo: 'Tarea', descripcion: 42 }, 'descripcion'],
    ['prioridad fuera del catálogo', { titulo: 'Tarea', prioridad: 'urgente' }, 'prioridad'],
  ])('CP-11 tipo o valor inválido: %s', (_nombre, datos, campo) => {
    let capturado;
    try {
      env.gestor.crear(datos);
    } catch (e) {
      capturado = e;
    }
    expect(capturado).toBeInstanceOf(ErrorValidacion);
    expect(capturado.campo).toBe(campo);
  });

  test('CP-11 crear sin argumentos se rechaza con error controlado', () => {
    expect(() => env.gestor.crear()).toThrow(ErrorValidacion);
  });
});
