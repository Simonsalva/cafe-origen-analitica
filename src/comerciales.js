const ventas = require("./datos");
const catalogo = require("./catalogo");
const a = require("./analitica");

function mostrarCombo(combo) {
  if (combo === null) return "null (no hay combinación)";
  return combo.map((item) => `${item.producto} (${item.precio.toLocaleString("es-CO")})`).join(" + ");
}

console.log("--- Combo de regalo ---");
for (const valor of [87000, 61000, 50000]) {
  const bruta = mostrarCombo(a.comboRegaloBruta(catalogo, valor));
  const optimizada = mostrarCombo(a.comboRegalo(catalogo, valor));
  console.log(`${valor.toLocaleString("es-CO")}: ${optimizada}`);
  console.log(`  fuerza bruta: ${bruta}`);
}

console.log();
console.log("--- Producto estrella por ciudad ---");
console.table(a.productoEstrellaPorCiudad(ventas));

console.log("--- Primer cliente único ---");
console.log("Datos del Día 1:", a.primerClienteUnico(ventas));
console.log("Arreglo vacío:", a.primerClienteUnico([]));
console.log("Producto estrella con arreglo vacío:", a.productoEstrellaPorCiudad([]));
console.log("Combo con catálogo vacío:", a.comboRegalo([], 87000));
