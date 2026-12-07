# Fase A · Contexto, atributos de calidad y criterios de aceptación

**Producto evaluado:** gestor de tareas por línea de comandos en Node.js (versión 1.0.0).
**Pregunta de la evaluación:** ¿el producto está listo para entregarse?
**Responsable:** Luis Duchi · **Fecha:** 6 de diciembre de 2026

## 1. Usuarios

| ID | Usuario | Necesidad principal | Frecuencia de uso |
|----|---------|---------------------|-------------------|
| U1 | Estudiante o profesional que organiza su trabajo personal | Registrar, consultar y cerrar tareas rápido desde la terminal sin perder información | Diaria, un solo usuario |
| U2 | Desarrollador que mantiene el producto | Corregir o ampliar el código y volver a verificarlo con poco esfuerzo | En cada versión |
| U3 | Docente o evaluador | Reproducir las pruebas y comprobar las evidencias | En cada entrega |

## 2. Funciones

| ID | Función | Comando |
|----|---------|---------|
| F1 | Crear una tarea con título, descripción opcional y prioridad | `crear` |
| F2 | Consultar: listar todas, filtrar por estado y ver una por id | `listar`, `ver` |
| F3 | Actualizar el estado (pendiente, en_progreso, completada) | `estado` |
| F4 | Eliminar una tarea por id | `eliminar` |
| F5 | Persistir las tareas en un archivo JSON entre ejecuciones | — |
| F6 | Validar las entradas antes de modificar los datos | — |
| F7 | Informar los errores con un mensaje claro y un código de salida | — |

## 3. Requisitos (base de prueba)

| ID | Requisito |
|----|-----------|
| RF-01 | Crear una tarea con título de 3 a 100 caracteres (sin contar espacios al inicio o al final), descripción opcional de hasta 500 caracteres y prioridad `baja`, `media` (por defecto) o `alta`. Estado inicial `pendiente` e id entero único que no se reutiliza. |
| RF-02 | Listar todas las tareas, filtrarlas por estado y consultar una por id. |
| RF-03 | Cambiar el estado entre `pendiente`, `en_progreso` y `completada`, registrando la fecha de actualización. |
| RF-04 | Eliminar una tarea por id sin afectar a las demás. |
| RF-05 | Guardar las tareas en un archivo JSON y recuperarlas en la siguiente ejecución. |
| RF-06 | Rechazar las entradas inválidas con un mensaje que indique el campo, sin modificar los datos. |
| RF-07 | Terminar con código 0 si la operación es correcta, 1 si hay un error de uso o validación y 2 si falla la persistencia, sin mostrar trazas internas. |
| RNF-01 | Si el archivo de datos no existe o está dañado, la aplicación no se detiene: conserva una copia del archivo dañado y continúa con una lista vacía. |
| RNF-02 | Código organizado en módulos con una responsabilidad cada uno, con pruebas automatizadas reproducibles y cobertura medible. |

## 4. Riesgos de producto

| ID | Riesgo | Probabilidad | Impacto | Nivel | Atributo |
|----|--------|--------------|---------|-------|----------|
| R-01 | Un archivo JSON dañado o editado a mano impide usar la aplicación o lleva a perder datos | Media | Alto | **Alto** | Fiabilidad |
| R-02 | Ids repetidos hacen que actualizar o eliminar afecte a otra tarea | Media | Alto | **Alto** | Seguridad (integridad) |
| R-03 | Entradas inválidas (título vacío, estado inexistente) se guardan y ensucian los datos | Alta | Medio | **Alto** | Seguridad (integridad) |
| R-04 | Errores no controlados muestran trazas técnicas o devuelven códigos de salida incorrectos | Media | Medio | Medio | Fiabilidad |
| R-05 | Una operación básica falta o devuelve resultados incorrectos | Baja | Alto | Medio | Adecuación funcional |
| R-06 | Un cambio futuro rompe una función sin que se detecte | Media | Medio | Medio | Mantenibilidad |
| R-07 | Dos procesos escriben el archivo a la vez y se pierde una actualización | Baja | Medio | Bajo | Fiabilidad (fuera de alcance, ver S-01) |

