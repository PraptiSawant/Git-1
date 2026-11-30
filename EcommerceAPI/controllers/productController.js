const productService = require('../services/productService')

const getAllProducts = (req,res) => {
    const result = productService.fetchAllProducts();
    res.send(result);
};

const addProduct = (req,res) => {
    const result = productService.createProduct(req.body);
    res.send(result);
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