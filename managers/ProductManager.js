const fs = require('fs');

class ProductManager {
    constructor(path) {
        this.path = path;
    }

    getProducts() {
        console.log('Leyendo desde:', this.path);

        if (!fs.existsSync(this.path)) return [];
        const data = fs.readFileSync(this.path, 'utf-8');
        return data ? JSON.parse(data) : [];
        
    }
    getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id);
}

    saveProducts(products) {
        fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
    }
    addProduct(product) {
        const products = this.getProducts();

        const newProduct = {
            id: products.length ? products[products.length - 1].id + 1 : 1,
            ...product
        };

        products.push(newProduct);
        this.saveProducts(products);

        return newProduct;
    }

    updateProduct(id, updatedFields) {
        const products = this.getProducts();

        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;

        products[index] = {
            ...products[index],   
            ...updatedFields,     
            id                   
        };

        this.saveProducts(products);
        return products[index];
    }

    deleteProduct(id) {
        const products = this.getProducts();

        const index = products.findIndex(p => p.id === id);
        if (index === -1) return false;

        products.splice(index, 1);
        this.saveProducts(products);
        return true;
    }
}

module.exports = ProductManager;
