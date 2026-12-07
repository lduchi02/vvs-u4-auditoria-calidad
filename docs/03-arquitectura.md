# Fase B · Diseño y arquitectura

## Módulos

```
src/cli.js          Entrada y salida: interpreta argumentos, imprime resultados y define el código de salida
  └── src/gestor.js        Reglas de negocio: crear, listar, obtener, actualizarEstado, eliminar
        ├── src/validacion.js   Reglas de entrada y catálogos (estados, prioridades, límites)
        └── src/repositorio.js  Archivo JSON: lectura, recuperación ante daños y escritura atómica
src/errores.js      ErrorValidacion, ErrorNoEncontrado y ErrorPersistencia (usados por todos)
```

Cada módulo tiene una sola razón para cambiar: el formato del archivo solo afecta a `repositorio.js`, una regla nueva de validación solo a `validacion.js` y un comando nuevo solo a `cli.js`. El gestor no escribe en consola ni conoce el formato del archivo.

## Decisiones de diseño

| Decisión | Motivo | Atributo |
|----------|--------|----------|
| El gestor recibe el repositorio y el reloj por constructor | Las pruebas usan un archivo temporal y un reloj controlado, sin depender de la fecha real | Capacidad de prueba |
| `ejecutar(argv, opciones)` devuelve el código de salida en lugar de llamar a `process.exit` | La CLI se prueba dentro de Jest (con cobertura) y también como proceso real | Capacidad de prueba |
| Errores del dominio con clases propias | La CLI distingue errores esperados (código 1 o 2) de fallos inesperados | Tolerancia a fallos |
| Escritura en un archivo temporal y luego `rename` | Si el proceso se interrumpe a mitad, el archivo anterior queda intacto | Recuperabilidad |
| Validar la estructura del JSON al leer | Un archivo editado a mano no puede introducir tareas sin id o con estados desconocidos | Integridad |
| Validar todo antes de cargar o guardar | Una entrada inválida nunca modifica el archivo | Integridad |

## Formato del archivo

```json
{
  "version": 1,
  "siguienteId": 4,
  "tareas": [
    { "id": 1, "titulo": "Estudiar ISO 25010", "descripcion": "", "prioridad": "alta",
      "estado": "pendiente", "creadaEn": "2026-12-06T21:10:00.000Z", "actualizadaEn": "2026-12-06T21:10:00.000Z" }
  ]
}
```

## Errores y códigos de salida

| Situación | Error | Código |
|-----------|-------|--------|
| Operación correcta | — | 0 |
| Dato inválido, id inexistente, opción sin valor o comando desconocido | `ErrorValidacion`, `ErrorNoEncontrado` | 1 |
| No se puede leer o escribir el archivo | `ErrorPersistencia` | 2 |
| Archivo dañado | Aviso en la salida de errores; se continúa | 0 |
