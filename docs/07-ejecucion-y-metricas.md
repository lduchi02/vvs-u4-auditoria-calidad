# Fase D · Ejecución y métricas

## Registro de ejecuciones

| Ejecución | Fecha | Código | Alcance | Resultado | Evidencia |
|-----------|-------|--------|---------|-----------|-----------|
| 1 | 6 dic. 2026 | versión inicial | 14 casos automatizados (50 pruebas) | 42/50 pruebas; 10/14 casos aprobados | `evidencias/ejecucion-1.txt` |
| Reejecución | 6 dic. 2026 | después de corregir DEF-01 a DEF-03 | 14 casos automatizados (50 pruebas) + cobertura | 50/50 pruebas; 14/14 casos aprobados | `evidencias/reejecucion.txt`, `evidencias/cobertura.txt` |
| Exploratoria | 6 dic. 2026 | `main` después del PR #1 | CP-15 (manual) | Falla: DEF-04 | `evidencias/exploratoria-cp15.txt` |
| Clon limpio | 6 dic. 2026 | `main` en GitHub | `npm ci && npm test` | 50/50 pruebas | `evidencias/clon-limpio.txt` |

## Indicadores

| Indicador | Fórmula | Ejecución 1 | Final |
|-----------|---------|-------------|-------|
| Casos aprobados | aprobados / ejecutados | 10/14 = 71,4 % | 14/15 = **93,3 %** |
| Casos de prioridad alta aprobados | aprobados / ejecutados de prioridad alta | 7/11 = 63,6 % | 11/11 = **100 %** |
| Tasa de ejecución | ejecutados / planificados | 14/15 = 93,3 % | 15/15 = **100 %** |
| Pruebas Jest aprobadas | aprobadas / total | 42/50 = 84,0 % | 50/50 = **100 %** |
| Grado de automatización | casos automatizados / casos | 14/15 = 93,3 % | 14/15 = 93,3 % |
| Defectos abiertos (crítica / alta / media / baja) | conteo | 1 / 1 / 1 / 0 | **0 / 0 / 0 / 1** |
| Cobertura de sentencias (métrica técnica) | sentencias ejecutadas / total en `src/` | — | 181/184 = **98,36 %** |
| Cobertura de ramas (métrica técnica) | ramas ejecutadas / total en `src/` | — | 84/92 = **91,30 %** |
| Tiempo de la suite | reportado por Jest | 0,459 s | 0,578 s |

Cobertura por archivo: `errores.js`, `gestor.js` y `validacion.js` 100 %; `repositorio.js` 100 % de sentencias y ramas; `cli.js` 95 % de sentencias y 75 % de ramas. Las líneas sin cubrir son la propagación de un error inesperado (`throw e`) y el arranque `require.main === module`, que se ejecuta en la prueba de proceso real pero Jest no lo instrumenta porque corre en otro proceso.

## Interpretación y limitaciones

- La cobertura indica qué código se ejecutó, no si las aserciones son buenas. Un 98 % de sentencias no garantiza que se detecte cualquier error; las pruebas de mutación darían una medida mejor.
- 15 casos y 50 pruebas cubren los riesgos priorizados, pero no todas las combinaciones de entradas. Los casos se diseñaron desde los requisitos que escribí yo mismo, así que un requisito ausente no aparece como defecto.
- La misma persona diseñó, implementó y probó el producto (sesgo de autor). Fijar los criterios antes de probar y dejar las evidencias en el repositorio reduce ese sesgo, pero no lo elimina.
- Solo se probó en Linux con Node.js 24. No se probaron Windows, rutas con caracteres especiales ni versiones antiguas de Node.js.
- El 93,3 % de casos aprobados depende del tamaño de la muestra: con 15 casos, cada caso equivale a 6,7 puntos.

## Riesgos residuales

| ID | Riesgo | Nivel | Tratamiento |
|----|--------|-------|-------------|
| RR-01 | Dos procesos que escriben a la vez pueden perder una actualización (no hay bloqueo de archivo) | Medio | Condición de uso monousuario; mejora 1 |
| RR-02 | DEF-04: un filtro mal escrito muestra una lista vacía | Bajo | Documentado en el README; mejora 2 |
| RR-03 | Tras recuperar un archivo dañado se empieza con una lista vacía; recuperar el contenido de la copia es manual | Medio | El aviso indica el nombre de la copia; mejora futura de reparación |
| RR-04 | Cada operación lee y escribe el archivo completo; el rendimiento con miles de tareas no se midió | Bajo | Mejora 3 (prueba de volumen) |
| RR-05 | Las copias `.corrupto-*` se acumulan sin límite | Bajo | Limpieza manual |
