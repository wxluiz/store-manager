const { nameSchema } = require('./schemas');

const validateNewProduct = (name) => {
  const { error } = nameSchema.validate(name);
  if (error) {
  return {
    type: 'INVALID_VALUE', message: '',
  }; 
}
  return { type: null, message: '' };
};

module.exports = {
  validateNewProduct,
};