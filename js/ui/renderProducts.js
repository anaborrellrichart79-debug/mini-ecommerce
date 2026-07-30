import { addToCart } from "../servicios/servicio-carrito.js";
import { showToast } from "./notificaciones.js";
import { formatPrice } from "../utiles/ayudantes.js";

const container = document.getElementById("container-productos");

export function renderProducts(products) {

    if (!container) {
        console.error("No se encontro el contenedor");
        return;
    }

    container.innerHTML = "";

    if (!products.length) {
        container.innerHTML = "<p>No hay productos disponibles</p>";
        return;
    }

    products.forEach(product => {

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
        <img src="${product.image}" alt="${product.description}">
        <div class="product-info">
            <h3>${product.title}</h3>
            <p class="product-price">${formatPrice(product.price)}</p>

            <div class="product-actions">
                <a href="product.html?id=${product.id}" class="btn-secondary">
                Ver detalle
                </a>

                <button class="btn-add btn-primary" data-id="${product.id}">
                Añadir al carrito
                </button>
            </div>
        </div>
        `;

        const addButton = card.querySelector(".btn-add");

        addButton.addEventListener("click", () => {
            addToCart(product);
            showToast("Producto añadido al carrito");
        });

        container.appendChild(card);
    });
}