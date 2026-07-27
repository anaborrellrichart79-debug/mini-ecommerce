import { getAllProducts } from "./api/products.api.js";
import { establecimiento } from "./situacion/establecimiento.js";
import { renderProducts } from "./ui/renderProducts.js";
import { upDateCartCount } from "./servicios/servicio-carrito.js";

async function init() {
    try {
        const products = await getAllProducts();

        establecimiento.products = products;

        renderProducts(products);
        upDateCartCount();

        const selectCategorias = document.getElementById("categorias");
        selectCategorias.addEventListener("change", () => {
            const categoriaElegida = selectCategorias.value;

            if (categoriaElegida === "todasLasCategorias") {
                renderProducts(establecimiento.products);
            } else {
                const filtrados = establecimiento.products.filter(
                    product => product.category === categoriaElegida
                );
                renderProducts(filtrados);
            }
        });

    } catch (error) {
        console.error("Error cargando los productos:", error);
    }
}

document.addEventListener("DOMContentLoaded", init);