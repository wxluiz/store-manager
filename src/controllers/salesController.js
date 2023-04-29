const salesService = require('../services/salesService');

const getAll = async (_req, res) => {
  const sales = await salesService.getAll();
  return res.status(200).json(sales);
};

const getById = async (req, res) => {
  const { id } = req.params;
  const sale = await salesService.getById(id);
  if (sale.type) return res.status(404).json({ message: 'Sale not found' });
  return res.status(200).json(sale.message);
};

const exclude = async (req, res) => {
  const { id } = req.params;
  const result = await salesService.exclude(id);
  if (result.type) return res.status(404).json({ message: 'Sale not found' });
  return res.status(204).json();
};

module.exports = {
  getAll,
  getById,
  exclude,
};