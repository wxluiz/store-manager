const { expect } = require('chai');
const sinon = require('sinon');

const connection = require('../../../src/models/connection');
const productsModel = require('../../../src/models/productsModel');
const { getAllMock, onlyOne, newProduct } = require('./mock/products.mock');

describe('testando camada de model', () => {
  describe('casos de sucesso', () => {
    afterEach(() => sinon.restore())
    it('getAll retorna todos os produtos', async () => {
      sinon.stub(connection, 'execute').resolves([ getAllMock ]);

      const result = await productsModel.getAll();

      expect(result).to.be.an('array')
      expect(result).to.have.length(3);
    })
    it('getAll sem informações', async () => {
      sinon.stub(connection, 'execute').resolves([[]]);
      
      const result = await productsModel.getAll();

      expect(result).to.be.an('array');
      expect(result).to.have.length(0);
    })
    it('getById retorna o produto', async () => {
      sinon.stub(connection, 'execute').resolves([[onlyOne]]);

      const result = await productsModel.getById(1);

      expect(result).to.be.equal(onlyOne);
      expect(result).to.be.an('array');
    })
    it('cadastrando um produto', async () => {
      sinon.stub(connection, 'execute').resolves([{ insertId: 42 }]);

      const result = await productsModel.registerProduct(newProduct);

      expect(result.id).to.equal(42)
    })
  })
})