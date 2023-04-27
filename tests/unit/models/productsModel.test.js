const { expect } = require('chai');
const sinon = require('sinon');

const connection = require('../../../src/models/connection');
const productsModel = require('../../../src/models/productsModel');
const { getAllMock, onlyOne } = require('./mock/products.mock');

describe('testando camada de model', () => {
  describe('casos de sucesso', () => {
    afterEach(() => sinon.restore())
    it('getAll retorna todos os produtos', async () => {
      sinon.stub(connection, 'execute').resolves([ getAllMock ]);

      const result = await productsModel.getAll();

      expect(result).to.be.an('array')
      expect(result[0]).to.have.length(3);
    })
    it('getById retorna o produto', async () => {
      sinon.stub(connection, 'execute').resolves([[onlyOne]]);

      const result = await productsModel.getById(1);

      expect(result).to.be.equal(onlyOne);
      expect(result).to.be.an('array');
    })
  })
})