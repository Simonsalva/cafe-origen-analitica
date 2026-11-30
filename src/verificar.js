const ventas = require("./datos");
const a = require("./analitica");

const conjuntos = {
  completo: ventas,
  "un elemento": [ventas[0]],
  vacio: [],
};

function comparar(nombre, ciclo, metodo) {
  const resultado = ciclo === metodo ? "OK" : "DIFERENTE";
  console.log(`${resultado}  ${nombre}: ciclo=${ciclo} metodo=${metodo}`);
}

const ordenAntes = ventas.map((v) => v.id).join(",");

for (const [nombre, datos] of Object.entries(conjuntos)) {
  console.log(`--- ${nombre} ---`);
  comparar("totalVendido", a.totalVendido(datos), a.totalVendidoM(datos));
  comparar("unidadesVendidas", a.unidadesVendidas(datos), a.unidadesVendidasM(datos));
  comparar("ventasPorCiudad Medellín", a.ventasPorCiudad(datos, "Medellín"), a.ventasPorCiudadM(datos, "Medellín"));
  comparar("ventasPorCiudad Bogotá", a.ventasPorCiudad(datos, "Bogotá "), a.ventasPorCiudadM(datos, "Bogotá "));
  console.log();
}

console.log("--- totalPorCiudad ---");
console.table(a.totalPorCiudad(ventas));

console.log("--- unidadesPorProducto ---");
console.table(a.unidadesPorProducto(ventas));

console.log("--- rankingPorUnidades ---");
console.table(a.rankingPorUnidades(ventas));

console.log("--- topProductosPorValor (3) ---");
console.table(a.topProductosPorValor(ventas, 3));

const ordenDespues = ventas.map((v) => v.id).join(",");
console.log(ordenAntes === ordenDespues ? "OK  el arreglo ventas conserva su orden original" : "DIFERENTE  el arreglo ventas cambió de orden");
