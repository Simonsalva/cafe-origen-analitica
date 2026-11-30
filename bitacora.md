# Bitácora · Café Origen Analítica

## MiniReto 1 · Primer tueste

### Exploración

Corrí `node src/explorar.js` para mirar la muestra antes de tocar nada. Esto fue lo que vi:

- Hay 12 registros en total.
- El primero es el id 1: Origen Huila 500 g, vendido en Medellín.
- El último es el id 12: Origen Nariño 250 g, vendido en Bogotá.
- En la posición 4 está Origen Sierra 500 g. Al principio esperaba ver el id 4, pero es el id 5, porque los índices del arreglo empiezan en 0.

### Diccionario de datos

Revisé la tabla registro por registro para entender qué guarda cada propiedad:

- **id** (number): el número único de cada venta.
- **fecha** (string): el día de la venta en formato AAAA-MM-DD. Ojo: es texto, no un tipo fecha.
- **cliente** (string): el código del cliente que compró (C01, C02…).
- **producto** (string): el nombre del producto vendido.
- **ciudad** (string): la ciudad donde se hizo la venta.
- **cantidad** (number): cuántas unidades salieron en esa venta.
- **precio** (number): lo que cuesta una unidad, en pesos colombianos.

Algo que noté: el valor de cada venta no viene en los datos. Lo tengo que calcular yo multiplicando `cantidad × precio`.

### Casos borde detectados

Mirando con calma encontré cuatro cosas raras en los datos. Esto fue lo que decidí con cada una:

**1. Una ciudad escrita en minúscula.**
En el id 5 dice "medellín " (en minúscula y con un espacio al final) en vez de "Medellín". Si comparo tal cual, el programa la contaría como otra ciudad. Antes de comparar o agrupar voy a normalizar con `trim()` y `toLowerCase()`, para que cuente como Medellín.

**2. Una venta con cantidad 0.**
El id 8 (Origen Huila 500 g en Cali) tiene cantidad 0. No la borro de los datos, pero tampoco la cuento como venta válida: su valor es 0 y no entra en el ticket promedio.

**3. Clientes que compran varias veces.**
C01 aparece 3 veces (ids 1, 4 y 11), y C02 y C03 aparecen 2 veces cada uno. No es un error, pero hay que tenerlo en cuenta: son 12 ventas pero solo 8 clientes. Cuando una pregunta hable de clientes, los cuento sin repetir.

**4. La fecha es texto.**
Todas las fechas son strings. Para comparar días uso el texto completo ("2026-09-04") sin convertirlo, porque el formato AAAA-MM-DD ya sirve para eso.

Dejé `datos.js` tal como vinieron los datos, con sus errores. La limpieza la hago en las funciones, no en los datos, para que sea una decisión mía y no un accidente.

## MiniReto 2 · Los números del día

### Plan antes de programar

Antes de tocar `analitica.js` escribí en palabras cómo voy a calcular cada indicador. Para cada uno me hice las mismas cuatro preguntas: qué recorro, qué condición aplico, qué acumulo y con qué valor arranco.

**valorVenta(venta)**
No recorre nada. Recibe una sola venta y devuelve cantidad × precio. Es la pieza base: todas las demás funciones la usan en vez de multiplicar por su cuenta.

**totalVendido(ventas)**
Patrón acumulador.
- Arranco con total en 0.
- Recorro todas las ventas.
- En cada una le sumo valorVenta(venta) al total.
- No necesito condición: la venta con cantidad 0 suma 0, así que no daña el resultado.
- Al final devuelvo el total.

Con la muestra debería dar 985.000.

**unidadesVendidas(ventas)**
También es un acumulador, pero de unidades en vez de plata.
- Arranco con unidades en 0.
- Recorro todas las ventas y le sumo la cantidad de cada una.
- Devuelvo las unidades.

**ventaMayor(ventas)**
Patrón máximo. Lo que devuelvo es el registro completo, no solo el número.
- Arranco con mayor en null, que significa "todavía no he visto ninguna venta".
- Recorro las ventas.
- Si mayor es null, o si el valor de esta venta es más grande que el valor de mayor, guardo esta venta como la nueva mayor.
- Al final devuelvo mayor.

Pensé en arrancar con la primera venta del arreglo, pero si el arreglo viene vacío no hay primera venta. Por eso arranco en null: con un arreglo vacío la función devuelve null, que quiere decir "no hay venta mayor", en vez de reventar.

**ticketPromedio(ventas)**
Aquí uso dos patrones al mismo tiempo: un acumulador y un contador.
- Arranco con total en 0 y validas en 0.
- Recorro las ventas.
- Solo si la cantidad es mayor que 0: le sumo valorVenta(venta) al total y le sumo 1 a validas.
- Si al final validas es 0, devuelvo 0. Si no, devuelvo total ÷ validas.

Ese "si validas es 0" es lo más importante del plan: sin esa condición, un arreglo vacío termina en 0 ÷ 0 y eso da NaN. Es justo el error que reportó la gerente.

**ventasPorCiudad(ventas, ciudad)**
Acumulador con condición.
- Antes del ciclo normalizo la ciudad que me piden: le quito espacios con trim() y la paso a minúsculas con toLowerCase().
- Arranco con total en 0.
- Recorro las ventas y normalizo también la ciudad de cada una, de la misma forma.
- Si las dos ciudades normalizadas son iguales, le sumo valorVenta(venta) al total.
- Devuelvo el total.

Así "Medellín", "medellín" y "Medellín " terminan siendo la misma ciudad. Tengo que normalizar los dos lados: si solo normalizo uno, la comparación sigue fallando.

Todas las funciones de este reto usan for...of y condicionales. No usé map, filter ni reduce.

### Pruebas con tres entradas

Probé cada función con el arreglo completo, con un arreglo de un solo elemento (la venta del id 1) y con un arreglo vacío. Las pruebas están en `src/prueba.js`.

Arreglo completo:
- totalVendido: 985000
- unidadesVendidas: 21
- ventaMayor: el registro del id 10 (4 × 42000 = 168000)
- ticketPromedio: 89545.45 (985000 entre 11 ventas válidas)
- ventasPorCiudad "Medellín": 356000, y con "  medellín " da lo mismo

