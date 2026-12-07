# Registro de defectos

Severidad según la escala definida en la Fase A (crítica, alta, media, baja).

| ID | Defecto | Severidad | Caso | Estado |
|----|---------|-----------|------|--------|
| DEF-01 | Un archivo de datos dañado detiene la aplicación | Alta | CP-13, CP-14 | Cerrado |
| DEF-02 | Ids repetidos después de eliminar una tarea | Crítica | CP-06 | Cerrado |
| DEF-03 | Se acepta un título formado solo por espacios | Media | CP-07 | Cerrado |
| DEF-04 | `listar` acepta un filtro de estado inexistente | Baja | CP-15 | Abierto (diferido a la versión 1.1) |

## DEF-01 · Un archivo de datos dañado detiene la aplicación

- **Severidad:** Alta
- **Caso que lo detectó:** CP-13, CP-14
- **Pasos:** 1) Escribir `{ esto no es JSON` en `data/tareas.json`. 2) Ejecutar `node src/cli.js listar`.
- **Resultado esperado:** Aviso en la salida de errores, copia del archivo dañado, lista vacía y código 0.
- **Resultado obtenido:** `SyntaxError` sin controlar con la traza de Node.js y código 1. Ningún comando vuelve a funcionar hasta borrar el archivo a mano, con lo que el usuario puede perder sus datos.
- **Causa:** `RepositorioJSON.cargar()` devolvía `JSON.parse(contenido)` sin capturar el error ni validar la estructura.
- **Evidencia:** `evidencias/ejecucion-1.txt`, `evidencias/def-01-def-02-cli.txt`
- **Corrección:** commit `c8cb13c` (rama `fix/defectos-ejecucion-1`, pull request #1).
- **Verificación:** reejecución completa de la suite, 50/50 pruebas aprobadas (`evidencias/reejecucion.txt`).
- **Estado:** Cerrado.

## DEF-02 · Ids repetidos después de eliminar una tarea

- **Severidad:** Crítica
- **Caso que lo detectó:** CP-06
- **Pasos:** 1) Crear tres tareas. 2) Eliminar la 2. 3) Crear otra tarea. 4) Listar.
- **Resultado esperado:** La nueva tarea recibe el id 4.
- **Resultado obtenido:** La nueva tarea recibe el id 3, que ya existe. Después, `eliminar 3` borra la tarea antigua y no la nueva.
- **Causa:** El id se calculaba como `tareas.length + 1`, que se repite cuando se elimina una tarea intermedia.
- **Evidencia:** `evidencias/ejecucion-1.txt`, `evidencias/def-01-def-02-cli.txt`
- **Corrección:** commit `db029c4` (rama `fix/defectos-ejecucion-1`, pull request #1).
- **Verificación:** reejecución completa de la suite, 50/50 pruebas aprobadas (`evidencias/reejecucion.txt`).
- **Estado:** Cerrado.

## DEF-03 · Se acepta un título formado solo por espacios

- **Severidad:** Media
- **Caso que lo detectó:** CP-07
- **Pasos:** Ejecutar `node src/cli.js crear "   "`.
- **Resultado esperado:** `ErrorValidacion` («El título debe tener entre 3 y 100 caracteres») y código 1.
- **Resultado obtenido:** Se crea una tarea con título vacío.
- **Causa:** La longitud se medía sobre el texto original y no sobre el texto recortado.
- **Evidencia:** `evidencias/ejecucion-1.txt`
- **Corrección:** commit `8c0c12c` (rama `fix/defectos-ejecucion-1`, pull request #1).
- **Verificación:** reejecución completa de la suite, 50/50 pruebas aprobadas (`evidencias/reejecucion.txt`).
- **Estado:** Cerrado.

## DEF-04 · `listar` acepta un filtro de estado inexistente

- **Severidad:** Baja
- **Caso que lo detectó:** CP-15
- **Pasos:** 1) Crear una tarea. 2) Ejecutar `node src/cli.js listar --estado terminada`.
- **Resultado esperado:** Error de validación («Estado no válido…») y código 1, igual que en `estado`.
- **Resultado obtenido:** Muestra «No hay tareas registradas.» y termina con código 0. Si el usuario escribe mal el estado, puede creer que no tiene tareas.
- **Causa:** `GestorTareas.listar()` filtra sin llamar a `validarEstado()`.
- **Evidencia:** `evidencias/exploratoria-cp15.txt`
- **Decisión:** se difiere a la versión 1.1. No modifica datos y tiene una alternativa (listar sin filtro); la corrección se incluye en la mejora 2 del dictamen junto con su prueba automatizada.
- **Estado:** Abierto.
