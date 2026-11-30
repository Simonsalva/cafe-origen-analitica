const ventas = require("./datos");
const { clientesRecurrentes } = require("./analitica");
const { generarVentas } = require("./generador");

console.log("Con los 12 datos del Día 1:", clientesRecurrentes(ventas));
console.log();

const tamanos = [1000, 2000, 4000, 8000, 16000];
const filas = [];
let anterior = null;

for (const n of tamanos) {
  const datos = generarVentas(n);

  console.time(`n = ${n}`);
  const inicio = performance.now();
  clientesRecurrentes(datos);
  const ms = performance.now() - inicio;
  console.timeEnd(`n = ${n}`);

  filas.push({
    n,
    comparaciones: (n * (n - 1)) / 2,
    ms: Number(ms.toFixed(1)),
    "veces vs anterior": anterior ? Number((ms / anterior).toFixed(2)) : "-",
  });
  anterior = ms;
}

console.log();
console.table(filas);

const ultima = filas[filas.length - 1];
const msPorComparacion = ultima.ms / ultima.comparaciones;

for (const n of [100000, 1000000]) {
  const comparaciones = (n * (n - 1)) / 2;
  const segundos = (comparaciones * msPorComparacion) / 1000;
  console.log(`Estimado para n = ${n}: ${comparaciones.toLocaleString("es-CO")} comparaciones ≈ ${segundos.toFixed(1)} s (${(segundos / 60).toFixed(1)} min)`);
}
