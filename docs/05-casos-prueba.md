# Fase C · Casos de prueba

15 casos: 6 positivos, 6 negativos o de valores límite, 2 de recuperación y 1 de integración. 14 están automatizados con Jest (50 pruebas en `tests/`; el número entre paréntesis indica cuántas pruebas tiene cada caso) y CP-15 es manual, de una sesión exploratoria.

| ID | Tipo | Requisito | Atributo | Técnica | Datos / pasos | Resultado esperado | Prioridad | Automatizado | Ejecución 1 | Final |
|----|------|-----------|----------|---------|---------------|--------------------|-----------|--------------|-------------|-------|
| CP-01 | Positivo | RF-01, RF-05 | Corrección funcional | Partición de equivalencia (válida) | Crear «Preparar informe de calidad»; crear con descripción, prioridad alta y espacios al inicio y al final | id 1, estado `pendiente`, prioridad `media` por defecto, espacios recortados y tarea guardada en el JSON | Alta | Sí (2) | Pasa | Pasa |
| CP-02 | Positivo | RF-02 | Completitud funcional | Partición de equivalencia (válida) | Crear dos tareas; listar; ver id 2 y id "1" | Lista en orden de creación; consulta por id numérico o en texto | Alta | Sí (1) | Pasa | Pasa |
| CP-03 | Positivo | RF-02 | Corrección funcional | Partición de equivalencia (válida) | Dos tareas; completar la 2; filtrar por `completada` y por `pendiente` | Cada filtro devuelve solo las tareas de ese estado | Media | Sí (1) | Pasa | Pasa |
| CP-04 | Positivo | RF-03 | Corrección funcional | Transición de estados | `pendiente` → `en_progreso` → `completada` | Cambia el estado y `actualizadaEn`; `creadaEn` no cambia; se guarda | Alta | Sí (1) | Pasa | Pasa |
| CP-05 | Positivo | RF-04 | Completitud funcional | Partición de equivalencia (válida) | Tres tareas; eliminar la 2 | Quedan las tareas 1 y 3 en el archivo | Alta | Sí (1) | Pasa | Pasa |
| CP-06 | Positivo (integridad) | RF-01 | Integridad | Conjetura de errores | Crear tres, eliminar la 2 y crear otra; archivo sin `siguienteId` con ids 1 y 5 | La nueva tarea recibe id 4 (y 6 en el archivo antiguo); no hay ids repetidos | Alta | Sí (2) | **Falla** (DEF-02) | Pasa |
| CP-07 | Negativo | RF-06 | Integridad | Partición de equivalencia (inválida) | Título "", "   ", "  a  " u omitido | `ErrorValidacion`; no se crea el archivo | Alta | Sí (4) | **Falla** (DEF-03) | Pasa |
| CP-08 | Límite | RF-01, RF-06 | Corrección funcional | Valores límite | Título de 2, 3, 100 y 101 caracteres; descripción de 500 y 501 | 3 y 100 válidos, 2 y 101 rechazados; 500 válido, 501 rechazado | Alta | Sí (6) | Pasa | Pasa |
| CP-09 | Negativo | RF-03, RF-06 | Integridad | Partición de equivalencia (inválida) | Estado "terminada", "", omitido y "COMPLETADA" | `ErrorValidacion`; la tarea sigue `pendiente` | Alta | Sí (4) | Pasa | Pasa |
| CP-10 | Negativo y límite | RF-02 a RF-04, RF-07 | Tolerancia a fallos | Partición inválida y valores límite (id 0) | Id 99 inexistente; ids "abc", 0, −1, 1.5, "" y null | `ErrorNoEncontrado` o `ErrorValidacion`; archivo sin cambios | Media | Sí (7) | Pasa | Pasa |
| CP-11 | Negativo | RF-06 | Integridad | Datos de tipo incorrecto | Título 123, null u objeto; descripción 42; prioridad "urgente"; sin argumentos | `ErrorValidacion` que indica el campo correcto | Media | Sí (6) | Pasa | Pasa |
| CP-12 | Recuperación | RNF-01, RF-05 | Recuperabilidad | Conjetura de errores | Archivo inexistente; carpeta de datos inexistente | Lista vacía; el archivo y la carpeta se crean al guardar | Alta | Sí (2) | Pasa | Pasa |
| CP-13 | Recuperación | RNF-01 | Tolerancia a fallos y recuperabilidad | Conjetura de errores | JSON truncado; estructura no reconocida; estado desconocido; sin temporales tras guardar | No se detiene; copia `.corrupto-<fecha>` con el contenido original; aviso; continúa con lista vacía | Alta | Sí (4) | **Falla** (DEF-01) | Pasa |
| CP-14 | Integración | RF-01 a RF-04, RF-07 | Completitud y tolerancia a fallos | Casos de uso de extremo a extremo | Flujo completo por la CLI; cinco errores de uso; ayuda; fallo de persistencia; proceso real con archivo dañado | Códigos 0, 1 y 2 según el caso; mensajes sin traza interna | Alta | Sí (9) | **Falla** (DEF-01) | Pasa |
| CP-15 | Negativo (exploratorio) | RF-02, RF-06 | Integridad | Prueba exploratoria | `listar --estado terminada` | Error de validación con código 1, igual que en `estado` | Baja | No (manual) | No ejecutado | **Falla** (DEF-04) |

## Ubicación de las pruebas

| Archivo | Casos |
|---------|-------|
| `tests/gestor.test.js` | CP-01 a CP-06, CP-09, CP-10 |
| `tests/validacion.test.js` | CP-07, CP-08, CP-11 |
| `tests/recuperacion.test.js` | CP-12, CP-13 |
| `tests/cli.test.js` | CP-14 (incluye CP-13 de extremo a extremo en un proceso real) |
| Manual | CP-15 (`docs/evidencias/exploratoria-cp15.txt`) |