Un solo elemento (id 1):
- totalVendido: 84000
- unidadesVendidas: 2
- ventaMayor: el mismo registro del id 1
- ticketPromedio: 84000
- ventasPorCiudad "Medellín": 84000

Arreglo vacío:
- totalVendido: 0
- unidadesVendidas: 0
- ventaMayor: null
- ticketPromedio: 0
- ventasPorCiudad "Medellín": 0

Ninguna falla ni devuelve NaN o undefined.

### Qué decidí para el arreglo vacío

- **totalVendido y unidadesVendidas** devuelven 0. Si no hay ventas, no se vendió nada; el acumulador arranca en 0 y el ciclo no da vueltas.
- **ventaMayor** devuelve null. No puede devolver un registro porque no existe ninguno. Lo reviso al principio de la función, antes de tocar `ventas[0]`, que con el arreglo vacío sería undefined.
- **ticketPromedio** devuelve 0. Sin esa revisión haría 0 ÷ 0 y daría NaN. Elegí 0 porque se lee como "no hubo ventas" y no rompe el reporte.
- **ventasPorCiudad** devuelve 0, igual que totalVendido.

### Traza 1: totalVendido con la muestra completa

Seguí el ciclo a mano, venta por venta:

- Inicio: total = 0
- id 1: 2 × 42000 = 84000 → total = 84000
- id 2: 1 × 26000 = 26000 → total = 110000
- id 3: 1 × 95000 = 95000 → total = 205000
- id 4: 1 × 42000 = 42000 → total = 247000
- id 5: 3 × 45000 = 135000 → total = 382000
- id 6: 2 × 26000 = 52000 → total = 434000
- id 7: 1 × 120000 = 120000 → total = 554000
- id 8: 0 × 42000 = 0 → total = 554000
- id 9: 2 × 45000 = 90000 → total = 644000
- id 10: 4 × 42000 = 168000 → total = 812000
- id 11: 1 × 95000 = 95000 → total = 907000
- id 12: 3 × 26000 = 78000 → total = 985000

Resultado a mano: 985000. El programa da 985000. Coinciden.

### Traza 2: ventasPorCiudad(ventas, "Medellín")

La ciudad buscada queda como "medellín" después de trim() y toLowerCase().

- Inicio: total = 0
- id 1: "Medellín" → "medellín", coincide. Suma 84000 → total = 84000
- id 2, 3: Bogotá y Cali, no coinciden
- id 4: "Medellín" → coincide. Suma 42000 → total = 126000
- id 5: "medellín " → trim() quita el espacio → "medellín", coincide. Suma 135000 → total = 261000
- id 6 a 10: Bogotá, Bogotá, Cali, Cali y Pereira, no coinciden
- id 11: "Medellín" → coincide. Suma 95000 → total = 356000
- id 12: Bogotá, no coincide

Resultado a mano: 356000. El programa da 356000. Coinciden, y confirma que la venta escrita como "medellín " sí entra.

## MiniReto 3 · Del ciclo al método

### Versiones con métodos y verificación

Reescribí tres indicadores con métodos de arreglo: totalVendidoM, unidadesVendidasM y ventasPorCiudadM. Para demostrar que dan lo mismo que los ciclos, `src/verificar.js` corre las dos versiones con los mismos datos y escribe OK o DIFERENTE.

Las probé con el arreglo completo, con un solo elemento y con el arreglo vacío. Las 12 comparaciones salieron OK. En el vacío, reduce no falla porque le di valor inicial 0; sin ese 0, reduce con un arreglo vacío lanza un error.

### Las cinco preguntas en cada función

**totalVendidoM**
- Qué recorro: todas las ventas.
- Qué filtro: nada; la venta con cantidad 0 suma 0.
- Qué transformo: cada venta en su valor (cantidad × precio).
- Qué acumulo: la suma de los valores, con reduce empezando en 0.
- Cómo agrupo: no agrupo, sale un solo número.

**unidadesVendidasM**
- Qué recorro: todas las ventas.
- Qué filtro: nada.
- Qué transformo: cada venta en su cantidad.
- Qué acumulo: la suma de las cantidades, empezando en 0.
- Cómo agrupo: no agrupo.

**ventasPorCiudadM**
- Qué recorro: todas las ventas.
- Qué filtro: solo las de la ciudad pedida, con filter y comparando las dos ciudades ya normalizadas con trim() y toLowerCase().
- Qué transformo: cada venta filtrada en su valor, con map.
- Qué acumulo: la suma de esos valores, con reduce.
- Cómo agrupo: no agrupo, es una sola ciudad.

**totalPorCiudad**
- Qué recorro: todas las ventas.
- Qué filtro: nada.
- Qué transformo: el nombre de la ciudad, para que "medellín " y "Medellín" queden iguales (sin espacios y con la primera letra en mayúscula).
- Qué acumulo: el valor de cada venta en el grupo de su ciudad.
- Cómo agrupo: con un objeto como diccionario, donde la llave es la ciudad y el valor es el total. Salen exactamente cuatro ciudades: Medellín, Bogotá, Cali y Pereira.

**unidadesPorProducto**
- Qué recorro: todas las ventas.
- Qué filtro: nada.
- Qué transformo: nada, uso la cantidad tal cual.
- Qué acumulo: las unidades de cada producto.
- Cómo agrupo: diccionario con el producto como llave.

**rankingPorUnidades**
- Qué recorro: los grupos de unidadesPorProducto, convertidos en lista con Object.entries.
- Qué filtro: nada.
- Qué transformo: cada par [producto, unidades] en un objeto { producto, unidades }.
- Qué acumulo: nada, ordeno de mayor a menor con sort.
- Cómo agrupo: ya viene agrupado por producto.

**topProductosPorValor(ventas, k)**
- Qué recorro: los grupos de valor por producto, con Object.entries.
- Qué filtro: me quedo solo con los primeros k, con slice.
- Qué transformo: cada par en { producto, valor }.
- Qué acumulo: el valor total de cada producto, antes de ordenar.
- Cómo agrupo: diccionario con el producto como llave.

