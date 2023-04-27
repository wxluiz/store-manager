const productsService = require('../services/productsService');

const getAll = async (_req, res) => {
  const products = await productsService.getAll();
  return res.status(200).json(products);
};

const getById = async (req, res) => {
  const { id } = req.params;
  const product = await productsService.getById(id);
  if (product.type) return res.status(404).json({ message: 'Product not found' });
  return res.status(200).json(product.message);
};

const registerProduct = async (req, res) => {
  const product = req.body;
  const result = await productsService.registerProduct(product);
  return res.status(201).json(result.message);
};

module.exports = {
  getAll,
  getById,
  registerProduct,
};