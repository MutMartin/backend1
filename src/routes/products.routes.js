import { Router } from "express";   
import { upload } from "../utils.js";


const router = Router();
import ProductManager from "../managers/ProductManager.js";

const productManager = new ProductManager('../data/products.json');
router.get('/', (req, res) => {
    res.json(productManager.getProducts());
});

router.get('/:pid', (req, res) => {
    const productId = parseInt(req.params.pid);
     const product = productManager.getProductById(productId);
    product
        ? res.json(product)
        : res.status(404).send('No encontrado');
}); 

router.post('/', (req, res) => {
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
    console.log(req.file);

    res.status(201).json(newProduct);
});
router.put('/:pid', (req, res) => {
    const productId = parseInt(req.params.pid);

    const updatedProduct = productManager.updateProduct(productId, req.body);

    if (!updatedProduct) {
        return res.status(404).send('Producto no encontrado');
    }   

    res.json(updatedProduct);
});

router.delete('/:pid', (req, res) => {
    const productId = parseInt(req.params.pid);     
    const deleted = productManager.deleteProduct(productId);
    if (!deleted) {
        return res.status(404).send('Producto no encontrado');
    }
    res.send('Producto eliminado correctamente');
});

export default router;
