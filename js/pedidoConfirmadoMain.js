const stripe = Stripe("pk_test_51TxPCeGTkF5G6L98AAgUHUjhj92ejo0NP3CZcfq5yZNOsjzyvDdeCTJ0pI4ySH8uYiOqNt8a7VdyjsqN3hydJAol00rreru1y2");

const estadoPedido = document.getElementById("estado-pedido");

async function checkPaymentStatus() {
    const clientSecret = new URLSearchParams(window.location.search).get(
        "payment_intent_client_secret"
    );

    if (!clientSecret) {
        estadoPedido.innerHTML = "<p>No se encontró información del pedido.</p>";
        return;
    }

    const { paymentIntent } = await stripe.retrievePaymentIntent(clientSecret);

    switch (paymentIntent.status) {
        case "succeeded":
            // Pago correcto: vaciamos el carrito
            localStorage.removeItem("cart");
            estadoPedido.innerHTML = `
                <h2>¡Gracias por tu compra! 🎉</h2>
                <p>Tu pedido se ha confirmado correctamente.</p>
                <a href="index.html">Volver a la tienda</a>
            `;
            break;

        case "processing":
            estadoPedido.innerHTML = "<p>Tu pago se está procesando, te avisaremos cuando se confirme.</p>";
            break;

        case "requires_payment_method":
            estadoPedido.innerHTML = `
                <p>El pago no se pudo completar. Inténtalo de nuevo.</p>
                <a href="checkout.html">Volver al pago</a>
            `;
            break;

        default:
            estadoPedido.innerHTML = "<p>Ha ocurrido un error inesperado.</p>";
            break;
    }
}

document.addEventListener("DOMContentLoaded", checkPaymentStatus);