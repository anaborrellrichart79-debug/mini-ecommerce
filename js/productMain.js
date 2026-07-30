import { getProductById } from "./api/products.api.js";
import { getQueryParam, formatPrice } from "./utiles/ayudantes.js";
import { addToCart, upDateCartCount } from "./servicios/servicio-carrito.js";
import { showToast } from "./ui/notificaciones.js";

const cargadorProducto = document.getElementById("cargador-productos");
const errorMensaje = document.getElementById("error-mensaje");
const containerProductos = document.getElementById("detalles-producto");

// mostrar cargando producto
function showLoader() {
    if (cargadorProducto) cargadorProducto.classList.remove("hidden");
}

// ocultar cargando producto
function hideLoader() {
    if (cargadorProducto) cargadorProducto.classList.add("hidden");
}

// Mostrar error visual
function showError() {
    if (errorMensaje) errorMensaje.classList.remove("hidden");
}

// Renderizado del producto
function renderProduct(product) {

    if (!containerProductos) return;

    containerProductos.innerHTML = `
    <div class="product-detail-card">
        <img src="${product.image}" alt="${product.title}">
        <div class="info-producto">
            <h1>${product.title}</h1>
            <p class="price">${formatPrice(product.price)}</p>
            <p class="description">${product.description}</p>
            <button id="add-to-cart-btn" class="btn-primary">Añadir al carrito</button>
        </div>
    </div>
    `;

    const button = document.getElementById("add-to-cart-btn");

    button.addEventListener("click", () => {
        addToCart(product);
        upDateCartCount();
        showToast("Producto añadido al carrito");
    });
}

// inicializar página
async function init() {
    showLoader();

    try {
        const productId = parseInt(getQueryParam("id"));

        if (!productId) {
            throw new Error("No se recibió un identificador válido para el producto");
        }

        const product = await getProductById(productId);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        renderProduct(product);
        upDateCartCount();

    } catch (error) {
        console.error("Error cargando producto:", error);
        showError();
    } finally {
        hideLoader();
    }
}

document.addEventListener("DOMContentLoaded", init);