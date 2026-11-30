# Café Origen · Motor de analítica v1.0

Motor de analítica de ventas para Café Origen, una tostadora de café de especialidad de Medellín que vende en tienda, en ferias y por pedidos en línea. Toma el historial de ventas y responde las preguntas de negocio de la gerencia y del equipo comercial desde la consola, en menos de un segundo incluso con 100.000 ventas.

Proyecto desarrollado en Riwi (Algoritmia 2) para Nodo Digital.

## Requisitos

- Node.js versión LTS (18 o superior). No necesita instalar paquetes.
- Git, para clonar el repositorio.

## Instalación

```bash
git clone https://github.com/Simonsalva/cafe-origen-analitica.git
cd cafe-origen-analitica
```

## Cómo ejecutarlo

Reporte completo con el historial real (12 ventas):

```bash
node src/reporte.js
```

Reporte con n ventas generadas al azar, por ejemplo 100.000:

```bash
node src/reporte.js 100000
```

Otros scripts:

```bash
node src/explorar.js       # exploración del historial real
node src/prueba.js         # indicadores con arreglo completo, de un elemento y vacío
node src/verificar.js      # compara versiones con ciclos y con métodos
node src/depurar.js        # reproduce los dos errores reportados por la gerente
node src/medir.js          # conteo de operaciones con 100 a 100.000 ventas
node src/tiempos.js        # tiempos de la versión O(n²) de clientes recurrentes
node src/memoria.js        # cadena de métodos contra una sola pasada
node src/rendimiento.js    # tiempos de todas las funciones con 10.000 ventas
node src/recurrentes.js    # clientes recurrentes: original, Set y Map
node src/comerciales.js    # combo de regalo y frecuencias
node src/temporales.js     # mejor semana y par más cercano al presupuesto
node src/comparar.js       # tiempo total del reporte v0.1 contra v1.0
```

## Qué preguntas responde

Indicadores generales:
- ¿Cuánto se vendió y cuántas unidades salieron?
- ¿Cuál fue la venta más grande?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?

Ciudades y productos:
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los tres productos que más dinero generaron?
- ¿Cuál es el producto estrella de cada ciudad?

Clientes:
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el primer cliente que compró una sola vez (para enviarle un cupón)?

Campañas y tiempo:
- ¿Qué dos productos distintos suman exactamente el valor de la tarjeta regalo de $ 87.000?
- ¿Cuál fue la mejor semana de ventas del mes?
- ¿Qué dos productos se acercan más a un presupuesto sin pasarse?

## Estructura del proyecto

```
cafe-origen-analitica/
├── README.md           documentación del producto
├── RENDIMIENTO.md      complejidades, mediciones y comparación v0.1 vs v1.0
├── bitacora.md         planes, pruebas, trazas, depuración y cierre de la semana
└── src/
    ├── datos.js          historial real de 12 ventas
    ├── catalogo.js       productos y precios
    ├── ventasDiarias.js  totales diarios de septiembre
    ├── generador.js      genera n ventas al azar
    ├── analitica.js      todas las funciones de análisis
    ├── instrumentadas.js versiones con contador de operaciones
    ├── reporte.js        reporte v1.0
    ├── reporte-v01.js    reporte v0.1 (para comparar)
    └── ...               scripts de pruebas y mediciones
```

## Rendimiento

El reporte v1.0 con 100.000 ventas tarda menos de un segundo. Ninguna función del reporte es O(n²). Los detalles y la comparación con la v0.1 están en `RENDIMIENTO.md`.
