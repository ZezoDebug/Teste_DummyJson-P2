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

  it('Deve adicionar um produto com dados válidos', () => {
    cy.request('POST', `${baseUrl}/add`, {
      title: 'Novo Produto',
      description: 'Descrição do novo produto',
      price: 99.99,
      discountPercentage: 10,
      rating: 4.5,
      stock: 50,
      brand: 'Marca Teste',
      category: 'Categoria Teste',
      thumbnail: 'https://example.com/thumbnail.jpg',
      images: ['https://example.com/image1.jpg']
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('title', 'Novo Produto');
      expect(response.body).to.have.property('price', 99.99);
    });
  });

  it('Deve retornar erro ao adicionar produto com dados inválidos', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/add`,
      body: {
        title: '',
        price: 'invalid'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve atualizar um produto existente', () => {
    cy.request('PUT', `${baseUrl}/1`, {
      title: 'Produto Atualizado'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('title', 'Produto Atualizado');
    });
  });

  it('Deve retornar erro ao atualizar produto com campo inválido', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/1`,
      body: {
        price: 'invalid_price'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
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
