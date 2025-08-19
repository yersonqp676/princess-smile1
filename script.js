let carrito = [];

function agregarAlCarrito(nombre, precio) {
    carrito.push({nombre, precio});
    actualizarCarrito();
}

function actualizarCarrito() {
    let carritoDiv = document.getElementById("carrito-items");
    if (!carritoDiv) return;

    carritoDiv.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
        carritoDiv.innerHTML += `<p>${item.nombre} - S/ ${item.precio} 
        <button onclick="eliminarDelCarrito(${index})">X</button></p>`;
        total += item.precio;
    });

    // Descuentos automáticos
    if (carrito.length >= 12) total -= carrito.length * 3;
    else if (carrito.length >= 6) total -= carrito.length * 2;
    else if (carrito.length >= 3) total -= carrito.length * 1;

    let totalDiv = document.getElementById("total");
    if (totalDiv) totalDiv.innerText = "Total: S/ " + total;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function finalizarCompra() {
    let numero = "51920871721"; // Tu número de WhatsApp con código de país
    let mensaje = "Hola, quiero confirmar mi compra:%0A";

    carrito.forEach(item => {
        mensaje += `- ${item.nombre} - S/ ${item.precio}%0A`;
    });

    mensaje += document.getElementById("total").innerText;

    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
}
