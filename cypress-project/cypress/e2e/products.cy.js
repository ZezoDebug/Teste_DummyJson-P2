describe('API DummyJSON - Produtos', () => {
  const baseUrl = 'https://dummyjson.com/products';

  it('Deve retornar a lista de produtos', () => {
    cy.request(baseUrl).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.products).to.be.an('array').and.not.be.empty;
    });
  });

  it('Deve retornar apenas 5 produtos quando limit=5', () => {
    cy.request(`${baseUrl}?limit=5`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.products).to.have.length(5);
    });
  });

  it('Cada produto deve possuir os campos esperados', () => {
    cy.request(baseUrl).then((response) => {
      const product = response.body.products[0];
      expect(product).to.have.all.keys(
        'id',
        'title',
        'description',
        'price',
        'discountPercentage',
        'rating',
        'stock',
        'brand',
        'category',
        'thumbnail',
        'images'
      );
    });
  });

  it('Deve deletar um produto existente e retornar resposta plausível', () => {
    cy.request('DELETE', `${baseUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('title');
      expect(response.body).to.have.property('isDeleted', true);
      expect(response.body).to.have.property('deletedOn');
    });
  });

  it('Deve retornar erro ao tentar deletar produto inexistente', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Product with id');
    });
  });
});
