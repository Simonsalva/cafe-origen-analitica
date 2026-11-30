const ventas = require("./datos");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
} = require("./analitica");

const vacio = [];
const uno = [ventas[0]];

function probar(nombre, datos) {
  console.log(`--- ${nombre} ---`);
  console.log("totalVendido:", totalVendido(datos));
  console.log("unidadesVendidas:", unidadesVendidas(datos));
  console.log("ventaMayor:", ventaMayor(datos));
  console.log("ticketPromedio:", ticketPromedio(datos));
  console.log("ventasPorCiudad Medellín:", ventasPorCiudad(datos, "Medellín"));
  console.log("ventasPorCiudad '  medellín ':", ventasPorCiudad(datos, "  medellín "));
  console.log();
}

probar("Arreglo completo", ventas);
probar("Un solo elemento", uno);
probar("Arreglo vacío", vacio);
