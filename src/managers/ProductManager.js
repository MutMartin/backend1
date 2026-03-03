import { Router } from "express";
import { promises as fs } from 'fs';


class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.path, "utf-8");
            const products = JSON.parse(data);

            return Array.isArray(products) ? products : [];
        } catch (error) {
            return [];
        }
    }
    getProductById(id) {
        const products = this.getProducts();
        return products.find(p => p.id === id);
    }

    saveProducts(products) {
        fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
    }
    async addProduct(product) {

    const products = await this.getProducts();

    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        ...product
    };

    products.push(newProduct);

    await fs.writeFile(this.path, JSON.stringify(products, null, 2));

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


export default ProductManager;