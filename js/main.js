const precioRemera = 15000;
const precioBuzo = 30000;
const precioGorra = 10000;

let totalCompra = 0;
let cantidadProductos = 0;
let seguirComprando = true;

do {
    const opcionIngresada = prompt(
        "TIENDA ONLINE\n" +
        "1 - Remera ($15000)\n" +
        "2 - Buzo ($30000)\n" +
        "3 - Gorra ($10000)\n" +
        "4 - Finalizar compra\n\n" +
        "Ingresá el número de opción:"
    );

    if (opcionIngresada === null) {
        seguirComprando = false;
        break;
    }

    const opcionLimpia = opcionIngresada.trim();

    if (opcionLimpia === "") {
        alert("Error: no ingresaste ningún dato. Solo se permiten números del 1 al 4.");
        console.log("Entrada rechazada: campo vacío en el menú.");
        continue;
    }

    const opcionNumerica = Number(opcionLimpia);

    if (isNaN(opcionNumerica)) {
        alert("Error: solo se permiten números. No ingreses letras ni símbolos.");
        console.log("Entrada rechazada en el menú (no es un número): " + opcionIngresada);
        continue;
    }

    let precioSeleccionado = 0;
    let nombreProducto = "";

    switch (opcionNumerica) {
        case 1:
            precioSeleccionado = precioRemera;
            nombreProducto = "Remera";
            break;
        case 2:
            precioSeleccionado = precioBuzo;
            nombreProducto = "Buzo";
            break;
        case 3:
            precioSeleccionado = precioGorra;
            nombreProducto = "Gorra";
            break;
        case 4:
            seguirComprando = false;
            break;
        default:
            alert("Error: opción fuera de rango. Ingresá un número del 1 al 4.");
            console.log("Opción fuera de rango: " + opcionNumerica);
            continue;
    }

    if (!seguirComprando) {
        break;
    }

    const cantidadIngresada = prompt("¿Cuántas unidades de " + nombreProducto + " querés llevar?");

    if (cantidadIngresada === null) {
        alert("Carga cancelada. Volviendo al menú.");
        continue;
    }

    const cantidadLimpia = cantidadIngresada.trim();

    if (cantidadLimpia === "") {
        alert("Error: no ingresaste ninguna cantidad. Solo se permiten números.");
        console.log("Cantidad rechazada: campo vacío.");
        continue;
    }

    const cantidad = Number(cantidadLimpia);

    if (isNaN(cantidad)) {
        alert("Error: solo se permiten números. No ingreses letras ni símbolos.");
        console.log("Cantidad rechazada (no es un número): " + cantidadIngresada);
        continue;
    }

    if (cantidad <= 0 || cantidad % 1 !== 0) {
        alert("Error: ingresá un número entero mayor a 0.");
        console.log("Cantidad inválida: " + cantidad);
        continue;
    }

    const subtotal = precioSeleccionado * cantidad;
    totalCompra += subtotal;
    cantidadProductos += cantidad;

    alert("Agregaste " + cantidad + " " + nombreProducto + "(s). Subtotal acumulado: $" + totalCompra);
    console.log("Agregado: " + nombreProducto + " x" + cantidad + " = $" + subtotal);
} while (seguirComprando);

if (cantidadProductos === 0) {
    alert("No agregaste productos al carrito.");
    console.log("Compra finalizada sin productos.");
} else {
    let porcentajeDescuento = 0;

    if (totalCompra >= 60000) {
        porcentajeDescuento = 20;
    } else if (totalCompra >= 30000) {
        porcentajeDescuento = 10;
    } else {
        porcentajeDescuento = 0;
    }

    const montoDescuento = (totalCompra * porcentajeDescuento) / 100;
    const totalFinal = totalCompra - montoDescuento;
    let detalleCuotas = "";

    for (let cuotas = 1; cuotas <= 3; cuotas++) {
        const valorCuota = (totalFinal / cuotas).toFixed(2);
        if (cuotas === 1) {
            detalleCuotas += "1 pago de $" + valorCuota + "\n";
        } else {
            detalleCuotas += cuotas + " cuotas sin interés de $" + valorCuota + "\n";
        }
    }

    const ticketFinal =
        "RESUMEN DE COMPRA\n" +
        "Productos totales: " + cantidadProductos + "\n" +
        "Subtotal: $" + totalCompra + "\n" +
        "Descuento aplicado: " + porcentajeDescuento + "% (-$" + montoDescuento + ")\n" +
        "Total a pagar: $" + totalFinal + "\n\n" +
        "OPCIONES DE PAGO:\n" +
        detalleCuotas;

    alert(ticketFinal);
    console.log(ticketFinal);
}