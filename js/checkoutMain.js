import { establecimiento } from "./situacion/establecimiento.js";
import { formatPrice } from "./utiles/ayudantes.js";

const stripe = Stripe("pk_test_51TxPCeGTkF5G6L98AAgUHUjhj92ejo0NP3CZcfq5yZNOsjzyvDdeCTJ0pI4ySH8uYiOqNt8a7VdyjsqN3hydJAol00rreru1y2");

const resumenPedido = document.getElementById("resumen-pedido");
const form = document.getElementById("payment-form");
const submitBtn = document.getElementById("submit-btn");
const paymentMessage = document.getElementById("payment-message");

let elements;

async function initCheckout() {

    if (!establecimiento.cart.length) {
        resumenPedido.innerHTML = "<p>Tu carrito está vacío.</p>";
        form.classList.add("hidden");
        return;
    }

    // Mostrar resumen del pedido
    let totalMostrado = 0;
    resumenPedido.innerHTML = establecimiento.cart.map(item => {
        totalMostrado += item.price * item.quantity;
        return `<p>${item.title} x${item.quantity} — ${formatPrice(item.price * item.quantity)}</p>`;
    }).join("") + `<p><strong>Total: ${formatPrice(totalMostrado)}</strong></p>`;

    // Preparamos lo que mandamos al backend: solo id y quantity, nunca el precio
    const cartParaBackend = establecimiento.cart.map(item => ({
        id: item.id,
        quantity: item.quantity
    }));

    try {
        const response = await fetch("http://localhost:3000/api/checkout/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cart: cartParaBackend })
        });

        if (!response.ok) {
            throw new Error("Error al preparar el pago");
        }

        const { clientSecret } = await response.json();

        elements = stripe.elements({ clientSecret });
        const paymentElement = elements.create("payment");
        paymentElement.mount("#payment-element");

    } catch (error) {
        console.error("Error iniciando el checkout:", error);
        paymentMessage.textContent = "No se pudo iniciar el proceso de pago. Inténtalo de nuevo.";
        paymentMessage.classList.remove("hidden");
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;

    const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
            return_url: window.location.origin + "/pedido-confirmado.html"
        }
    });

    // Si llega aquí, algo falló (si todo va bien, el navegador redirige solo a return_url)
    if (error) {
        paymentMessage.textContent = error.message;
        paymentMessage.classList.remove("hidden");
        submitBtn.disabled = false;
    }
});

document.addEventListener("DOMContentLoaded", initCheckout);