# Fase E · Dictamen de validación

**Producto:** gestor de tareas CLI 1.0.0 · **Fecha:** 6 de diciembre de 2026 · **Responsable:** Luis Duchi

## Evaluación de los criterios de aceptación

| Criterio | Umbral | Resultado | Evidencia | ¿Cumple? |
|----------|--------|-----------|-----------|----------|
| CA-01 Operaciones básicas cubiertas | 100 % | 4/4 (CP-01 a CP-05, CP-14) | `evidencias/reejecucion.txt` | Sí |
| CA-02 Defectos críticos o altos abiertos | 0 | 0 (DEF-01 y DEF-02 cerrados) | `06-defectos.md` | Sí |
| CA-03 Casos aprobados | ≥ 80 % y alta = 100 % | 93,3 % y 100 % | `07-ejecucion-y-metricas.md` | Sí |
| CA-04 Tasa de ejecución | 100 % | 15/15 | `07-ejecucion-y-metricas.md` | Sí |
| CA-05 Recuperación | 3 de 3 | 3 de 3 (CP-12, CP-13) | `evidencias/reejecucion.txt` | Sí |
| CA-06 Cobertura | ≥ 85 % / ≥ 80 % | 98,36 % / 91,30 % | `evidencias/cobertura.txt` | Sí |
| CA-07 Reproducibilidad | Sí | `npm ci && npm test` en un clon limpio: 50/50 | `evidencias/clon-limpio.txt` | Sí |

En la ejecución 1 el mismo producto no habría pasado: había un defecto crítico (DEF-02) y uno alto (DEF-01) abiertos, solo el 71,4 % de los casos aprobados y la recuperación fallaba, lo que correspondía a «requiere correcciones».

## Dictamen: **ACEPTABLE CON CONDICIONES**

Todos los criterios de aceptación se cumplen con evidencia reproducible, pero queda un defecto de severidad baja abierto (DEF-04) y riesgos residuales que obligan a restringir el uso. Según la regla de decisión de la Fase A, el producto puede entregarse con estas condiciones:

1. Se declara de uso monousuario: un solo proceso a la vez sobre el mismo archivo (RR-01).
2. DEF-04 y su alternativa se documentan en el README hasta la versión 1.1.
3. Ante un aviso de archivo dañado, el usuario debe revisar la copia `.corrupto-*` antes de seguir registrando tareas (RR-03).

## Mejoras priorizadas

| Prioridad | Mejora | Riesgo que reduce | Cómo se verificará |
|-----------|--------|-------------------|--------------------|
| 1 (alta) | Bloqueo de archivo o almacenamiento transaccional (por ejemplo, SQLite) para permitir varios procesos | RR-01 (pérdida de actualizaciones) | Prueba que lanza procesos en paralelo y comprueba que no se pierde ninguna tarea |
| 2 (media) | Validar el filtro de estado en `listar` (DEF-04) y automatizar CP-15 | RR-02 | CP-15 automatizado en `tests/gestor.test.js` y en la CLI |
| 3 (media) | Integración continua en GitHub Actions con `npm ci && npm test`, umbral de cobertura, prueba de volumen (10 000 tareas) y pruebas de mutación | RR-04 y la limitación de la cobertura | Flujo en verde en cada push; puntuación de mutación y tiempos registrados |
