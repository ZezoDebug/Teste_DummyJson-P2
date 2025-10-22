describe('API DummyJSON - Posts e Comments', () => {
  const postsUrl = 'https://dummyjson.com/posts';
  const commentsUrl = 'https://dummyjson.com/comments';

  it('Deve retornar a lista de posts', () => {
    cy.request(postsUrl).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.posts).to.be.an('array').and.not.be.empty;
    });
  });

  it('Deve retornar apenas 5 posts quando limit=5', () => {
    cy.request(`${postsUrl}?limit=5`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.posts).to.have.length(5);
    });
  });

  it('Cada post deve possuir os campos esperados', () => {
    cy.request(postsUrl).then((response) => {
      const post = response.body.posts[0];
      expect(post).to.have.all.keys(
        'id',
        'title',
        'body',
        'userId',
        'tags',
        'reactions'
      );
    });
  });

  it('Deve retornar um único post válido ao buscar por ID', () => {
    cy.request(`${postsUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('title');
      expect(response.body).to.have.property('body');
    });
  });

  it('Deve retornar erro ao buscar post inexistente', () => {
    cy.request({
      url: `${postsUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Post with id');
    });
  });

  it('Deve adicionar um post com dados válidos', () => {
    cy.request('POST', `${postsUrl}/add`, {
      title: 'Novo Post',
      body: 'Conteúdo do novo post',
      userId: 1,
      tags: ['tag1', 'tag2'],
      reactions: 0
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('title', 'Novo Post');
      expect(response.body).to.have.property('body', 'Conteúdo do novo post');
    });
  });

  it('Deve retornar erro ao adicionar post com dados inválidos', () => {
    cy.request({
      method: 'POST',
      url: `${postsUrl}/add`,
      body: {
        title: '',
        body: ''
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve atualizar um post existente', () => {
    cy.request('PUT', `${postsUrl}/1`, {
      title: 'Post Atualizado'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('title', 'Post Atualizado');
    });
  });

  it('Deve retornar erro ao atualizar post com campo inválido', () => {
    cy.request({
      method: 'PUT',
      url: `${postsUrl}/1`,
      body: {
        userId: 'invalid_id'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve deletar um post existente e retornar resposta plausível', () => {
    cy.request('DELETE', `${postsUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('title');
      expect(response.body).to.have.property('isDeleted', true);
      expect(response.body).to.have.property('deletedOn');
    });
  });

  it('Deve retornar erro ao tentar deletar post inexistente', () => {
    cy.request({
      method: 'DELETE',
      url: `${postsUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Post with id');
    });
  });

  it('Deve retornar a lista de comentários', () => {
    cy.request(commentsUrl).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.comments).to.be.an('array').and.not.be.empty;
    });
  });

  it('Deve retornar apenas 5 comentários quando limit=5', () => {
    cy.request(`${commentsUrl}?limit=5`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.comments).to.have.length(5);
    });
  });

  it('Cada comentário deve possuir os campos esperados', () => {
    cy.request(commentsUrl).then((response) => {
      const comment = response.body.comments[0];
      expect(comment).to.have.all.keys(
        'id',
        'body',
        'postId',
        'user'
      );
    });
  });

  it('Deve retornar um único comentário válido ao buscar por ID', () => {
    cy.request(`${commentsUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('body');
      expect(response.body).to.have.property('postId');
    });
  });

  it('Deve retornar erro ao buscar comentário inexistente', () => {
    cy.request({
      url: `${commentsUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Comment with id');
    });
  });

  it('Deve adicionar um comentário com dados válidos', () => {
    cy.request('POST', `${commentsUrl}/add`, {
      body: 'Novo comentário',
      postId: 1,
      userId: 1
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('body', 'Novo comentário');
      expect(response.body).to.have.property('postId', 1);
    });
  });

  it('Deve retornar erro ao adicionar comentário com dados inválidos', () => {
    cy.request({
      method: 'POST',
      url: `${commentsUrl}/add`,
      body: {
        body: '',
        postId: 'invalid'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve atualizar um comentário existente', () => {
    cy.request('PUT', `${commentsUrl}/1`, {
      body: 'Comentário atualizado'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('body', 'Comentário atualizado');
    });
  });

  it('Deve retornar erro ao atualizar comentário com campo inválido', () => {
    cy.request({
      method: 'PUT',
      url: `${commentsUrl}/1`,
      body: {
        postId: 'invalid_post_id'
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve deletar um comentário existente e retornar resposta plausível', () => {
    cy.request('DELETE', `${commentsUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('body');
      expect(response.body).to.have.property('isDeleted', true);
      expect(response.body).to.have.property('deletedOn');
    });
  });

  it('Deve retornar erro ao tentar deletar comentário inexistente', () => {
    cy.request({
      method: 'DELETE',
      url: `${commentsUrl}/9999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body.message).to.include('Comment with id');
    });
  });
});