const { execFileSync } = require("child_process");
const path = require("path");

function tiempo(script, n) {
  const ruta = path.join(__dirname, script);
  const inicio = performance.now();
  execFileSync("node", [ruta, String(n)], { stdio: "ignore" });
  return (performance.now() - inicio) / 1000;
}

const filas = [];
for (const n of [10000, 100000]) {
  console.log(`Midiendo con ${n.toLocaleString("es-CO")} ventas...`);
  const v01 = tiempo("reporte-v01.js", n);
  const v10 = tiempo("reporte.js", n);
  filas.push({
    n,
    "v0.1 (s)": Number(v01.toFixed(2)),
    "v1.0 (s)": Number(v10.toFixed(2)),
    "veces más rápido": Number((v01 / v10).toFixed(1)),
  });
}

console.table(filas);
