describe('API DummyJSON - Usuários', () => {
  const baseUrl = 'https://dummyjson.com/users';

  it('Deve retornar a lista de usuários', () => {
    cy.request(baseUrl).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.users).to.be.an('array').and.not.be.empty;
    });
  });

  it('Deve retornar um único usuário válido ao buscar por ID', () => {
    cy.request(`${baseUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('firstName');
      expect(response.body).to.have.property('email');
    });
  });

  it('Deve retornar erro ao buscar usuário inexistente', () => {
    cy.request({
      url: `${baseUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('User with id');
    });
  });

  it('Deve deletar um usuário existente e retornar resposta plausível', () => {
    cy.request('DELETE', `${baseUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('firstName');
      expect(response.body).to.have.property('isDeleted', true);
      expect(response.body).to.have.property('deletedOn');
    });
  });

  it('Deve retornar erro ao tentar deletar usuário inexistente', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('User with id');
    });
  });
});
