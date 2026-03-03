import express from 'express';
import usersRouter from './routes/usuarios.route.js';
import vistasRouter from './routes/vistas.routes.js';
import handlebars from 'express-handlebars';
import { Router } from "express";
import { engine } from 'express-handlebars';

import __dirname from './utils.js';
import productsRouter from './routes/products.routes.js';
import ProductManager from "./managers/ProductManager.js";
import CartManager from "./managers/CartManager.js";
import http from 'http';
import { Server } from 'socket.io';



const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = 8080;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


server.listen(PORT, () => {
        console.log(`Server funcionando en http://localhost:${PORT}`);
});


// Unidad 5 Handlebars - Rutas para vistas


app.engine('handlebars', handlebars.engine());
app.set('views', __dirname + '/views');
app.set('view engine', 'handlebars');
app.use(express.static(__dirname + "/public"));

app.use('/products', productsRouter);
app.use('/users', usersRouter);
app.use('/', vistasRouter);

app.get('/', (req, res) => {

    res.render('home', { title: 'Inicio' });
});

// websocket
const productManager = new ProductManager(
  `${__dirname}/../data/products.json`
);
io.on('connection', (socket) => {
    console.log('Nuevo cliente conectado');

    socket.on('newProduct', async(productData) => {
        
        try {
            const newProduct = await productManager.addProduct(productData);
            io.emit('Producto añadido', newProduct);
        } catch (error) {
            console.error('Error al agregar el producto:', error);
        }   
    });

}
);



