describe('API DummyJSON - Todos', () => {
  const baseUrl = 'https://dummyjson.com/todos';

  it('Deve retornar a lista de todos', () => {
    cy.request(baseUrl).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.todos).to.be.an('array').and.not.be.empty;
    });
  });

  it('Deve retornar apenas 5 todos quando limit=5', () => {
    cy.request(`${baseUrl}?limit=5`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.todos).to.have.length(5);
    });
  });

  it('Cada todo deve possuir os campos esperados', () => {
    cy.request(baseUrl).then((response) => {
      const todo = response.body.todos[0];
      expect(todo).to.have.all.keys(
        'id',
        'todo',
        'completed',
        'userId'
      );
    });
  });

  it('Deve retornar um único todo válido ao buscar por ID', () => {
    cy.request(`${baseUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('todo');
      expect(response.body).to.have.property('completed');
    });
  });

  it('Deve retornar erro ao buscar todo inexistente', () => {
    cy.request({
      url: `${baseUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Todo with id');
    });
  });

  it('Deve adicionar um todo com dados válidos', () => {
    cy.request('POST', `${baseUrl}/add`, {
      todo: 'Novo todo',
      completed: false,
      userId: 1
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('todo', 'Novo todo');
      expect(response.body).to.have.property('completed', false);
    });
  });

  it('Deve retornar erro ao adicionar todo com dados inválidos', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/add`,
      body: {
        todo: '',
        completed: 'invalid'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve atualizar um todo existente', () => {
    cy.request('PUT', `${baseUrl}/1`, {
      completed: true
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('completed', true);
    });
  });

  it('Deve retornar erro ao atualizar todo com campo inválido', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/1`,
      body: {
        completed: 'invalid_boolean'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve deletar um todo existente e retornar resposta plausível', () => {
    cy.request('DELETE', `${baseUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('todo');
      expect(response.body).to.have.property('isDeleted', true);
      expect(response.body).to.have.property('deletedOn');
    });
  });

  it('Deve retornar erro ao tentar deletar todo inexistente', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Todo with id');
    });
  });
});