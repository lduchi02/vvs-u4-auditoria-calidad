# Fase C · Plan de pruebas

Estructura basada en ISO/IEC/IEEE 29119-3 (documentación de pruebas) y en el proceso de ISO/IEC/IEEE 29119-2.

## 1. Identificación

| Campo | Valor |
|-------|-------|
| Identificador | PP-U4-01 |
| Objeto de prueba | Gestor de tareas CLI 1.0.0 (`src/`) |
| Base de prueba | RF-01 a RF-07, RNF-01 y RNF-02 ([`01-contexto-y-criterios.md`](01-contexto-y-criterios.md)) |
| Responsable | Luis Duchi |
| Fecha | 6 de diciembre de 2026 |

## 2. Objetivo

Obtener evidencia suficiente para decidir si el producto cumple los criterios de aceptación CA-01 a CA-07 y emitir un dictamen de validación.

## 3. Alcance

**Incluido:** las cuatro operaciones básicas, la validación de entradas, el manejo de errores y códigos de salida, la persistencia en JSON y la recuperación ante archivos ausentes o dañados.
**Excluido:** acceso concurrente de varios procesos (S-01), rendimiento con grandes volúmenes, otros sistemas operativos y usabilidad con usuarios reales.

## 4. Riesgos y tratamiento

| Riesgo | Nivel | Tratamiento en las pruebas | Casos |
|--------|-------|----------------------------|-------|
| R-01 Archivo dañado | Alto | Archivos truncados, con estructura inválida y estados desconocidos | CP-12, CP-13, CP-14 |
| R-02 Ids repetidos | Alto | Crear después de eliminar; archivos antiguos sin contador | CP-05, CP-06 |
| R-03 Datos inválidos | Alto | Partición inválida, límites y tipos incorrectos | CP-07 a CP-11, CP-15 |
| R-04 Errores no controlados | Medio | Códigos de salida y mensajes en la CLI y en un proceso real | CP-10, CP-14 |
| R-05 Operación incompleta | Medio | Un caso positivo por operación | CP-01 a CP-05 |
| R-06 Regresiones | Medio | Suite automatizada y reejecución completa tras cada corrección | Todos los automatizados |
| R-07 Concurrencia | Bajo | No se prueba; se documenta como riesgo residual | — |

## 5. Estrategia

- **Niveles:** componente (validación, gestor y repositorio) e integración (CLI dentro de Jest y como proceso real).
- **Tipos:** funcional positiva, negativa y de valores límite, recuperación, regresión y una sesión exploratoria.
- **Técnicas (ISO/IEC/IEEE 29119-4):** partición de equivalencia, análisis de valores límite, transición de estados, conjetura de errores y prueba exploratoria.
- **Automatización:** Jest 30; cada caso se automatiza con uno o más `test` cuyo nombre empieza con el id del caso. Cada prueba usa un directorio temporal propio, por lo que el orden de ejecución no influye.
- **Gestión de defectos:** registro en [`06-defectos.md`](06-defectos.md) con pasos, resultado esperado y obtenido, severidad, causa, corrección y verificación. Cada corrección se hace en un commit separado en la rama `fix/defectos-ejecucion-1` y se integra mediante un pull request.

## 6. Ambiente

Debian 13 (Linux 6.12), Node.js v24.22.1, npm 11.21.1, Jest 30.5.2, Git y Visual Studio Code. Los datos de prueba se generan en directorios temporales del sistema y se eliminan al terminar cada prueba.

## 7. Responsables

| Rol | Responsable |
|-----|-------------|
| Diseño del plan y de los casos | Luis Duchi |
| Implementación y corrección | Luis Duchi |
| Ejecución, registro de defectos y métricas | Luis Duchi |
| Revisión y dictamen | Luis Duchi |

La actividad es individual. Como la misma persona diseña, implementa y prueba, los criterios se fijaron antes de probar y cada resultado se apoya en evidencia reproducible para reducir el sesgo de autor.

## 8. Criterios

- **Entrada:** requisitos y criterios de aceptación registrados en el repositorio; aplicación ejecutable; Jest instalado.
- **Suspensión:** un defecto que impida ejecutar más de la mitad de los casos. **Reanudación:** corrección integrada en `main`.
- **Salida:** CA-01 a CA-07 evaluados con evidencia y defectos registrados con su estado.

## 9. Entregables

Casos de prueba ([`05-casos-prueba.md`](05-casos-prueba.md)), pruebas automatizadas (`tests/`), registro de defectos, evidencias de ejecución (`docs/evidencias/`), métricas ([`07-ejecucion-y-metricas.md`](07-ejecucion-y-metricas.md)) y dictamen ([`08-dictamen.md`](08-dictamen.md)).