Con k = 3 da: Origen Huila 500 g (294000), Origen Sierra 500 g (225000) y Prensa francesa (190000).

### No modificar el arreglo original

sort cambia el arreglo sobre el que se llama. Por eso nunca lo uso sobre `ventas`: ordeno una copia hecha con el operador de propagación (`[...lista]`). verificar.js guarda el orden de los ids antes y después de llamar a todas las funciones, y confirma que `ventas` sigue en el orden original (1, 2, 3… 12).

## MiniReto 4 · Analítica v0.1

### El reporte

`src/reporte.js` junta todas las funciones en un informe con cuatro secciones: resumen general, ventas por ciudad, unidades por producto y top 3 de productos por valor. Los valores en pesos salen con `toLocaleString("es-CO")`, que pone los puntos de miles ($ 985.000). Para que se lea como un informe, alineé las etiquetas a la izquierda con padEnd y los valores a la derecha con padStart.

Agregué `ventasDelDia(ventas, fecha)`, que filtra las ventas de una fecha. El reporte muestra un día con ventas (2026-09-03: 2 ventas, $ 187.000) y uno sin ventas (2026-09-10). En el día vacío sale "No hubo ventas este día." y los valores en 0, sin errores.

Revisé el reporte completo: no aparece NaN, undefined ni ciudades repetidas.

### Registro de depuración

La gerente reportó dos errores en la versión que le pasó un compañero. Los reproduje en `src/depurar.js`, comparando una versión como la del compañero con la mía.

**Error 1: Bogotá aparece dos veces**
- Síntoma: en las ventas por ciudad sale "Bogotá" dos veces, cada una con una parte del total.
- Entrada que lo produce: dos ventas de Bogotá, una escrita "Bogotá" y otra "Bogotá " (con un espacio al final).
- Hipótesis: el compañero agrupa usando el nombre de la ciudad tal cual viene, y para JavaScript "Bogotá" y "Bogotá " son textos distintos.
- Prueba realizada: corrí una agrupación sin normalizar con esas dos ventas. Salieron dos llaves: "Bogotá" y "Bogotá ". Con mi totalPorCiudad sale una sola: "Bogotá".
- Causa: no se normalizaba el nombre antes de usarlo como llave del diccionario.
- Corrección: totalPorCiudad limpia cada ciudad con trim() y toLowerCase() y luego pone la primera letra en mayúscula. Así "Bogotá", "Bogotá " y "bogotá" caen en el mismo grupo. Lo mismo pasa con "medellín " del id 5.

**Error 2: el ticket promedio da NaN en un día sin ventas**
- Síntoma: al pedir el resumen de un día sin ventas, el ticket promedio sale NaN.
- Entrada que lo produce: ventasDelDia(ventas, "2026-09-10"), que devuelve un arreglo vacío.
- Hipótesis: el promedio se calcula dividiendo entre la cantidad de ventas sin revisar si es 0.
- Prueba realizada: con una función como la del compañero (total ÷ length) el día vacío da 0 ÷ 0 = NaN. Con mi ticketPromedio da 0.
- Causa: división entre 0 cuando no hay ventas.
- Corrección: ticketPromedio cuenta solo las ventas válidas (cantidad mayor que 0) y, si no hay ninguna, devuelve 0 antes de dividir. Además divide entre las ventas válidas y no entre todas, así la venta con cantidad 0 (id 8) no baja el promedio.

Mi versión ya no presenta ninguno de los dos errores, y depurar.js lo demuestra con las mismas entradas que los producían.

# Día 2 · Análisis de algoritmos

## MiniReto 5 · ¿Cuánto cuesta cada reporte?

### Generador de datos

`src/generador.js` tiene `generarVentas(n)`, que arma un arreglo de n ventas con la misma estructura del Día 1 (id, fecha, cliente, producto, ciudad, cantidad, precio). Usa listas fijas de productos con su precio y de ciudades, y elige al azar el producto, la ciudad, el día de septiembre, la cantidad (entre 1 y 5) y el cliente (entre 1 y n/3 clientes distintos, para que haya clientes que repiten). Comprobé que si le pido 10 ventas devuelve exactamente 10.

### Funciones instrumentadas

En `src/instrumentadas.js` hice copias de totalVendido, ventaMayor y totalPorCiudad que reciben un objeto contador y le suman 1 cada vez que visitan una venta o hacen una comparación. El contador es un objeto ({ ops: 0 }) y no un número porque los objetos se pasan por referencia: la función modifica el mismo objeto que tengo afuera y puedo leer el resultado después.

También agregué primeraVenta, que solo devuelve ventas[0], como ejemplo de algo que no depende del tamaño.

### Mi predicción antes de medir

Si n se multiplica por 10:
- totalVendido: visita cada venta una vez, así que las operaciones también se multiplican por 10.
- ventaMayor: por cada venta hace una visita y una comparación, o sea 2 operaciones por venta. Serían 2n, pero igual crece 10 veces.
- totalPorCiudad: visita cada venta una vez y la mete en su grupo. Se multiplica por 10.
- primeraVenta: no recorre nada. Debería quedarse en 1 sin importar n.

### Resultados de medir.js

- n = 100: totalVendido 100, ventaMayor 200, totalPorCiudad 100, primeraVenta 1
- n = 1.000: totalVendido 1.000, ventaMayor 2.000, totalPorCiudad 1.000, primeraVenta 1
- n = 10.000: totalVendido 10.000, ventaMayor 20.000, totalPorCiudad 10.000, primeraVenta 1
- n = 100.000: totalVendido 100.000, ventaMayor 200.000, totalPorCiudad 100.000, primeraVenta 1

Coincidió con lo que predije. Cada vez que n crece 10 veces, las tres funciones que recorren crecen exactamente 10 veces, y primeraVenta no se mueve.

### Clasificación

