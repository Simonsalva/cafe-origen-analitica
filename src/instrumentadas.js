const { valorVenta } = require("./analitica");

function totalVendidoContado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.ops++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorContado(ventas, contador) {
  if (ventas.length === 0) return null;
  let mayor = ventas[0];
  for (const venta of ventas) {
    contador.ops++;
    contador.ops++;
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function totalPorCiudadContado(ventas, contador) {
  const grupos = {};
  for (const venta of ventas) {
    contador.ops++;
    const ciudad = venta.ciudad.trim().toLowerCase();
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
  }
  return grupos;
}

function primeraVenta(ventas, contador) {
  contador.ops++;
  return ventas[0];
}

module.exports = { totalVendidoContado, ventaMayorContado, totalPorCiudadContado, primeraVenta };
