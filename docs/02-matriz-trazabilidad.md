# Matriz de calidad y trazabilidad

Necesidad → atributo (ISO/IEC 25010:2023) → requisito → métrica o criterio → método de prueba → evidencia → decisión.
Las métricas y umbrales se fijaron en la Fase A, antes de probar (ver [`01-contexto-y-criterios.md`](01-contexto-y-criterios.md)).

> Las columnas *Evidencia* y *Decisión* se completan después de la ejecución de las pruebas.

| ID | Necesidad | Atributo | Requisito | Métrica / criterio | Método de prueba | Evidencia | Decisión |
|----|-----------|----------|-----------|--------------------|------------------|-----------|----------|
| T-01 | Registrar y gestionar tareas sin que falte ninguna operación (U1) | Adecuación funcional · completitud | RF-01 a RF-04 | CA-01: operaciones básicas con caso aprobado = 100 % | Pruebas unitarias e integración con Jest: CP-01, CP-02, CP-04, CP-05, CP-14 | Pendiente | Pendiente |
| T-02 | Obtener resultados correctos al crear, filtrar y cambiar estados (U1) | Adecuación funcional · corrección | RF-01 a RF-03 | CA-03: casos positivos aprobados = 100 %; valores esperados exactos | Partición de equivalencia, transición de estados y valores límite: CP-01 a CP-04, CP-08 | Pendiente | Pendiente |
| T-03 | No perder la posibilidad de trabajar si el archivo se daña (U1) | Fiabilidad · recuperabilidad y tolerancia a fallos | RNF-01, RF-05 | CA-05: 3 de 3 escenarios sin caída y con copia del archivo dañado | Pruebas de recuperación con archivos ausentes y dañados: CP-12, CP-13 y CP-14 (proceso real) | Pendiente | Pendiente |
| T-04 | Que cada acción afecte solo a la tarea indicada (U1) | Seguridad · integridad | RF-01 (id único), RF-04 | CA-02: 0 ids duplicados; 0 defectos críticos o altos abiertos | Conjetura de errores sobre la generación de ids: CP-05, CP-06 | Pendiente | Pendiente |
| T-05 | Que los datos inválidos no lleguen al archivo (U1) | Seguridad · integridad | RF-06 | 100 % de las entradas inválidas definidas rechazadas sin modificar el archivo | Partición de equivalencia inválida, valores límite y datos de tipo incorrecto: CP-07 a CP-11; exploratoria CP-15 | Pendiente | Pendiente |
| T-06 | Entender qué salió mal y poder automatizar la herramienta (U1, U2) | Fiabilidad · tolerancia a fallos | RF-07 | Errores controlados con código 1 o 2 y sin traza: 100 % | Pruebas de integración de la CLI y en un proceso real: CP-10, CP-14 | Pendiente | Pendiente |
| T-07 | Corregir y volver a verificar con poco esfuerzo (U2, U3) | Mantenibilidad · modularidad y capacidad de prueba | RNF-02 | CA-06: sentencias ≥ 85 % y ramas ≥ 80 %; CA-07: clon limpio en verde | Medición de cobertura con Jest (umbral en `package.json`) y clonación limpia | Pendiente | Pendiente |
