# Informe de rendimiento · Motor de analítica Café Origen v0.2

Este documento describe cómo se comporta el motor de analítica cuando crecen los datos. Las complejidades están justificadas con el código y los tiempos son mediciones reales con 10.000 ventas generadas al azar (`node src/rendimiento.js`). Las funciones rápidas se midieron como el promedio de 200 ejecuciones; clientesRecurrentes, con una sola.

Notación: n es el número de ventas, c el número de ciudades distintas, p el número de productos distintos y r el número de clientes recurrentes.

## Clasificación de las funciones

| Función | Qué hace | Tiempo | Espacio | Justificación | Medido con 10.000 |
|---|---|---|---|---|---|
| valorVenta | Valor de una venta (cantidad × precio) | O(1) | O(1) | Una multiplicación, sin ciclos | Parte de todas las demás |
| totalVendido | Suma el valor de todas las ventas | O(n) | O(1) | Un for...of; solo guarda el total | 0,060 ms |
| unidadesVendidas | Suma las cantidades | O(n) | O(1) | Un for...of; solo guarda las unidades | 0,047 ms |
| ventaMayor | Venta con mayor valor | O(n) | O(1) | Un for...of con 2 operaciones por venta (2n → O(n)); guarda una referencia | 0,081 ms |
| ticketPromedio | Promedio por venta válida | O(n) | O(1) | Un for...of con acumulador y contador | 0,205 ms |
| ventasPorCiudad | Total de una ciudad (ciclo) | O(n) | O(1) | Un for...of; normaliza y compara cada ciudad | 0,352 ms |
| totalVendidoM | totalVendido con reduce | O(n) | O(1) | reduce recorre una vez y no crea arreglos | 0,073 ms |
| unidadesVendidasM | unidadesVendidas con reduce | O(n) | O(1) | reduce recorre una vez | 0,065 ms |
| ventasPorCiudadM | Total de una ciudad con filter, map y reduce | O(n) | O(n) | 3 recorridos (3n → O(n)); filter y map crean arreglos nuevos | 0,382 ms |
| totalPorCiudad | Total vendido por ciudad | O(n) | O(c) | Un recorrido; el diccionario tiene una llave por ciudad, no por venta (peor caso O(n)) | 1,660 ms |
| unidadesPorProducto | Unidades por producto | O(n) | O(p) | Un recorrido; una llave por producto | 0,606 ms |
| rankingPorUnidades | Productos ordenados por unidades | O(n + p log p) | O(p) | Agrupa en O(n), copia la lista con [...] y la ordena con sort | 0,351 ms |
| topProductosPorValor | Los k productos con más valor | O(n + p log p) | O(p) | Agrupa, copia, ordena y corta con slice | 0,546 ms |
| ventasDelDia | Ventas de una fecha | O(n) | O(n) | filter recorre todo y devuelve un arreglo nuevo | 0,184 ms |
| totalCiudadCadena | Total de una ciudad con map, filter, map y reduce | O(n) | O(n) | 4 recorridos (4n → O(n)); crea 3 arreglos intermedios | 0,870 ms |
| totalCiudadUnaPasada | Total de una ciudad en un solo ciclo | O(n) | O(1) | 1 recorrido, sin arreglos intermedios | 0,378 ms |
| clientesRecurrentes | Clientes que compraron más de una vez | O(n²) | O(r) | Dos ciclos anidados: n × (n − 1) / 2 comparaciones, más el includes escondido | 647,004 ms |

## Proyección para 1.000.000 de ventas

De 10.000 a 1.000.000 las ventas se multiplican por 100. Una función O(n) tarda unas 100 veces más; una O(n²), 100² = 10.000 veces más. Con esa regla, a partir de las mediciones:

- Funciones O(n): entre 4,7 ms (unidadesVendidas) y 166 ms (totalPorCiudad). Todas por debajo de un quinto de segundo.
  - totalVendido: 6 ms
  - unidadesVendidas: 4,7 ms
  - ventaMayor: 8,1 ms
  - ticketPromedio: 20,5 ms
  - ventasPorCiudad: 35,2 ms
  - totalVendidoM: 7,3 ms
  - unidadesVendidasM: 6,5 ms
  - ventasPorCiudadM: 38,2 ms
  - totalPorCiudad: 166 ms
  - unidadesPorProducto: 60,6 ms
  - rankingPorUnidades: 35,1 ms
  - topProductosPorValor: 54,6 ms
  - ventasDelDia: 18,4 ms
  - totalCiudadCadena: 87 ms
  - totalCiudadUnaPasada: 37,8 ms
- clientesRecurrentes: 647 ms × 10.000 = 6.470.037 ms, unos 6.470 segundos, o sea **cerca de 1 hora y 48 minutos**.

Esta proyección coincide con la del MiniReto 6, que salió de otra medición (16.000 ventas → unos 105 minutos).

El reporte completo (`reporte.js`) usa solo funciones O(n), así que con un millón de ventas tardaría menos de un segundo. El único reporte que no aguanta es el de clientes recurrentes.

## Riesgos

Ordené las funciones de mayor a menor riesgo con este criterio: primero cuánto crece el tiempo cuando crecen los datos, y después cuánta memoria adicional usan, porque el servidor del marketplace tiene memoria limitada.

1. **clientesRecurrentes (riesgo alto).** Es la única O(n²): cada vez que se duplican las ventas tarda 4 veces más. Ya con 10.000 ventas es mil veces más lenta que las demás, y con un millón pasaría de hora y media.
2. **totalCiudadCadena, ventasPorCiudadM y ventasDelDia (riesgo medio).** Son rápidas, O(n), pero crean arreglos del tamaño de los datos. Con un millón de ventas, la cadena arma 3 arreglos de hasta un millón de elementos (el primero con copias de cada venta) solo para devolver un número. En un servidor con poca memoria eso puede ser un problema.
3. **totalPorCiudad, unidadesPorProducto, rankingPorUnidades y topProductosPorValor (riesgo bajo).** O(n) en tiempo; su memoria depende de cuántas ciudades o productos distintos haya, que son pocos. Solo serían riesgo si esos datos llegaran sucios, por ejemplo con cada ciudad escrita distinto.
4. **totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, sus versiones con reduce y totalCiudadUnaPasada (riesgo muy bajo).** Un recorrido y memoria constante.
5. **valorVenta (sin riesgo).** O(1).

## Plan de optimización: clientesRecurrentes

No la implemento todavía; esta es la idea.

**¿Qué trabajo se repite?** Para cada venta, la función vuelve a recorrer todas las ventas que vienen después, buscando el mismo cliente. Un cliente que aparece en muchas ventas se busca una y otra vez desde cero. Además, cada vez que encuentra una coincidencia recorre el arreglo recurrentes con includes para ver si ya lo había anotado. Es buscar en la misma lista una y otra vez.

**¿Qué información se podría guardar para no buscarla de nuevo?** Cuántas veces ha aparecido cada cliente. Con un objeto como diccionario (o un Map), la llave es el cliente y el valor es su número de compras:

1. Recorrer las ventas una sola vez y, por cada venta, sumar 1 en el diccionario para su cliente. Consultar o actualizar una llave es instantáneo, O(1).
2. Recorrer el diccionario y quedarse con los clientes que tienen más de una compra.

Con eso, la función pasa de O(n²) a O(n) en tiempo, con memoria O(k), donde k es el número de clientes distintos. Si con 10.000 ventas tarda lo mismo que las demás funciones lineales (menos de 1 ms), con un millón tardaría alrededor de una décima de segundo en vez de casi dos horas. Ese es el trabajo del MiniReto 9.
