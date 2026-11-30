const PRODUCTOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 },
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira", "Barranquilla"];

function azar(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
  return lista[azar(0, lista.length - 1)];
}

function generarVentas(n) {
  const totalClientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];
  for (let i = 1; i <= n; i++) {
    const { producto, precio } = elegir(PRODUCTOS);
    const dia = String(azar(1, 30)).padStart(2, "0");
    ventas.push({
      id: i,
      fecha: `2026-09-${dia}`,
      cliente: "C" + String(azar(1, totalClientes)).padStart(2, "0"),
      producto,
      ciudad: elegir(CIUDADES),
      cantidad: azar(1, 5),
      precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };
