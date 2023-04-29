const connection = require('./connection');

const getAll = async () => {
  const [result] = await connection.execute(
    `SELECT sp.sale_id AS saleId, sp.product_id AS productId, sp.quantity, s.date
    FROM StoreManager.sales_products sp
    JOIN StoreManager.sales s ON sp.sale_id = s.id
    ORDER BY sale_id, product_id;`,
  );
  return result;
};

const getById = async (id) => {
  const [result] = await connection.execute(
    `SELECT sp.product_id AS productId, sp.quantity, s.date
    FROM StoreManager.sales_products sp
    JOIN StoreManager.sales s ON sp.sale_id = s.id
    WHERE sp.sale_id = ?;`,
    [id],
  );
  return result;
};

const exclude = async (id) => {
  const [deleted] = await connection.execute(
    'DELETE FROM StoreManager.sales AS s WHERE s.id = ?', [id],
  );
  console.log(deleted);
  return deleted;
};

module.exports = {
  getAll,
  getById,
  exclude,
};
