import { establecimiento } from "../situacion/establecimiento.js";
import { eliminarDelCarrito, getCartTotal } from "../servicios/servicio-carrito.js";
import { formatPrice } from "../utiles/ayudantes.js";

const contenedorCarrito = document.getElementById("contenedor-carrito");
const totalCarritoEl = document.getElementById("total-carrito");

export function renderCart() {

    if (!contenedorCarrito) return;

    contenedorCarrito.innerHTML = "";

    if (!establecimiento.cart.length) {
        contenedorCarrito.innerHTML = "<p>El carrito está vacío</p>";
        totalCarritoEl.textContent = "0€";
        return;
    }

    establecimiento.cart.forEach(item => {

        const row = document.createElement("div");
        row.classList.add("cart-item");

        row.innerHTML = `
        <h4>${item.title}</h4>
        <p>${formatPrice(item.price)}</p>
        <p>Cantidad: ${item.quantity}</p>
        <button data-id="${item.id}">Eliminar</button>
        `;
        const button = row.querySelector("button");

        button.addEventListener("click", () => {
            eliminarDelCarrito(item.id);
            renderCart();
        });

        contenedorCarrito.appendChild(row);
    });

    totalCarritoEl.textContent = formatPrice(getCartTotal());
}