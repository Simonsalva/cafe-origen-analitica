const ventas = require("./datos");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  rankingPorUnidades,
  topProductosPorValor,
  ventasDelDia,
  valorVenta,
} = require("./analitica");

const ANCHO = 44;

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
  console.log(etiqueta.padEnd(ANCHO - 16) + String(valor).padStart(16));
}

function resumen(datos) {
  const mayor = ventaMayor(datos);
  fila("Total vendido", pesos(totalVendido(datos)));
  fila("Unidades vendidas", unidadesVendidas(datos));
  fila("Ticket promedio", pesos(ticketPromedio(datos)));
  if (mayor === null) {
    fila("Venta mayor", "sin ventas");
  } else {
    fila("Venta mayor", `id ${mayor.id} · ${pesos(valorVenta(mayor))}`);
  }
}

function resumenDelDia(fecha) {
  const delDia = ventasDelDia(ventas, fecha);
  titulo(`Resumen del día ${fecha}`);
  if (delDia.length === 0) {
    console.log("No hubo ventas este día.");
  }
  fila("Ventas registradas", delDia.length);
  resumen(delDia);
}

console.log("CAFÉ ORIGEN · REPORTE DE VENTAS v0.1");
console.log(`Registros analizados: ${ventas.length}`);

titulo("Resumen general");
resumen(ventas);

titulo("Ventas por ciudad");
for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas))) {
  fila(ciudad, pesos(total));
}

titulo("Unidades por producto");
for (const { producto, unidades } of rankingPorUnidades(ventas)) {
  fila(producto, unidades);
}

titulo("Top 3 de productos por valor");
topProductosPorValor(ventas, 3).forEach(({ producto, valor }, i) => {
  fila(`${i + 1}. ${producto}`, pesos(valor));
});

resumenDelDia("2026-09-03");
resumenDelDia("2026-09-10");
console.log();
