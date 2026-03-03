import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";


const router = Router();
const productManager = new ProductManager('./data/products.json');


router.get('/', async(req, res) => {
    try {
        const products = await productManager.getProducts();
        res.render('home', { title: 'Inicio', products });
    } catch (error) {        console.error('Error al obtener productos:', error);
        res.status(500).send('Error al obtener productos');
    }
    
}   );

router.get('/realtimeproducts', async(req, res) => {
    try {
        const products = await productManager.getProducts();
        res.render('realtimeproducts', { title: 'Productos en tiempo real', products });
    } catch (error) {        console.error('Error al obtener productos:', error);
        res.status(500).send('Error al obtener productos');
    }
    
}   );


export default router;
