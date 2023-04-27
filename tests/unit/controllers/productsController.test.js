const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai')

chai.use(sinonChai);

const { expect } = chai;

const productsService = require('../../../src/services/productsService');
const productsController = require('../../../src/controllers/productsController');

describe('testando camada de Controller', () => {
  describe('casos de sucesso', () => {
    afterEach(() => sinon.restore())
    it('getAll retorna todos os produtos', async () => {
      const res = {};
      const req = {};

      res.status = sinon.stub().returns(res);
      res.json = sinon.stub().returns();
      
      sinon.stub(productsService, 'getAll').resolves([
        { id: 1, name: 'Martelo de Thor' },
        { id: 2, name: 'Traje de encolhimento' },
      ]);

      await productsController.getAll(req, res);

      expect(res.status).to.have.been.calledWith(200)
      expect(res.json).to.have.been.calledWith([
        { id: 1, name: 'Martelo de Thor' },
        { id: 2, name: 'Traje de encolhimento' },
      ])
    })
    it('getById retorna o produto', async () => {
      const res = {};
      const req = {
        params: {
        id: 1,
      }};

      res.status = sinon.stub().returns(res);
      res.json = sinon.stub().returns();
      
      sinon.stub(productsService, 'getById').resolves({
        type: null,
        message: { id: 1, name: 'Martelo de Thor' },
      })

      await productsController.getById(req, res);

      expect(res.status).to.have.been.calledWith(200)
      expect(res.json).to.have.been.calledWith({ id: 1, name: 'Martelo de Thor' });
    })
  })
})