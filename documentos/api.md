# Documento API

La API del proyecto proporciona acceso a los productos disponibles en el mini-ecommerce y gestiona la creación de pagos a través de Stripe.

**Base URL:**

http://localhost:3000


Todos los endpoints de productos están bajo el prefijo `/api/products`, y los de pago bajo `/api/checkout`.

---

## Productos

### GET /api/products
Devuelve la lista completa de productos disponibles.

**Request**

GET /api/products


**Response** `200 OK`
```json
[
    {
        "id": 1,
        "category": "botas",
        "name": "Botas Nike Mercurial Superfly 8 Elite FG",
        "title": "Botas Nike Mercurial Superfly 8 Elite FG",
        "price": 150,
        "image": "https://...",
        "description": "Botas profesionales para césped natural..."
    }
]
```

### GET /api/products/:id
Devuelve un producto filtrado por su id.

**Request**

GET /api/products/1


**Response** `200 OK`
```json
[
    {
        "id": 1,
        "category": "botas",
        "name": "Botas Nike Mercurial Superfly 8 Elite FG",
        "price": 150,
        "...": "..."
    }
]
```

### GET /api/products/category/:category
Devuelve los productos filtrados por categoría (`botas`, `balones`, `equipaciones`, `accesorios`).

**Request**

GET /api/products/category/balones


**Response** `200 OK`
```json
[
    {
        "id": 2,
        "category": "balones",
        "name": "Balón adidas Al Rihla League Junior",
        "price": 20,
        "...": "..."
    }
]
```

### POST /api/products
Crea un nuevo producto. Todos los campos son obligatorios.

**Request**
```json
{
    "category": "balones",
    "name": "Balón de prueba",
    "price": 15,
    "image": "https://ejemplo.com/imagen.jpg",
    "description": "Producto de prueba"
}
```

**Response (éxito)** `201 Created`
```json
{
    "id": 5,
    "category": "balones",
    "name": "Balón de prueba",
    "price": 15,
    "image": "https://ejemplo.com/imagen.jpg",
    "description": "Producto de prueba"
}
```

**Response (validación fallida)** `400 Bad Request`
```json
{ "message": "Faltan campos obligatorios: category, name, price, image, description" }
```
o
```json
{ "message": "El precio debe ser un número mayor que 0" }
```

### PUT /api/products/:id
Actualiza uno o varios campos de un producto existente. Solo hay que enviar los campos que se quieren cambiar.

**Request**
```json
{ "price": 200 }
```

**Response (éxito)** `200 OK`
```json
{
    "id": 1,
    "category": "botas",
    "name": "Botas Nike Mercurial Superfly 8 Elite FG",
    "price": 200,
    "...": "..."
}
```

**Response (precio inválido)** `400 Bad Request`
```json
{ "message": "El precio debe ser un número mayor que 0" }
```

**Response (no encontrado)** `404 Not Found`
```json
{ "message": "Producto no encontrado" }
```

### DELETE /api/products/:id
Elimina un producto por su id.

**Response (éxito)** `200 OK`
```json
{ "message": "Producto eliminado" }
```

**Response (no encontrado)** `404 Not Found`
```json
{ "message": "Producto no encontrado" }
```

---

## Checkout (Stripe)

### POST /api/checkout/create-payment-intent
Recibe el carrito del cliente (solo `id` y `quantity` de cada producto, nunca precios) y crea un "Payment Intent" en Stripe. El total se calcula en el servidor a partir de los precios reales guardados en `data/products.js`, para evitar que el cliente manipule el importe.

**Request**
```json
{
    "cart": [
        { "id": 1, "quantity": 2 },
        { "id": 3, "quantity": 1 }
    ]
}
```

**Response (éxito)** `200 OK`
```json
{
    "clientSecret": "pi_xxx_secret_xxx",
    "total": 370
}
```

**Response (carrito vacío)** `400 Bad Request`
```json
{ "message": "El carrito está vacío" }
```

**Response (producto inexistente)** `400 Bad Request`
```json
{ "message": "Producto 99 no existe" }
```

---

## Rutas no encontradas

Cualquier ruta no definida devuelve:

**Response** `404 Not Found`
```json
{ "message": "Ruta no encontrada" }
```

## Errores no controlados

Cualquier error inesperado del servidor devuelve:

**Response** `500 Internal Server Error`
```json
{ "message": "Error interno del servidor" }
```

## CORS

La API utiliza CORS para permitir solicitudes desde el frontend:
```js
app.use(cors());
```
Esto permite que el frontend, servido en otro puerto (por ejemplo, `127.0.0.1:5500` con Live Server), pueda acceder a la API sin ser bloqueado por el navegador.