const productsModel = require('../models/productsModel');
const schema = require('./validations/validationInputs');

const getAll = async () => {
  const result = await productsModel.getAll();
  return result;
};

const getById = async (id) => {
  const product = await productsModel.getById(id);
  if (!product) return { type: 'PRODUCT_NOT_FOUND', message: 'Product not found' };
  return { type: null, message: product };
};

const registerProduct = async (newProduct) => {
  const { name } = newProduct;
  if (!name) return { type: 'MISSING_KEY', message: '' };
  const error = schema.validateNewProduct(newProduct);
  if (error.type) return error;
  const product = await productsModel.registerProduct(newProduct);
  return { type: null, message: product };
};

const exclude = async (id) => {
  const deletedProduct = await productsModel.exclude(id);
  if (deletedProduct.affectedRows === 0) {
  return {
    type: 'PRODUCT_NOT_FOUND', message: 'Product not found',
  }; 
}
  return { type: null, message: deletedProduct };
};

module.exports = {
  getAll,
  getById,
  registerProduct,
  exclude,
};