const { expect } = require('chai');
const sinon = require('sinon');

const productsModel = require('../../../src/models/productsModel');
const productsService = require('../../../src/services/productsService');

describe('testando camada de Service', () => {
  describe('casos de sucesso', () => {
    afterEach(() => sinon.restore())
    it('getAll retorna todos os produtos', async () => {
      sinon.stub(productsModel, 'getAll').resolves([
        { id: 1, name: 'Martelo de Thor' },
        { id: 2, name: 'Traje de encolhimento' },
      ]);

      const result = await productsService.getAll();

      expect(result).to.be.an('array')
      expect(result).to.have.length(2);
    })
    it('getById retorna o produto', async () => {
      sinon.stub(productsModel, 'getById').resolves([
  { id: 1, name: 'Martelo de Thor' },
]);

      const result = await productsModel.getById(1);

      expect(result).to.be.an('array');
      expect(result).to.have.length(1);
    })
  })
})