- **primeraVenta: O(1).** Hace una sola operación, haya 100 o 100.000 ventas.
- **totalVendido: O(n).** Un solo ciclo que pasa una vez por cada venta. En la tabla las operaciones son iguales a n.
- **ventaMayor: O(n).** También es un solo ciclo. Hace 2 operaciones por venta (2n), pero las constantes no cuentan: lo importante es que crece en proporción a n.
- **totalPorCiudad: O(n).** Un ciclo, y meter cada venta en su grupo del diccionario es instantáneo, no depende de cuántas ventas haya.

## MiniReto 6 · El reporte que se volvió lento

### La función es correcta

Agregué clientesRecurrentes al motor tal como la escribió mi compañero. Con los 12 datos del Día 1 devuelve [ 'C01', 'C02', 'C03' ], que son justo los clientes que compraron más de una vez. El problema no es el resultado, es cuánto tarda.

### Traza con 5 ventas

Usé las primeras 5 ventas del Día 1. Sus clientes son: C01, C02, C03, C01, C04.

- i = 0 (C01): compara con C02, C03, C01 y C04. Coincide con el C01 de la posición 3 y lo agrega. 4 comparaciones.
- i = 1 (C02): compara con C03, C01 y C04. Ninguna coincide. 3 comparaciones.
- i = 2 (C03): compara con C01 y C04. 2 comparaciones.
- i = 3 (C01): compara con C04. 1 comparación.
- i = 4 (C04): ya no hay nadie después. 0 comparaciones.

Total: 4 + 3 + 2 + 1 = 10 comparaciones. Resultado: [ 'C01' ].

Generalizando: la primera venta se compara con n − 1, la segunda con n − 2, y así hasta 0. Eso suma n × (n − 1) / 2. Con 5 ventas da 5 × 4 / 2 = 10, igual que la traza.

### Tiempos medidos

Medí con console.time y console.timeEnd en mi computador (`node src/tiempos.js`):

- n = 1.000 → 499.500 comparaciones → 7,4 ms
- n = 2.000 → 1.999.000 comparaciones → 22,9 ms (3,09 veces el anterior)
- n = 4.000 → 7.998.000 comparaciones → 94,4 ms (4,13 veces)
- n = 8.000 → 31.996.000 comparaciones → 413,3 ms (4,38 veces)
- n = 16.000 → 127.992.000 comparaciones → 1.614,6 ms (3,91 veces)

### Qué pasa cuando n se duplica

Cada vez que duplico las ventas, el tiempo se multiplica más o menos por 4. La primera medición (3,09) sale más baja porque con tiempos tan cortos, de pocos milisegundos, pesa más el arranque de Node; desde 4.000 en adelante se estabiliza alrededor de 4.

Eso es lo que se espera de O(n²): si n se duplica, n² se multiplica por 2 × 2 = 4. Las comparaciones de la tabla lo confirman: de 8.000 a 16.000 pasan de 32 millones a 128 millones, exactamente 4 veces más.

### Estimación para volúmenes que todavía no existen

Tomé mi medición más grande (16.000 ventas: 1.614,6 ms para 127.992.000 comparaciones) y saqué cuánto tarda cada comparación: 1.614,6 ÷ 127.992.000 ≈ 0,0000126 ms. Con eso:

- 100.000 ventas → 4.999.950.000 comparaciones → unos 63 segundos (1,1 minutos).
- 1.000.000 de ventas → 499.999.500.000 comparaciones → unos 6.307 segundos, o sea más de 1 hora y 45 minutos.

La de 100.000 da menos de dos minutos, así que se podría correr. La de 1.000.000 no la ejecuté.

Otra forma de verlo: de 100.000 a 1.000.000 las ventas crecen 10 veces, pero el tiempo crece 100 veces (10²).

### El costo oculto: includes

Dentro del ciclo doble está `recurrentes.includes(ventas[i].cliente)`. includes no es gratis: recorre el arreglo recurrentes desde el principio hasta encontrar el cliente, así que es O(r), donde r es cuántos clientes recurrentes llevamos.

Por suerte, en JavaScript el && se detiene si la primera parte es falsa, así que includes solo se ejecuta cuando los dos clientes coinciden. Pero cuando hay muchos clientes que repiten, coinciden muchas veces y recurrentes crece. En el peor caso cada una de esas búsquedas recorre una lista larga, y si uno lo cuenta sin cuidado se ve como un ciclo dentro de un ciclo dentro de un ciclo (O(n³)). Contando con más cuidado, ese trabajo extra sigue siendo del orden de n², pero hace que la función sea todavía más lenta. Por eso en mis mediciones hay saltos de más de 4 veces.

La lección: un método como includes, indexOf o find dentro de un ciclo esconde otro ciclo.

### Conclusión para la gerente

El reporte de clientes recurrentes revisa las ventas comparando cada una contra todas las demás, una por una. Con pocas ventas no se nota, pero cada vez que el historial se duplica, el reporte tarda cuatro veces más. Con las ventas de un año en el marketplace (alrededor de un millón), tardaría más de hora y media, y por eso "se queda pensando". El reporte no está dañado: da el resultado correcto, pero está hecho de una forma que no aguanta el crecimiento. Se puede rehacer para que, en vez de comparar todo contra todo, lleve una lista de los clientes que ya vio. Así tardaría segundos incluso con un millón de ventas. Ese es el siguiente paso.

## MiniReto 7 · Tiempo, memoria y cadenas de métodos

### Las dos versiones

- **totalCiudadCadena(ventas, ciudad):** normaliza las ciudades con map, filtra con filter, calcula el valor con otro map y suma con reduce.
- **totalCiudadUnaPasada(ventas, ciudad):** hace lo mismo con un solo for...of, sin crear arreglos nuevos.

Las comparé en `src/memoria.js` con 10.000 ventas del generador, para las cinco ciudades. Las cinco salieron OK: las dos versiones dan exactamente el mismo valor.

### Recorridos y arreglos intermedios

