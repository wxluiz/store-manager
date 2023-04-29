const salesModel = require('../models/salesModel');

const getAll = async () => {
  const result = await salesModel.getAll();
  return result;
};

const getById = async (id) => {
  const sale = await salesModel.getById(id);
  if (sale.length === 0) return { type: 'SALE_NOT_FOUND', message: 'Sale not found' };
  return { type: null, message: sale };
};

const exclude = async (id) => {
  const deletedProduct = await salesModel.exclude(id);
  if (deletedProduct.affectedRows === 0) {
  return {
    type: 'PRODUCT_NOT_FOUND', message: 'Sale not found',
  }; 
}
  return { type: null, message: deletedProduct };
};

module.exports = {
  getAll,
  getById,
  exclude,
};