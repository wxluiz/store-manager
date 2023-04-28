const { expect } = require("chai");
const sinon = require("sinon");

const productsModel = require("../../../src/models/productsModel");
const productsService = require("../../../src/services/productsService");

const { getAllMock } = require('../models/mock/products.mock')

describe("testando camada de Service", () => {
  describe("casos de sucesso", () => {
    afterEach(() => sinon.restore());
    it("getAll retorna todos os produtos", async () => {
      sinon.stub(productsModel, "getAll").resolves([
        { id: 1, name: "Martelo de Thor" },
        { id: 2, name: "Traje de encolhimento" },
      ]);

      const result = await productsService.getAll();

      expect(result).to.be.an("array");
      expect(result).to.have.length(2);
    });
    it("getById retorna o produto", async () => {
      sinon
        .stub(productsModel, 'getById')
        .resolves(getAllMock[0]);

      const result = await productsService.getById(1);

      expect(result.type).to.equal(null);
      expect(result.message).to.deep.equal(getAllMock[0]);
    });
    it('cria um novo produto', async () => {
      sinon.stub(productsModel, 'registerProduct').resolves({ id: 42, name: 'ProdutoX' });

      const result = await productsService.registerProduct({ name: "ProdutoX" });

      expect(result.type).to.equal(null);
      expect(result.message).to.deep.equal({ id: 42, name: 'ProdutoX' });
    })
  });
  describe('casos de falha', async () => {
    afterEach(() => sinon.restore());
    it('retorna um erro caso não encontro um produto com aquele id', async () => {
      sinon.stub(productsModel, 'getById').resolves(undefined);
      
      const result = await productsService.getById(1);

      expect(result.type).to.equal('PRODUCT_NOT_FOUND');
      expect(result.message).to.equal('Product not found');
    })
    it('retorna um erro ao cadastrar um produto com nome inválido', async () => {
      
      const result = await productsService.registerProduct({ name: 'oi' });

      expect(result.type).to.equal('INVALID_VALUE');
      expect(result.message).to.equal('');
    })
    // it('retorna um erro ao não passar um nome para o novo produto', async () => {

    //   const result = productsService.registerProduct({ nome: 'ProdutoX' });

    //   expect(result.type).to.equal('MISSING_KEY');
    //   expect(result.message).to.equal('');
    // })
  })
});
