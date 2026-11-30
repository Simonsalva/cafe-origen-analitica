# Café Origen · Motor de analítica v0.1

Motor de analítica de ventas para Café Origen, una tostadora de café de especialidad de Medellín. Toma el historial de ventas y responde preguntas de negocio desde la consola, sin hojas de cálculo.

## Requisitos

- Node.js (versión LTS)

## Cómo ejecutarlo

Desde la carpeta del proyecto:

```bash
node src/reporte.js     # reporte completo de ventas
node src/explorar.js    # exploración de los datos
node src/verificar.js   # compara las versiones con ciclos y con métodos
node src/prueba.js      # pruebas con arreglo completo, de un elemento y vacío
node src/depurar.js     # reproduce los dos errores reportados por la gerente
```

## Qué preguntas responde

- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuál fue la venta más grande?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los tres productos que más dinero generaron?
- ¿Cómo le fue a un día en particular, incluso si no hubo ventas?

## Estructura

- `src/datos.js`: historial de ventas como arreglo de objetos.
- `src/analitica.js`: funciones de análisis.
- `src/reporte.js`: reporte de negocio por consola.
- `src/explorar.js`, `src/verificar.js`, `src/prueba.js`, `src/depurar.js`: exploración, verificación y pruebas.
- `bitacora.md`: planes en pseudocódigo, pruebas, trazas, casos borde y registro de depuración.