## 5. Atributos de ISO/IEC 25010:2023 seleccionados

| Característica | Subcaracterísticas | Por qué es pertinente |
|----------------|--------------------|-----------------------|
| Adecuación funcional | Completitud y corrección funcional | El producto existe para gestionar tareas: si falta una operación o su resultado es incorrecto, no cumple su propósito (R-05). |
| Fiabilidad | Tolerancia a fallos y recuperabilidad | Todos los datos dependen de un único archivo local que puede dañarse (R-01, R-04). |
| Seguridad | Integridad | Cada operación debe modificar solo la tarea indicada y no debe aceptar datos inválidos (R-02, R-03). |
| Mantenibilidad | Modularidad y capacidad de prueba | El producto debe poder corregirse y volver a verificarse rápido (R-06). |

No se seleccionaron la eficiencia de desempeño (volúmenes pequeños y un solo usuario; queda como riesgo residual), la compatibilidad, la capacidad de interacción (interfaz de texto simple; los mensajes de error se cubren con RF-07) ni la flexibilidad (solo se prueba en Linux).

## 6. Criterios de aceptación

Fijados el **6 de diciembre de 2026, antes de escribir y ejecutar las pruebas**. Los umbrales siguen los ejemplos didácticos de la guía de la Unidad 4 y se ajustaron a este producto; no son exigencias de la norma.

| ID | Criterio | Métrica y fórmula | Umbral |
|----|----------|-------------------|--------|
| CA-01 | Operaciones básicas cubiertas | Operaciones (crear, consultar, actualizar estado, eliminar) con al menos un caso aprobado / 4 | 100 % |
| CA-02 | Defectos graves abiertos | Defectos abiertos de severidad crítica o alta | 0 |
| CA-03 | Casos aprobados | Casos aprobados / casos ejecutados (ejecución final); además, todos los de prioridad alta aprobados | ≥ 80 % |
| CA-04 | Tasa de ejecución | Casos ejecutados / casos planificados | 100 % |
| CA-05 | Recuperación | Escenarios (archivo ausente, JSON truncado, estructura no reconocida) superados sin caída y con copia del archivo dañado | 3 de 3 |
| CA-06 | Métrica técnica: cobertura | Cobertura de sentencias y de ramas de `src/` medida con Jest | ≥ 85 % y ≥ 80 % |
| CA-07 | Reproducibilidad | Un clon limpio ejecuta `npm ci && npm test` sin fallos siguiendo el README | Sí |

**Regla de decisión.** *Aceptable:* se cumplen todos los criterios y no quedan defectos abiertos de severidad media o mayor ni condiciones de uso. *Aceptable con condiciones:* se cumplen todos los criterios, pero quedan defectos de severidad baja o riesgos residuales que obligan a restringir el uso o a planificar mejoras. *Requiere correcciones:* falla al menos un criterio.

**Severidad de los defectos.** *Crítica:* corrompe o pierde datos, o la operación afecta a una tarea distinta. *Alta:* una operación básica no está disponible o la aplicación se detiene sin una salida razonable para el usuario. *Media:* se aceptan datos inválidos o el resultado es incorrecto, pero existe una alternativa. *Baja:* comportamiento o mensaje inconsistente que no afecta a los datos.

## 7. Supuestos

- **S-01.** Uso de un solo usuario y un proceso a la vez; no se garantiza el acceso concurrente al archivo.
- **S-02.** Se permite cambiar entre cualquier par de los tres estados (por ejemplo, reabrir una tarea completada).
- **S-03.** Los ids no se reutilizan, aunque la tarea se haya eliminado.
- **S-04.** Ante un archivo dañado se prefiere continuar con una lista vacía, conservando una copia, antes que detener la aplicación; la recuperación del contenido es manual.
