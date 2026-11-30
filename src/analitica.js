function valorVenta(venta) {
  return venta.precio * venta.cantidad;
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}

function ventaMayor(ventas) {
  if (ventas.length === 0) return null;
  let mayor = ventas[0];
  for (const venta of ventas) {
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.precio > 0 && venta.cantidad > 0) {
      total += valorVenta(venta);
      validas += 1;
    }
  }
  if (validas === 0) return 0;
  return total / validas;
}

function ventasPorCiudad(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}

// Versiones con métodos de arreglo

function totalVendidoM(ventas) {
  return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((unidades, venta) => unidades + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .filter((venta) => venta.ciudad.trim().toLowerCase() === buscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

// Agrupaciones y ranking

function nombreCiudad(ciudad) {
  const limpia = ciudad.trim().toLowerCase();
  return limpia.charAt(0).toUpperCase() + limpia.slice(1);
}

function totalPorCiudad(ventas) {
  return ventas.reduce((grupos, venta) => {
    const ciudad = nombreCiudad(venta.ciudad);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}

function unidadesPorProducto(ventas) {
  return ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + venta.cantidad;
    return grupos;
  }, {});
}

function valorPorProducto(ventas) {
  return ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}

function rankingPorUnidades(ventas) {
  const lista = Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({ producto, unidades }));
  return [...lista].sort((a, b) => b.unidades - a.unidades);
}

function topProductosPorValor(ventas, k) {
  const lista = Object.entries(valorPorProducto(ventas)).map(([producto, valor]) => ({ producto, valor }));
  return [...lista].sort((a, b) => b.valor - a.valor).slice(0, k);
}

// Ventas de un día

function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha.trim());
}

// Total de una ciudad: cadena de métodos vs una sola pasada

function totalCiudadCadena(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .map((venta) => ({ ...venta, ciudad: venta.ciudad.trim().toLowerCase() }))
    .filter((venta) => venta.ciudad === buscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}

// Clientes recurrentes (versión del compañero)

function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// Clientes recurrentes optimizados

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }
  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const venta of ventas) {
    compras.set(venta.cliente, (compras.get(venta.cliente) || 0) + 1);
  }
  return compras;
}

function clientesRecurrentesMap(ventas) {
  const recurrentes = [];
  for (const [cliente, cantidad] of comprasPorCliente(ventas)) {
    if (cantidad > 1) recurrentes.push(cliente);
  }
  return recurrentes;
}

// Combos de regalo (complementos)

function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const item of catalogo) {
    const complemento = valor - item.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item];
    }
    vistos.set(item.precio, item);
  }
  return null;
}

// Frecuencias

function productoEstrellaPorCiudad(ventas) {
  const conteo = new Map();
  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    const ciudad = nombreCiudad(venta.ciudad);
    if (!conteo.has(ciudad)) conteo.set(ciudad, new Map());
    const productos = conteo.get(ciudad);
    productos.set(venta.producto, (productos.get(venta.producto) || 0) + 1);
  }

  const estrellas = {};
  for (const [ciudad, productos] of conteo) {
    let mejor = null;
    let maximo = 0;
    for (const [producto, veces] of productos) {
      if (veces > maximo) {
        mejor = producto;
        maximo = veces;
      }
    }
    estrellas[ciudad] = { producto: mejor, veces: maximo };
  }
  return estrellas;
}

function primerClienteUnico(ventas) {
  const compras = comprasPorCliente(ventas);
  for (const venta of ventas) {
    if (compras.get(venta.cliente) === 1) return venta.cliente;
  }
  return null;
}

// Totales por día (para la ventana deslizante)

function totalesPorDia(ventas) {
  const porDia = new Map();
  for (const venta of ventas) {
    porDia.set(venta.fecha, (porDia.get(venta.fecha) || 0) + valorVenta(venta));
  }
  const fechas = [...porDia.keys()].sort();
  return { fechas, totales: fechas.map((fecha) => porDia.get(fecha)) };
}

// Ventana deslizante

function mejorSemanaBruta(dias, k) {
  if (k <= 0 || k > dias.length) return null;
  let mejor = { total: -Infinity, inicio: -1 };
  for (let i = 0; i + k <= dias.length; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma += dias[j];
    }
    if (suma > mejor.total) mejor = { total: suma, inicio: i };
  }
  return mejor;
}

function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) return null;
  let ventana = 0;
  for (let i = 0; i < k; i++) {
    ventana += dias[i];
  }
  let mejor = { total: ventana, inicio: 0 };
  for (let i = k; i < dias.length; i++) {
    ventana += dias[i] - dias[i - k];
    if (ventana > mejor.total) mejor = { total: ventana, inicio: i - k + 1 };
  }
  return mejor;
}

// Dos punteros

function parMasCercano(precios, presupuesto) {
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejor = null;
  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (suma > presupuesto) {
      derecha--;
    } else {
      if (mejor === null || suma > mejor.total) {
        mejor = { productos: [ordenados[izquierda], ordenados[derecha]], total: suma };
      }
      izquierda++;
    }
  }
  return mejor;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  rankingPorUnidades,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegaloBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  totalesPorDia,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
