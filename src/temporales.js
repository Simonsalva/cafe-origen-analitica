const ventasDiarias = require("./ventasDiarias");
const catalogo = require("./catalogo");
const a = require("./analitica");

console.log("--- Mejor semana de septiembre ---");
const bruta = a.mejorSemanaBruta(ventasDiarias, 7);
const ventana = a.mejorSemana(ventasDiarias, 7);
console.log("Fuerza bruta:", bruta);
console.log("Ventana deslizante:", ventana);
console.log(`Inicia el ${ventana.inicio + 1} de septiembre, total ${ventana.total} mil pesos`);
console.log(bruta.total === ventana.total && bruta.inicio === ventana.inicio ? "OK" : "DIFERENTE");
console.log("k mayor que los días:", a.mejorSemana(ventasDiarias, 40));

console.log();
console.log("--- 100.000 días generados ---");
const muchos = [];
for (let i = 0; i < 100000; i++) muchos.push(Math.floor(Math.random() * 900) + 100);

for (const k of [7, 30]) {
  let inicio = performance.now();
  const rb = a.mejorSemanaBruta(muchos, k);
  const msBruta = performance.now() - inicio;
  inicio = performance.now();
  const rv = a.mejorSemana(muchos, k);
  const msVentana = performance.now() - inicio;
  const ok = rb.total === rv.total && rb.inicio === rv.inicio ? "OK" : "DIFERENTE";
  console.log(`${ok}  k = ${k}: bruta ${msBruta.toFixed(2)} ms · ventana ${msVentana.toFixed(2)} ms`);
}

console.log();
console.log("--- Par más cercano al presupuesto ---");
for (const presupuesto of [100000, 140000, 40000]) {
  const par = a.parMasCercano(catalogo, presupuesto);
  if (par === null) {
    console.log(`${presupuesto.toLocaleString("es-CO")}: null (no hay dos productos que quepan)`);
  } else {
    const nombres = par.productos.map((p) => `${p.producto} (${p.precio.toLocaleString("es-CO")})`).join(" + ");
    console.log(`${presupuesto.toLocaleString("es-CO")}: ${nombres} = ${par.total.toLocaleString("es-CO")}`);
  }
}
