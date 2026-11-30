const { generarVentas } = require("./generador");
const { totalCiudadCadena, totalCiudadUnaPasada } = require("./analitica");

const ventas = generarVentas(10000);

for (const ciudad of ["Medellín", "Bogotá", "Cali", "Pereira", "Barranquilla"]) {
  const cadena = totalCiudadCadena(ventas, ciudad);
  const unaPasada = totalCiudadUnaPasada(ventas, ciudad);
  const resultado = cadena === unaPasada ? "OK" : "DIFERENTE";
  console.log(`${resultado}  ${ciudad}: cadena=${cadena.toLocaleString("es-CO")} unaPasada=${unaPasada.toLocaleString("es-CO")}`);
}
