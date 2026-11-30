const { totalPorCiudad, ticketPromedio, ventasDelDia } = require("./analitica");
const ventas = require("./datos");

// Error 1: Bogotá aparece dos veces

const conEspacio = [
  { id: 1, fecha: "2026-09-01", cliente: "C01", producto: "Molino manual", ciudad: "Bogotá", cantidad: 1, precio: 120000 },
  { id: 2, fecha: "2026-09-01", cliente: "C02", producto: "Molino manual", ciudad: "Bogotá ", cantidad: 1, precio: 120000 },
];

function totalPorCiudadSinNormalizar(datos) {
  const grupos = {};
  for (const venta of datos) {
    grupos[venta.ciudad] = (grupos[venta.ciudad] || 0) + venta.cantidad * venta.precio;
  }
  return grupos;
}

console.log("Error 1 · versión del compañero:");
console.log(Object.keys(totalPorCiudadSinNormalizar(conEspacio)).map((c) => `"${c}"`));
console.log("Error 1 · mi versión:");
console.log(Object.keys(totalPorCiudad(conEspacio)).map((c) => `"${c}"`));

// Error 2: ticket promedio NaN en un día sin ventas

function ticketPromedioSinControl(datos) {
  let total = 0;
  for (const venta of datos) total += venta.cantidad * venta.precio;
  return total / datos.length;
}

const diaSinVentas = ventasDelDia(ventas, "2026-09-10");
console.log();
console.log("Error 2 · versión del compañero:", ticketPromedioSinControl(diaSinVentas));
console.log("Error 2 · mi versión:", ticketPromedio(diaSinVentas));