totalCiudadCadena:
- map de normalización: recorre las n ventas y crea un arreglo nuevo de n elementos, cada uno una copia de la venta con la ciudad limpia.
- filter: recorre esas n y crea otro arreglo con las ventas de la ciudad, que en el peor caso son todas.
- map de valor: recorre las filtradas y crea un arreglo de números.
- reduce: recorre ese último arreglo y devuelve un solo número, sin crear arreglo.
- En total, hasta 4 recorridos y 3 arreglos intermedios.
- Tiempo: O(4n), que se simplifica a O(n). Espacio: O(n).

totalCiudadUnaPasada:
- 1 recorrido y 0 arreglos intermedios. Solo guarda la variable total.
- Tiempo: O(n). Espacio: O(1).

### Por qué las dos son O(n) en tiempo

La cadena recorre el arreglo hasta 4 veces, o sea unas 4n operaciones. Pero Big O mide cómo crece el trabajo, no cuánto vale exactamente. Si las ventas se multiplican por 10, 4n también se multiplica por 10, igual que n. La regla de simplificación dice que las constantes que multiplican se eliminan, así que O(4n) = O(n). Las dos versiones crecen en línea recta; la cadena simplemente es una línea más empinada.

En memoria sí hay una diferencia de tipo: la cadena guarda arreglos que crecen con los datos (O(n)), y la de una pasada usa siempre lo mismo (O(1)).

### Complejidad espacial de todo el motor

Memoria adicional constante, O(1):
- valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad: solo usan unas pocas variables (total, contador, mayor).
- totalVendidoM y unidadesVendidasM: reduce no crea arreglos, solo lleva el acumulado.
- totalCiudadUnaPasada y primeraVenta.
- Las versiones instrumentadas de totalVendido y ventaMayor.

Memoria proporcional a los datos, O(n):
- ventasPorCiudadM y totalCiudadCadena: filter y map crean arreglos nuevos.
- ventasDelDia: filter devuelve un arreglo nuevo con las ventas del día; si todas son del mismo día, tiene n elementos.
- clientesRecurrentes: el arreglo recurrentes puede llegar a tener hasta n/2 clientes.
- generarVentas: crea el arreglo de n ventas.

Los dos casos a los que hay que prestar atención:
- **totalPorCiudad** (y unidadesPorProducto): el diccionario tiene una llave por ciudad (o por producto), no por venta. Su tamaño depende de cuántas ciudades distintas haya (c), no de cuántas ventas: es O(c). Con nuestras 4 o 5 ciudades es prácticamente constante, aunque haya un millón de ventas. Pero si cada venta tuviera una ciudad distinta, el diccionario crecería hasta n, así que en el peor caso es O(n).
- **topProductosPorValor** (y rankingPorUnidades): arma el diccionario de productos, lo convierte en lista con Object.entries, la copia con [...lista] para que sort no dañe nada, y al final slice crea otra lista de k. Todo eso depende del número de productos distintos (p), no de las ventas: O(p) en espacio. En tiempo es O(n) para agrupar más O(p log p) para ordenar.

### Qué versión dejo en el motor

Dejo **totalCiudadUnaPasada**. La cadena se lee muy bien, porque cada paso dice lo que hace. Pero el motor va a correr en el servidor del marketplace, que tiene memoria limitada, y con un millón de ventas la cadena crearía tres arreglos de hasta un millón de elementos solo para devolver un número. La versión de una pasada da el mismo resultado, en el mismo orden de tiempo, sin gastar memoria extra, y sigue siendo fácil de leer porque es el mismo patrón acumulador del Día 1. La cadena la dejo en el código solo como comparación.

## MiniReto 8 · Analítica v0.2

Junté todo el análisis del día en `RENDIMIENTO.md`: la tabla con las 16 funciones del motor (tiempo, espacio, justificación y tiempo medido con 10.000 ventas), la proyección para un millón de ventas, el orden de riesgos y el plan de optimización para clientesRecurrentes.

Para las mediciones hice `src/rendimiento.js`, que genera 10.000 ventas y mide cada función. Las funciones lineales se demoran tan poco que una sola medición sale muy variable, así que las corrí 200 veces y saqué el promedio. clientesRecurrentes la corrí una vez porque tarda más de medio segundo.

Lo que más me llamó la atención: con 10.000 ventas, clientesRecurrentes tardó 647 ms y la función lineal más lenta, totalPorCiudad, 1,66 ms. Ya es casi 400 veces más lenta, y la diferencia crece con los datos. Con un millón de ventas, todas las lineales siguen por debajo de un quinto de segundo y clientesRecurrentes pasa de hora y media.

### Revisión de un compañero

(Pendiente: aquí va la observación de un compañero del clan sobre RENDIMIENTO.md y mi respuesta.)

# Día 3 · Estrategias de resolución

## MiniReto 9 · Clientes recurrentes en tiempo lineal

### 1. Entender

- Entrada: el arreglo de ventas. De cada venta solo me importa el campo cliente.
- Salida: la lista de clientes que aparecen en más de una venta, cada uno una sola vez.
- Restricciones: el marketplace exige menos de un segundo con 100.000 ventas. El orden de la lista no importa.

### 2. Ejemplos y casos borde

- Datos del Día 1: C01 aparece 3 veces, C02 y C03 aparecen 2 veces cada uno, los demás 1 vez. Resultado esperado: C01, C02 y C03.
- Arreglo vacío: no hay clientes, la lista sale vacía.
- Todas las ventas de clientes distintos: la lista sale vacía.
- Un cliente que compra 5 veces: debe salir una sola vez, no 4.

### 3. Fuerza bruta y su complejidad

Es la versión original del compañero: compara cada venta con todas las siguientes (n × (n − 1) / 2 comparaciones) y además busca con includes en la lista de recurrentes. Es O(n²). En el MiniReto 6 medí que con 100.000 ventas tardaría alrededor de un minuto, y con un millón, más de hora y media.

### 4. Idea de optimización

El trabajo que se repite es volver a buscar el mismo cliente una y otra vez. En vez de buscar, puedo recordar: si llevo un registro de los clientes que ya vi, cada venta solo tiene que preguntar "¿ya vi a este cliente?", y un Set o un Map responden eso al instante, en O(1), sin recorrer nada.

