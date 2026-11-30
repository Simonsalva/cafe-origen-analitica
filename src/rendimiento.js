const { generarVentas } = require("./generador");
const a = require("./analitica");

const N = 10000;
const ventas = generarVentas(N);

function medir(repeticiones, fn) {
  const inicio = performance.now();
  for (let i = 0; i < repeticiones; i++) fn();
  return (performance.now() - inicio) / repeticiones;
}

const pruebas = [
  ["totalVendido", "O(n)", () => a.totalVendido(ventas)],
  ["unidadesVendidas", "O(n)", () => a.unidadesVendidas(ventas)],
  ["ventaMayor", "O(n)", () => a.ventaMayor(ventas)],
  ["ticketPromedio", "O(n)", () => a.ticketPromedio(ventas)],
  ["ventasPorCiudad", "O(n)", () => a.ventasPorCiudad(ventas, "Medellín")],
  ["totalVendidoM", "O(n)", () => a.totalVendidoM(ventas)],
  ["unidadesVendidasM", "O(n)", () => a.unidadesVendidasM(ventas)],
  ["ventasPorCiudadM", "O(n)", () => a.ventasPorCiudadM(ventas, "Medellín")],
  ["totalPorCiudad", "O(n)", () => a.totalPorCiudad(ventas)],
  ["unidadesPorProducto", "O(n)", () => a.unidadesPorProducto(ventas)],
  ["rankingPorUnidades", "O(n)", () => a.rankingPorUnidades(ventas)],
  ["topProductosPorValor", "O(n)", () => a.topProductosPorValor(ventas, 3)],
  ["ventasDelDia", "O(n)", () => a.ventasDelDia(ventas, "2026-09-15")],
  ["totalCiudadCadena", "O(n)", () => a.totalCiudadCadena(ventas, "Medellín")],
  ["totalCiudadUnaPasada", "O(n)", () => a.totalCiudadUnaPasada(ventas, "Medellín")],
  ["clientesRecurrentes", "O(n²)", () => a.clientesRecurrentes(ventas)],
];

const filas = [];
for (const [nombre, orden, fn] of pruebas) {
  const repeticiones = orden === "O(n²)" ? 1 : 200;
  const ms = medir(repeticiones, fn);
  const factor = orden === "O(n²)" ? 10000 : 100;
  filas.push({
    funcion: nombre,
    orden,
    "ms con 10.000": Number(ms.toFixed(3)),
    "ms estimados con 1.000.000": Number((ms * factor).toFixed(1)),
  });
}

console.log(`Mediciones con ${N.toLocaleString("es-CO")} ventas`);
console.table(filas);
