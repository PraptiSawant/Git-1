const getAllProducts = (req,res) => {
    res.send(`Fetching all products`);
};

const postProduct = (req,res) => {
    res.send(`Adding a new product`);
};

const getProdById = (req,res) => {
  res.send(`Fetching product with ID: ${req.params.id}`);
};

module.exports = {
    getAllProducts,
    postProduct,
    getProdById
}