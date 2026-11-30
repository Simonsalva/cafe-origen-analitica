const ventas = require("./datos");
const a = require("./analitica");
const { generarVentas } = require("./generador");

function ordenados(lista) {
  return [...lista].sort().join(",");
}

function verificar(nombre, datos) {
  const original = ordenados(a.clientesRecurrentes(datos));
  const conSet = ordenados(a.clientesRecurrentesSet(datos));
  const conMap = ordenados(a.clientesRecurrentesMap(datos));
  const ok = original === conSet && original === conMap;
  console.log(`${ok ? "OK" : "DIFERENTE"}  ${nombre}: ${datos.length} ventas, ${a.clientesRecurrentesSet(datos).length} clientes recurrentes`);
}

console.log("Con los datos del Día 1:", a.clientesRecurrentesSet(ventas));
verificar("Datos del Día 1", ventas);
verificar("5.000 ventas generadas", generarVentas(5000));
console.log();

function medir(fn, datos) {
  const inicio = performance.now();
  fn(datos);
  return Number((performance.now() - inicio).toFixed(2));
}

const filas = [];
for (const n of [1000, 10000, 100000]) {
  const datos = generarVentas(n);
  console.time(`Set n = ${n}`);
  a.clientesRecurrentesSet(datos);
  console.timeEnd(`Set n = ${n}`);
  filas.push({
    n,
    "original (ms)": n <= 10000 ? medir(a.clientesRecurrentes, datos) : "no se ejecuta",
    "Set (ms)": medir(a.clientesRecurrentesSet, datos),
    "Map (ms)": medir(a.clientesRecurrentesMap, datos),
  });
}

console.log();
console.table(filas);
