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
  if (result.type === 'MISSING_KEY') return res.status(400).json({ message: '"name" is required' });
  if (result.type === 'INVALID_VALUE') {
  return res.status(422).json(
    {
      message: '"name" length must be at least 5 characters long',
    },
); 
}
  return res.status(201).json(result.message);
};

const exclude = async (req, res) => {
  const { id } = req.params;
  const result = await productsService.exclude(id);
  if (result.type) return res.status(404).json({ message: 'Product not found' });
  return res.status(204).json();
};

module.exports = {
  getAll,
  getById,
  registerProduct,
  exclude,
};