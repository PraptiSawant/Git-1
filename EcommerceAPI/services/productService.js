const fetchAllProducts = () => {
    return `Fetching all products`;
};

const fetchProductById = (id) => {
  return `Fetching product with ID: ${id}`;
};

const createProduct = (productData) => {
    return `Adding a new product`;
};

module.exports = {
    fetchAllProducts,
    fetchProductById,
    createProduct
}