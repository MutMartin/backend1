// Lado cliente (index.js)
const socket = io();

const formNewProduct = document.getElementById('formNewProduct');

formNewProduct.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(formNewProduct);
    const productData = {};

    formData.forEach((value, key) => {
        productData[key] = value;
    });

    console.log('Datos del nuevo producto:', productData);

    socket.emit('newProduct', productData);
    
});

socket.on('Producto añadido', (newProduct) => {
    const productList = document.getElementById('productlist');
    
     productList.innerHTML += `
        <div class="product-card">
            <h3>${newProduct.title}</h3>
            <p class="price">$ ${newProduct.price}</p>
            <p>Stock: ${newProduct.stock}</p>
        </div>
    `;
});
