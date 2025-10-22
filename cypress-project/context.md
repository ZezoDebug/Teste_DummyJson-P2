Seja QA por um dia
Valendo 3 pontos
O desafio é explorar a API DummyJSON (https://dummyjson.com/docs) e verificar o
comportamento de todos os endpoints, documentar possíveis falhas e criar testes
automatizados em Cypress.
🚫 Regras
● Trabalho em grupo de até 4 pessoas.
● Não é obrigatório usar BDD.
● Não será aceito trabalho fora do prazo.
● É proibido o uso de IA para gerar os testes.
Você deve criar uma suíte de testes em Cypress que valide os principais endpoints
da DummyJSON.
Você e sua equipe deverão:
● Pensar como um QA profissional: validar, questionar e documentar.
● Criar testes automatizados reais e organizados no Cypress.
Exercícios obrigatórios:
1. GET – Produtos
○ Validar se retorna lista de produtos.
○ Verificar se ao usar limit=5 só retorna 5 itens.
○ Garantir que cada produto possui os campos esperados (id, title, price etc.).
2. GET – Usuários
○ Validar a lista de usuários.
○ Verificar se ao buscar por ID retorna um único usuário válido.
○ Testar erro ao buscar por ID inexistente.
3. POST – Adicionar item (ex: produto ou comentário)
○ Enviar um POST com dados válidos e validar a resposta.
○ Enviar um POST com dados inválidos e validar mensagem de erro.
4. PUT/PATCH – Atualizar
○ Atualizar um recurso existente e verificar se o retorno reflete a atualização.
○ Testar atualização com campo inválido.
5. DELETE – Remover recurso
○ Validar se o endpoint retorna uma resposta plausível após um DELETE.
○ Testar exclusão de um recurso inexistente.
📂 Entrega
○ Pasta com os testes em Cypress.
○ Documento/README explicando:
■ Nome dos integrantes
■ Quais falhas ou comportamentos inesperados foram encontrados
(Documentar conforme estudado na aula).
■ Conclusão: vocês consideram a API confiável? Por quê?
Dica: Pense como um QA profissional. Questione se as respostas da API
realmente fazem sentido, se tratam de erros corretamente e se cumprem o
que a documentação promete.
Estrutura sugerida do projeto:
dummyjson-tests/
│
├── cypress/
│ ├── e2e/
│ │ ├── products_api.cy.js
│ │ ├── users_api.cy.js
│ │ ├── posts_api.cy.js
│ │ └── todos_api.cy.js
│ │
│ └── support/
│ └── e2e.js
│
├── cypress.config.js
└── package.jsons