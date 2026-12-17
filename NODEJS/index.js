let maquina = require("./maquina.json");
// Nombre de la maquina
console.log(maquina.Nombre);
// Estado de la maquina.
console.log(maquina.Estado);
// Fecha de ultima actualizacion.
console.log(maquina.Configuracion.ultima_actualizacion);
//Precio del agua mineral.
console.log(maquina.inventario[0].producto.precio);
// stock actual del refresco de cola
console.log(maquina.inventario[1].stock_actual);
// categoria de la barrita de chocolate
console.log(maquina.inventario[2].producto.categoria);
//Moneda de valor 2 euros
console.log(maquina.Configuracion.pago.efectivo.monedas[5]);
//billete de 20 euros
console.log(maquina.Configuracion.pago.efectivo.billetes[2])