### 5. Implementar

- **clientesRecurrentesSet:** recorre las ventas una vez con dos Set. Si el cliente ya está en vistos, lo agrego a recurrentes; si no, lo agrego a vistos. Como un Set no guarda repetidos, aunque un cliente compre 5 veces queda una sola vez en recurrentes.
- **comprasPorCliente:** recorre las ventas una vez con un Map donde la llave es el cliente y el valor, su número de compras. Además de los recurrentes, este Map sirve para otras preguntas, como quién compró más.
- **clientesRecurrentesMap:** recorre el Map de comprasPorCliente y se queda con los clientes que tienen más de 1 compra.

### 6. Probar

`src/recurrentes.js` compara las tres versiones ordenando los resultados, porque el orden puede cambiar entre versiones.

- Datos del Día 1: las tres devuelven C01, C02 y C03. OK.
- 5.000 ventas generadas: las tres devuelven los mismos 1.338 clientes recurrentes. OK.

Tiempos medidos en mi computador:

- 1.000 ventas: original 8,1 ms · Set 0,2 ms · Map 0,28 ms
- 10.000 ventas: original 558,42 ms · Set 1,01 ms · Map 1,26 ms
- 100.000 ventas: original no se ejecuta (estimada en más de un minuto) · Set 16,54 ms · Map 13,85 ms

Con console.time, el Set dio 0,118 ms, 1,421 ms y 21,906 ms.

Al pasar de 1.000 a 10.000 ventas, la original creció unas 69 veces y va camino de las 100 que se esperan de O(n²). Las nuevas crecen más o menos 10 veces por cada 10 veces más datos (de 1,01 a 16,54 ms y de 1,26 a 13,85 ms), que es crecimiento lineal. El primer salto (de 0,2 a 1,01 ms) se ve más irregular porque con tiempos tan pequeños pesa más el calentamiento de Node que el trabajo real.

Con 100.000 ventas, las dos versiones nuevas tardan menos de 20 ms, muy por debajo del segundo que pide el marketplace. Con 10.000 ventas, la versión con Set es unas 550 veces más rápida que la original.

### Intercambio entre tiempo y memoria

La optimización no es gratis: cambiamos tiempo por memoria. La versión original solo guardaba la lista de recurrentes. Las nuevas guardan además un registro de todos los clientes que han visto: el Set vistos o el Map de compras. Si cada venta fuera de un cliente distinto, ese registro tendría n elementos, así que la memoria adicional es O(n). En nuestros datos hay unos n/3 clientes distintos, que sigue siendo proporcional a n.

Vale la pena: pasar de casi dos horas a unos milisegundos cuesta guardar una lista de códigos de cliente, que es poca memoria. Es el intercambio típico de estas estrategias: gastar algo de memoria para no repetir trabajo.

## MiniReto 10 · Combos de regalo y frecuencias

### Catálogo

En `src/catalogo.js` quedó el catálogo de 8 productos como arreglo de objetos con producto y precio, en el mismo orden de la tabla del equipo comercial.

### comboRegalo: el patrón del complemento

**Fuerza bruta (comboRegaloBruta).** Prueba todos los pares: cada producto con todos los que vienen después, y revisa si suman el valor de la tarjeta. Con p productos son p × (p − 1) / 2 pares, o sea O(p²). Con 8 productos son 28 pares, pero si el catálogo creciera a miles de productos se volvería lento.

**Versión optimizada (comboRegalo).** En vez de probar todos los pares, para cada producto me pregunto: ¿qué precio le falta para llegar al valor? Ese es el complemento (valor − precio). Guardo en un Map los precios que ya vi (llave: precio, valor: el producto) y pregunto si el complemento ya está. Recorre el catálogo una sola vez, y preguntar al Map es O(1).

Un detalle: guardo el producto en el Map después de preguntar por su complemento, no antes. Así un producto nunca se empareja consigo mismo, y la tarjeta siempre lleva dos productos distintos.

**Traza para 87.000:**
- Origen Nariño 250 g (26.000): le faltan 61.000. ¿Está 61.000 en el Map? No (está vacío). Guardo 26.000.
- Origen Huila 500 g (42.000): le faltan 45.000. ¿Está? No. Guardo 42.000.
- Origen Sierra 500 g (45.000): le faltan 42.000. ¿Está? Sí, es Origen Huila 500 g. Devuelvo Huila 500 g + Sierra 500 g y termino.

Solo necesitó 3 de los 8 productos.

**Pruebas:**
- 87.000 → Origen Huila 500 g (42.000) + Origen Sierra 500 g (45.000)
- 61.000 → Origen Nariño 250 g (26.000) + Taza de cerámica (35.000)
- 50.000 → null, porque ningún par suma exactamente eso
- Catálogo vacío → null

La fuerza bruta y la optimizada dieron los mismos resultados en los tres valores.

### productoEstrellaPorCiudad: conteo de frecuencias

Recorro las ventas una vez con un Map por ciudad: la llave de afuera es la ciudad (normalizada, para que "medellín " cuente como Medellín) y adentro hay otro Map que cuenta cuántas veces aparece cada producto. Después, en cada ciudad, me quedo con el producto que más veces aparece.

Decisiones:
- **Ventas con cantidad 0:** no cuentan como aparición, porque no fueron ventas reales (es el mismo criterio del ticket promedio). Por eso la venta del id 8 no suma para Cali.
- **Regla de desempate:** si dos productos aparecen las mismas veces, gana el que apareció primero en las ventas de esa ciudad. Funciona solo porque un Map recuerda el orden en que entraron las llaves y yo solo reemplazo al mejor cuando otro lo supera (mayor estricto), no cuando lo empata.

Resultado con los datos del Día 1:
- Medellín: Origen Huila 500 g (2 veces)
- Bogotá: Origen Nariño 250 g (3 veces)
- Cali: Prensa francesa (1 vez). Empata con Origen Sierra 500 g, pero la Prensa apareció primero (id 3, antes que el id 9).
- Pereira: Origen Huila 500 g (1 vez)

