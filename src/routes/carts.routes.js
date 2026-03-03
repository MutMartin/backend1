import { Router } from "express";

import CartManager from "../managers/CartManager.js";

const router = Router();
const cartManager = new CartManager('./data/carts.json');

app.post('/api/carts', (req, res) => {
    const newCart = cartManager.createCart();
    res.status(201).json(newCart);
});


app.get('/api/carts/:cid', (req, res) => {
    const cartId = parseInt(req.params.cid);

    const cart = cartManager.getCartById(cartId);

    if (!cart) {
        return res.status(404).send('Carrito no encontrado');
    }

    res.json(cart);
});

app.post('/api/carts/:cid/product/:pid', (req, res) => {
    const cartId = parseInt(req.params.cid);
    const productId = parseInt(req.params.pid);

    const result = cartManager.addProductToCart(cartId, productId);

    if (!result) {
        return res.status(404).send('Carrito no encontrado');
    }

    res.send('Producto agregado al carrito correctamente');
});

export default router;