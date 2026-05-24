const express = require('express');

// Utils
const { getData, storeData } = require('./utils/file.util');

const app = express();

const FILE_URL = './database/products.json';

// GET /products will return all products in json format
app.get('/products', (req, res) => {
    const products = getData(FILE_URL);
    res.json(products);
});

// GET /products/1 will return product with specific ID
app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const products = getData(FILE_URL);

    const product = products.find(p => p.id == id);

    if(!product) {
        return res.status(404).json({
            status: "fail",
            message: "Product not found!"
        });
    };

    res.json(product);
});

// DELETE /products/2 will delete product with id in DB
app.delete('/products/:id', (req, res) => {
    const { id } = req.params;
    const products = getData(FILE_URL);
    const index = products.findIndex(p => p.id == id);

    if(index == -1) {
        return res.status(404).json({
            status: "fail",
            message: "Product not found!"
        });
    };

    const result = products.filter(p => p.id != id);
    storeData(FILE_URL, result);
    res.json({
        status: "success",
        message: "Product succesfully deleted!"
    });
});

// POST /products will create new product in DB
app.post('/products', express.json(), (req, res) => {
    const { name, price } = req.body;
    const products = getData(FILE_URL);
    const product = {
        name, 
        price,
        id: Date.now()
    };

    products.push(product);
    storeData(FILE_URL, products);
    res.status(201).json(product);
});

app.listen(3000, () => {
    console.log("Server is running!");
});
