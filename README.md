# Gestor de tareas · Auditoría de calidad con ISO/IEC 25010 e ISO/IEC/IEEE 29119

**Verificación y Validación de Software · Unidad 4: Normas internacionales**
Autor: Luis Duchi

Gestor de tareas por línea de comandos en Node.js con persistencia en JSON, validación de entradas y manejo de errores. El diseño está en [`docs/03-arquitectura.md`](docs/03-arquitectura.md).

## Estructura

```
├── src/
│   ├── cli.js            # interfaz de línea de comandos y códigos de salida
│   ├── gestor.js         # reglas de negocio (crear, listar, obtener, actualizar estado, eliminar)
│   ├── validacion.js     # validación de entradas y catálogos
│   ├── repositorio.js    # persistencia JSON, recuperación y escritura atómica
│   └── errores.js        # errores del dominio
├── tests/                # pruebas Jest (CP-01 … CP-14)
└── docs/                 # fases A a E, defectos y evidencias
```

## Instalación y pruebas

Requiere Node.js 18 o superior y npm (probado con Node.js v24.22.1 y npm 11.21.1 en Linux).

```bash
git clone https://github.com/lduchi02/vvs-u4-auditoria-calidad.git
cd vvs-u4-auditoria-calidad
npm ci                   # instala las dependencias exactas de package-lock.json
npm test                 # ejecuta la suite completa (jest --runInBand)
npm run test:coverage    # suite + cobertura (falla si baja de 85 % sentencias / 80 % ramas)
```

## Uso

```bash
node src/cli.js crear "Estudiar ISO 25010" --prioridad alta
node src/cli.js crear "Escribir README" --descripcion "Pasos reproducibles"
node src/cli.js listar
node src/cli.js listar --estado pendiente
node src/cli.js ver 2
node src/cli.js estado 1 en_progreso      # pendiente | en_progreso | completada
node src/cli.js eliminar 2
node src/cli.js ayuda
```

También funciona `npm run tareas -- <comando>`. Las tareas se guardan en `data/tareas.json`; para usar otro archivo:

```bash
TAREAS_ARCHIVO=/ruta/mis-tareas.json node src/cli.js listar
```

| Código de salida | Significado |
|------------------|-------------|
| 0 | Operación correcta |
| 1 | Dato inválido, id inexistente o comando desconocido |
| 2 | No se pudo leer o escribir el archivo de datos |

Si el archivo de datos está dañado, la aplicación guarda una copia `tareas.json.corrupto-<fecha>`, muestra un aviso y continúa con una lista vacía.
