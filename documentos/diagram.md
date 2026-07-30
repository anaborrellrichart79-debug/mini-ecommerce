# Diagrama de la arquitectura

Este diagrama muestra cómo interactúan el frontend y el backend del proyecto **Mini e-commerce**, incluyendo el flujo de pago con Stripe.

El navegador carga el frontend estático, que se comunica con la API mediante peticiones HTTP, y con Stripe directamente desde el navegador para el formulario de tarjeta (nunca se maneja el número de tarjeta en el propio backend).

## Diagrama de flujo — Navegación y productos

subgraph Frontend
Index[index.html]
Product[product.html]
Cart[cart.html]
Checkout[checkout.html]
Confirmado[pedido-confirmado.html]
JS[js modules]
end

subgraph Backend
Server[Express Server]
ProductsRoutes[Products Routes]
ProductsController[Products Controller]
CheckoutRoutes[Checkout Routes]
CheckoutController[Checkout Controller]
Data[products.js]
end

subgraph Stripe
StripeJS[Stripe.js - navegador]
StripeAPI[Stripe API]
end

User --> Index
User --> Product
User --> Cart
User --> Checkout

Index --> JS
Product --> JS
Cart --> JS
Checkout --> JS

JS -->|fetch /api/products| Server
Server --> ProductsRoutes
ProductsRoutes --> ProductsController
ProductsController --> Data
Server -->|JSON response| JS
JS --> User


## Diagrama de flujo — Proceso de pago

Checkout -->|fetch POST /api/checkout/create-payment-intent| Server
Server --> CheckoutRoutes
CheckoutRoutes --> CheckoutController
CheckoutController -->|calcula total con precios reales| Data
CheckoutController -->|crea Payment Intent| StripeAPI
StripeAPI -->|devuelve clientSecret| CheckoutController
CheckoutController -->|clientSecret| Checkout

Checkout --> StripeJS
StripeJS -->|monta formulario de tarjeta| User
User -->|introduce datos de tarjeta| StripeJS
StripeJS -->|confirma el pago directamente| StripeAPI
StripeAPI -->|redirige con resultado| Confirmado

Confirmado -->|consulta estado del pago| StripeAPI
StripeAPI -->|estado: succeeded| Confirmado
Confirmado -->|vacía localStorage| User


## Flujo de datos — Navegación de productos

1. El usuario abre una de las páginas del frontend.
2. Los scripts JavaScript se ejecutan en el navegador.
3. El frontend realiza una petición `fetch` a la API (`/api/products`).
4. El servidor Express recibe la petición.
5. La ruta llama al controlador correspondiente (`products-controller`).
6. El controlador obtiene los datos desde el módulo `products.js`.
7. El servidor responde con JSON.
8. El frontend renderiza los productos en la interfaz.

## Flujo de datos — Proceso de pago

1. El usuario pulsa "Finalizar la compra" en `cart.html` y llega a `checkout.html`.
2. El frontend manda el carrito (solo ids y cantidades) al backend.
3. El backend calcula el total real usando los precios guardados en el servidor (nunca confía en el total que pudiera mandar el navegador).
4. El backend le pide a Stripe que prepare el cobro y recibe un `clientSecret`.
5. El frontend usa ese `clientSecret` para montar el formulario de tarjeta de Stripe.js directamente en la página.
6. El usuario introduce los datos de su tarjeta; estos van directos de su navegador a Stripe, sin pasar por el backend del proyecto.
7. Stripe confirma el pago y redirige a `pedido-confirmado.html`.
8. Esa página consulta a Stripe si el pago fue exitoso y, si es así, vacía el carrito guardado en `localStorage`.

## Tecnologías implicadas

**Frontend**
- HTML
- CSS
- JavaScript (ES Modules)
- Stripe.js

**Backend**
- Node.js
- Express
- CORS
- Stripe (SDK oficial)
- dotenv