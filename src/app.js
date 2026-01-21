const express = require('express');
const app = express();
const PORT = 8080;
const fs = require('fs');
const ProductManager = require('../managers/ProductManager.js');
const CartManager = require('../managers/CartManager.js');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



const productManager = new ProductManager('./data/products.json');


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/api/products/', (req, res) => {
    res.json(productManager.getProducts());
});

app.get('/api/products/:pid', (req, res) => {
    const productId = parseInt(req.params.pid);
     const product = productManager.getProductById(productId);
    product
        ? res.json(product)
        : res.status(404).send('No encontrado');
});

app.post('/api/products', (req, res) => {
    const newProduct = productManager.addProduct({
        title: req.body.title,
        description: req.body.description,
        code: req.body.code,
        price: req.body.price,
        status: req.body.status,
        stock: req.body.stock,
        category: req.body.category,
        thumbnails: req.body.thumbnails
    });

    res.status(201).json(newProduct);
});
app.put('/api/products/:pid', (req, res) => {
    const productId = parseInt(req.params.pid);

    const updatedProduct = productManager.updateProduct(productId, req.body);

    if (!updatedProduct) {
        return res.status(404).send('Producto no encontrado');
    }

    res.json(updatedProduct);
});

app.delete('/api/products/:pid', (req, res) => {
    const productId = parseInt(req.params.pid);

    const deleted = productManager.deleteProduct(productId);

    if (!deleted) {
        return res.status(404).send('Producto no encontrado');
    }

    res.send('Producto eliminado correctamente');
});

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