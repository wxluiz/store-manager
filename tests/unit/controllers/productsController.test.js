const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai')

chai.use(sinonChai);

const { expect } = chai;

const productsService = require('../../../src/services/productsService');
const productsController = require('../../../src/controllers/productsController');

const { newProduct, productWithId } = require('../models/mock/products.mock');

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
    it('cadastra o produto com sucesso', async () => {
      const res = {};

      const req = {
        body: newProduct,
      };

      res.status = sinon.stub().returns(res);
      res.json = sinon.stub().returns();

      sinon.stub(productsService, 'registerProduct').resolves({
        type: null,
        message: productWithId,
      });

      await productsController.registerProduct(req, res);

      expect(res.status).to.have.been.calledWith(201);
      expect(res.json).to.have.been.calledWith(productWithId);
    })
  })
  describe('casos de falha', async () => {
    afterEach(() => sinon.restore())
    it('retorna uma mensagem de erro ao enviar um produto com nome invalido', async () => {
      const res = {};
  
      const req = {
        body: {
          name: 'oi'
        },
      };
  
      res.status = sinon.stub().returns(res);
      res.json = sinon.stub().returns();
  
      sinon.stub(productsService, 'registerProduct').resolves({
        type: 'INVALID_VALUE',
        message: '',
      });
  
      await productsController.registerProduct(req, res);
  
      expect(res.status).to.have.been.calledWith(422);
      expect(res.json).to.have.been.calledWith({ message: '"name" length must be at least 5 characters long'});
    })
    // it('retorna um erro se o produto não for encontrado', async () => {
    //   const res = {}
    //   const req = { params: { id: 1 } }

    //   res.status = sinon.stub().returns(res);
    //   res.json = sinon.stub().returns();

    //   sinon.stub(productsService, 'getById').resolves({
    //     type: 'PRODUCT_NOT_FOUND',
    //     message: 'Product not found',
    //   });

    //   await productsController.registerProduct(req, res);

    //   expect(res.status).to.have.been.calledWith(404);
    //   expect(res.json).to.have.been.calledWith({ message: 'Product not found' });
    // })
  })
})