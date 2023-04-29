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

const registerProduct = async ({ name }) => {
  const [{ insertId }] = await connection.execute(
    'INSERT INTO StoreManager.products (name) VALUES (?);', [name],
  );

  return { id: insertId, name };
};

const exclude = async (id) => {
  const [deleted] = await connection.execute(
    'DELETE FROM StoreManager.products AS p WHERE p.id = ?', [id],
  );
  return deleted;
};

module.exports = {
  getAll,
  getById,
  registerProduct,
  exclude,
};