Con un arreglo vacío devuelve un objeto vacío.

### primerClienteUnico: dos recorridos y un Map

1. Primer recorrido: cuento las compras de cada cliente con comprasPorCliente (el Map del MiniReto 9).
2. Segundo recorrido: vuelvo a pasar por las ventas en orden y devuelvo el primer cliente cuya cuenta sea 1.

Necesito dos recorridos porque, mientras voy en el primero, todavía no sé si un cliente va a volver a aparecer más adelante.

Con los datos del Día 1 devuelve **C04**: C01, C02 y C03 aparecen antes pero compraron más de una vez, y C04 (id 5) es el primero que compró solo una. Con un arreglo vacío devuelve null.

### Complejidades

- **comboRegalo: O(p)** en tiempo, porque recorre el catálogo una sola vez y cada consulta al Map es O(1). Memoria O(p) por el Map de precios vistos. La fuerza bruta era O(p²).
- **productoEstrellaPorCiudad: O(n)**. Un recorrido de las ventas, y después un recorrido de los conteos, que tienen como mucho c × p entradas (ciudades por productos), mucho menos que n. Memoria O(c × p).
- **primerClienteUnico: O(n)**. Dos recorridos son 2n, y la constante se elimina. Memoria O(k), con k clientes distintos.

## MiniReto 11 · La mejor racha y el presupuesto exacto

### Mejor semana: fuerza bruta

mejorSemanaBruta(dias, k) arranca en cada día posible y suma los k días siguientes desde cero. Hay n − k + 1 bloques y cada uno suma k números, así que hace unas (n − k + 1) × k sumas: O(n × k). Cuando k es pequeño no se nota, pero si k crece (un mes en vez de una semana) el trabajo crece con él.

### Mejor semana: ventana deslizante

mejorSemana(dias, k) suma solo la primera ventana (los primeros k días). Después la "desliza" un día a la vez: suma el día que entra y resta el que sale. Cada movimiento cuesta dos operaciones, sin importar cuánto valga k. Devuelve el total máximo y el índice del día en que empieza esa semana.

Las tres primeras posiciones con los datos de septiembre (k = 7, en miles de pesos):

```
Días:     1    2    3    4    5    6    7    8    9   10
        320  410  280  390  510  620  700  300  290  450

Pos 1:  [320  410  280  390  510  620  700]                  = 3.230
Pos 2:       [410  280  390  510  620  700  300]             = 3.230 − 320 + 300 = 3.210
Pos 3:            [280  390  510  620  700  300  290]        = 3.210 − 410 + 290 = 3.090
```

En la posición 2 sale el 320 (día 1) y entra el 300 (día 8); en la 3 sale el 410 (día 2) y entra el 290 (día 9). No vuelvo a sumar los 5 días del medio.

**La mejor semana de septiembre** empieza en el índice 23, o sea el **24 de septiembre**, y va hasta el 30: 440 + 500 + 590 + 650 + 720 + 400 + 370 = **3.670 mil pesos** ($ 3.670.000). Es la semana que la gerente debería mirar para repetir en diciembre.

**Caso borde:** si k es mayor que el número de días (por ejemplo 40 con 30 días), no hay ninguna semana completa y las dos funciones devuelven null.

**Comparación:**
- Septiembre: las dos versiones devuelven { total: 3670, inicio: 23 }. OK.
- 100.000 días generados al azar, con k = 7: las dos coinciden. Bruta 2,00 ms, ventana 0,84 ms.
- 100.000 días con k = 30: coinciden. Bruta 4,28 ms, ventana 0,30 ms.

Al pasar de k = 7 a k = 30, la fuerza bruta se demoró más del doble, porque cada bloque suma más días. La ventana tardó lo mismo o menos, porque no depende de k: siempre hace un movimiento por día.

### Par más cercano al presupuesto: dos punteros

parMasCercano(precios, presupuesto) primero copia y ordena los precios de menor a mayor (sort numérico, sin tocar el catálogo original). Después pone un puntero a la izquierda (el más barato) y otro a la derecha (el más caro):

- Si la suma se pasa del presupuesto, muevo el de la derecha hacia el centro. Ese producto caro no cabe ni siquiera con el más barato que queda, así que no sirve con ninguno y lo descarto.
- Si la suma cabe, la guardo si es la mejor hasta ahora y muevo el de la izquierda. Para ese producto barato ya encontré la pareja más cara que le cabe; si moviera la derecha, la suma solo bajaría. Para buscar algo más cercano al presupuesto necesito un producto barato un poco más caro.
- Paro cuando los punteros se encuentran.

Precios ordenados: Filtros 18.000 · Nariño 26.000 · Taza 35.000 · Huila 500 g 42.000 · Sierra 45.000 · Huila 1 kg 79.000 · Prensa 95.000 · Molino 120.000.

**Traza para 100.000:**
- Filtros (18.000) + Molino (120.000) = 138.000. Se pasa: muevo la derecha.
- Filtros + Prensa (95.000) = 113.000. Se pasa: muevo la derecha.
- Filtros + Huila 1 kg (79.000) = 97.000. Cabe; es la mejor hasta ahora. Muevo la izquierda.
- Nariño (26.000) + Huila 1 kg = 105.000. Se pasa: muevo la derecha.
- Nariño + Sierra (45.000) = 71.000. Cabe, pero no supera 97.000. Muevo la izquierda.
- Taza (35.000) + Sierra = 80.000. Cabe, no supera. Muevo la izquierda.
- Huila 500 g (42.000) + Sierra = 87.000. Cabe, no supera. Muevo la izquierda.
- Los punteros se encuentran en Sierra: termino.

Resultado: **Filtros de papel x100 + Origen Huila 1 kg = 97.000**, lo más cerca de 100.000 sin pasarse.

**Pruebas:**
- 100.000 → Filtros de papel x100 + Origen Huila 1 kg = 97.000
- 140.000 → Origen Sierra 500 g + Prensa francesa = 140.000 (exacto)
- 40.000 → null. Los dos productos más baratos (18.000 + 26.000 = 44.000) ya se pasan, así que no hay solución.

