const connection = require('./connection');

const getAll = async () => {
  const [result] = await connection.execute('SELECT * FROM StoreManager.products;');
  return result;
};

const getById = async (id) => {
  const [[result]] = await connection.execute(
    'SELECT * FROM StoreManager.products AS p WHERE p.id = ?', [id],
  );
  return result;
};

module.exports = {
  getAll,
  getById,
};