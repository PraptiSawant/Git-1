const productService = require('../services/productService');
const path = require('path');

const getAllProducts = (req,res) => {
    // const result = productService.fetchAllProducts();
    res.sendFile(path.join(__dirname,"..","view","products.html"));
};

const addProduct = (req,res) => {
    // const result = productService.createProduct(req.body);
    // res.send(result);
    res.status(201).json({ value : req.body.name });
};

const getProductById = (req,res) => {
   const result = productService.fetchProductById(req.params.id);
   res.send(result);
};

module.exports = {
    getAllProducts,
    addProduct,
    getProductById
}