Nunca supera el presupuesto, porque solo guardo una suma cuando cabe.

### Complejidades

- **mejorSemanaBruta: O(n × k).** Para cada uno de los n − k + 1 inicios suma k días.
- **mejorSemana: O(n).** La primera ventana cuesta k sumas y cada uno de los n − k movimientos cuesta 2 operaciones: k + 2(n − k), que es menor que 2n, o sea O(n). Memoria O(1).
- **parMasCercano: O(n log n).** Ordenar cuesta O(n log n) y los dos punteros recorren el arreglo una sola vez, O(n), porque en cada paso uno de los dos avanza y nunca retroceden. El total lo manda el ordenamiento: O(n log n + n) = O(n log n). Memoria O(n) por la copia ordenada. Si los precios ya vinieran ordenados, sería O(n).

## MiniReto 12 · Analítica v1.0: lanzamiento

### Reporte final

`src/reporte.js` ahora usa solo las versiones optimizadas y tiene 9 secciones: resumen general, ventas por ciudad, unidades por producto, top 3 por valor, clientes recurrentes, producto estrella por ciudad, combo para la tarjeta regalo, cliente para cupón y mejor semana. Lee un parámetro con process.argv: sin número usa el historial real del Día 1, y con un número genera esa cantidad de ventas (`node src/reporte.js 100000`).

Para la mejor semana con datos generados agregué totalesPorDia, que agrupa las ventas por fecha con un Map y devuelve los totales en orden, listos para la ventana deslizante. Con los datos reales usa los totales de septiembre que nos pasó la gerente.

Guardé el reporte anterior como `src/reporte-v01.js` para poder compararlos.

### Mediciones

- `node src/reporte.js` (12 ventas reales): todas las secciones, 32,6 ms.
- `node src/reporte.js 100000`: todas las secciones, 154,8 ms. El límite era 5 segundos.
- `node src/comparar.js`: con 10.000 ventas, v0.1 tardó 0,82 s y v1.0, 0,14 s. Con 100.000, v0.1 tardó 123,68 s y v1.0, 0,26 s: 475 veces más rápida.

Actualicé RENDIMIENTO.md con las funciones nuevas y la comparación, y convertí el README en la documentación del producto.

### Verificación con un clon limpio

Para comprobar que el repositorio funciona desde cero, lo cloné en otra carpeta y corrí el reporte sin instalar nada:

```
git clone https://github.com/Simonsalva/cafe-origen-analitica.git prueba-clon
cd prueba-clon
node src/reporte.js 100000
```

# Cierre de la semana

## Lo que construí en cada MiniReto

1. **Primer tueste:** el repositorio, el historial de 12 ventas como arreglo de objetos, el script de exploración, el diccionario de datos y los casos borde (ciudad en minúscula y con espacio, cantidad 0, clientes que repiten, fecha como texto).
2. **Los números del día:** los indicadores básicos con for...of (total, unidades, venta mayor, ticket promedio, ventas por ciudad) con los patrones acumulador, contador y máximo, probados con arreglo completo, de un elemento y vacío.
3. **Del ciclo al método:** las versiones con map, filter y reduce, verificadas contra los ciclos; las agrupaciones por ciudad y producto con diccionarios, y el top 3 sin modificar el arreglo original.
4. **Analítica v0.1:** el primer reporte por consola en pesos colombianos y la depuración de los dos errores de la gerente (Bogotá duplicada y ticket NaN).
5. **¿Cuánto cuesta cada reporte?:** el generador de datos, el contador de operaciones y la primera clasificación Big O.
6. **El reporte que se volvió lento:** el diagnóstico de clientes recurrentes como O(n²), con tiempos reales, estimaciones y el costo oculto de includes.
7. **Tiempo, memoria y cadenas:** la comparación entre la cadena de métodos y una sola pasada, y la complejidad espacial de todo el motor.
8. **Analítica v0.2:** RENDIMIENTO.md con complejidades, proyección, riesgos y el plan de optimización.
9. **Clientes recurrentes en tiempo lineal:** las versiones con Set y Map, de casi dos horas proyectadas a milisegundos.
10. **Combos y frecuencias:** el combo de regalo con complementos, el producto estrella por ciudad y el primer cliente único.
11. **La mejor racha y el presupuesto:** la mejor semana con ventana deslizante y el par más cercano al presupuesto con dos punteros.
12. **Analítica v1.0:** el reporte final con todas las optimizaciones, la comparación v0.1 contra v1.0 y la documentación del producto.

## La estrategia de cada optimización

- **Clientes recurrentes (MiniReto 9) · Set y Map de vistos.** Señal del problema: "¿ya apareció antes?". En vez de volver a buscar en la lista, recuerdo lo que ya vi en una estructura que responde en O(1). De O(n²) a O(n).
- **Combo de regalo (MiniReto 10) · búsqueda del complemento.** Señal: "dos elementos que sumen un valor". Para cada producto pregunto si ya vi el precio que le falta. De O(p²) a O(p).
- **Producto estrella y cliente único (MiniReto 10) · conteo de frecuencias.** Señal: "el que más se repite" o "el que aparece una sola vez". Cuento con un Map en un recorrido y después consulto los conteos.
- **Mejor semana (MiniReto 11) · ventana deslizante.** Señal: "k elementos consecutivos". Reutilizo la suma anterior: sumo el que entra y resto el que sale. De O(n × k) a O(n).
- **Par más cercano al presupuesto (MiniReto 11) · dos punteros.** Señal: "dos elementos en un arreglo ordenado con una condición de suma". Ordeno y acerco los punteros desde los extremos, descartando en cada paso un producto que ya no puede servir. O(n log n) por el ordenamiento.
- **Total de una ciudad (MiniReto 7) · una sola pasada.** Señal: memoria limitada. Junto en un ciclo lo que hacía una cadena de cuatro métodos, sin arreglos intermedios.

La idea que se repite en todas: optimizar no fue escribir código más difícil, fue dejar de hacer el trabajo que ya estaba hecho.
