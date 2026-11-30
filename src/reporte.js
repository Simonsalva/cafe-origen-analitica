const ventasReales = require("./datos");
const catalogo = require("./catalogo");
const ventasDiarias = require("./ventasDiarias");
const { generarVentas } = require("./generador");
const a = require("./analitica");

const n = Number(process.argv[2]);
const usarGenerados = Number.isInteger(n) && n > 0;
const ventas = usarGenerados ? generarVentas(n) : ventasReales;

const ANCHO = 52;

function pesos(valor) {
  return "$ " + Math.round(valor).toLocaleString("es-CO");
}

function titulo(texto) {
  console.log();
  console.log("=".repeat(ANCHO));
  console.log(texto.toUpperCase());
  console.log("=".repeat(ANCHO));
}

function fila(etiqueta, valor) {
  console.log(String(etiqueta).padEnd(ANCHO - 20) + String(valor).padStart(20));
}

function resumen(datos) {
  const mayor = a.ventaMayor(datos);
  fila("Ventas registradas", datos.length.toLocaleString("es-CO"));
  fila("Total vendido", pesos(a.totalVendido(datos)));
  fila("Unidades vendidas", a.unidadesVendidas(datos).toLocaleString("es-CO"));
  fila("Ticket promedio", pesos(a.ticketPromedio(datos)));
  fila("Venta mayor", mayor === null ? "sin ventas" : `id ${mayor.id} · ${pesos(a.valorVenta(mayor))}`);
}

console.time("Tiempo total del reporte");

console.log("CAFÉ ORIGEN · REPORTE DE VENTAS v1.0");
console.log(usarGenerados ? `Datos: ${n.toLocaleString("es-CO")} ventas generadas` : "Datos: historial real del Día 1 (12 ventas)");

titulo("Resumen general");
resumen(ventas);

titulo("Ventas por ciudad");
const porCiudad = Object.entries(a.totalPorCiudad(ventas)).sort((x, y) => y[1] - x[1]);
for (const [ciudad, total] of porCiudad) {
  fila(ciudad, pesos(total));
}

titulo("Unidades por producto");
for (const { producto, unidades } of a.rankingPorUnidades(ventas)) {
  fila(producto, unidades.toLocaleString("es-CO"));
}

titulo("Top 3 de productos por valor");
a.topProductosPorValor(ventas, 3).forEach(({ producto, valor }, i) => {
  fila(`${i + 1}. ${producto}`, pesos(valor));
});

titulo("Clientes recurrentes");
const recurrentes = a.clientesRecurrentesSet(ventas);
const totalClientes = a.comprasPorCliente(ventas).size;
fila("Clientes distintos", totalClientes.toLocaleString("es-CO"));
fila("Compraron más de una vez", recurrentes.length.toLocaleString("es-CO"));
if (recurrentes.length <= 10) {
  fila("Clientes", recurrentes.join(", ") || "ninguno");
} else {
  fila("Primeros 10", recurrentes.slice(0, 10).join(", "));
}

titulo("Producto estrella por ciudad");
for (const [ciudad, { producto, veces }] of Object.entries(a.productoEstrellaPorCiudad(ventas))) {
  fila(ciudad, `${producto} (${veces})`);
}

titulo("Combo sugerido para la tarjeta regalo");
const combo = a.comboRegalo(catalogo, 87000);
if (combo === null) {
  console.log("No hay dos productos que sumen $ 87.000.");
} else {
  for (const item of combo) fila(item.producto, pesos(item.precio));
  fila("Total", pesos(87000));
}

titulo("Cliente para cupón de regreso");
const cupon = a.primerClienteUnico(ventas);
fila("Primer cliente con una sola compra", cupon === null ? "ninguno" : cupon);

titulo("Mejor semana de ventas");
const diario = usarGenerados ? a.totalesPorDia(ventas) : null;
const totalesDia = usarGenerados ? diario.totales : ventasDiarias;
const semana = a.mejorSemana(totalesDia, 7);
if (semana === null) {
  console.log("No hay suficientes días para una semana completa.");
} else {
  const inicio = usarGenerados ? diario.fechas[semana.inicio] : `2026-09-${String(semana.inicio + 1).padStart(2, "0")}`;
  fila("Inicia el", inicio);
  fila("Total de la semana", usarGenerados ? pesos(semana.total) : `${semana.total.toLocaleString("es-CO")} mil`);
}

console.log();
console.timeEnd("Tiempo total del reporte");
