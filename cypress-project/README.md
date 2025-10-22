# DummyJSON API Testing Project

## Integrantes da Equipe
- [Nome do integrante 1]
- [Nome do integrante 2]
- [Nome do integrante 3]
- [Nome do integrante 4]

## Falhas ou Comportamentos Inesperados Encontrados

### 1. Falta de Validação em POST com Dados Inválidos
**Endpoint:** POST `/products/add` e similares
**Descrição:** A API aceita e processa dados inválidos (ex: `title` vazio, `price` como string não-numérica) retornando status 200 e criando o recurso com dados incorretos.
**Comportamento esperado:** Deveria retornar status 400 com mensagem de erro para dados inválidos.
**Impacto:** Permite criação de recursos com dados inconsistentes.

### 2. Falta de Validação em PUT com Campos Inválidos
**Endpoint:** PUT `/products/{id}` e similares
**Descrição:** Campos inválidos são aceitos sem validação, atualizando o recurso com dados incorretos.
**Comportamento esperado:** Deveria rejeitar atualizações com dados inválidos.
**Impacto:** Recursos podem ser corrompidos com dados inválidos.

## Conclusão: A API não é confiável para produção devido à falta de validação adequada de dados, permitindo criação e atualização de recursos com informações inválidas.