const fs = require('fs');

class CartManager {
    constructor(path) {
        this.path = path;
    }

    getCarts() {
        if (!fs.existsSync(this.path)) return [];
        const data = fs.readFileSync(this.path, 'utf-8');
        return JSON.parse(data);
    }

    saveCarts(carts) {
        fs.writeFileSync(this.path, JSON.stringify(carts, null, 2));
    }

    createCart() {
        const carts = this.getCarts();

        const newCart = {
            id: carts.length ? carts[carts.length - 1].id + 1 : 1,
            products: []
        };

        carts.push(newCart);
        this.saveCarts(carts);

        return newCart;
    }

    getCartById(id) {
        const carts = this.getCarts();
        return carts.find(c => c.id === id);
    }

    addProductToCart(cartId, productId) {
        const carts = this.getCarts();
        const cart = carts.find(c => c.id === cartId);

        if (!cart) return null;

        const cartProduct = cart.products.find(p => p.product === productId);

        if (cartProduct) {
            cartProduct.quantity += 1;
        } else {
            cart.products.push({ product: productId, quantity: 1 });
        }

        this.saveCarts(carts);
        return cart;
    }
}

module.exports = CartManager;
