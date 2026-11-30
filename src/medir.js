const { generarVentas } = require("./generador");
const f = require("./instrumentadas");

const tamanos = [100, 1000, 10000, 100000];
const filas = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const fila = { n };

  const c1 = { ops: 0 };
  f.totalVendidoContado(ventas, c1);
  fila.totalVendido = c1.ops;

  const c2 = { ops: 0 };
  f.ventaMayorContado(ventas, c2);
  fila.ventaMayor = c2.ops;

  const c3 = { ops: 0 };
  f.totalPorCiudadContado(ventas, c3);
  fila.totalPorCiudad = c3.ops;

  const c4 = { ops: 0 };
  f.primeraVenta(ventas, c4);
  fila.primeraVenta = c4.ops;

  filas.push(fila);
}

console.log("Operaciones por función según el tamaño de la entrada");
console.table(filas);

const muestra = generarVentas(10);
console.log("Prueba del generador: pedí 10 ventas y llegaron", muestra.length);
console.log(muestra[0]);
