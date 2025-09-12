# Angular Technical Challenge

Este projeto é um desafio técnico em Angular, criado para demonstrar arquitetura moderna, componentização, responsividade e integração com API simulada. O objetivo é entregar uma experiência completa de gestão de clientes, com código limpo, reutilizável e pronto para produção.

## Experiência da Aplicação

- Interface responsiva: tabela para desktop, cards com paginação para mobile.
- Autenticação protegida por JWT (mock).
- CRUD completo de clientes, com feedback visual e filtros dinâmicos.
- Componentes reutilizáveis e fácil manutenção.

## Funcionalidades

- **Login seguro**
- **Listagem, cadastro, edição e exclusão de clientes**
- **Filtro e busca em tempo real**
- **Paginação e ordenação**
- **Notificações e confirmações**
- **API fake com autenticação**

## Estrutura

- `src/app/features/auth` — autenticação
- `src/app/features/clientes` — gestão de clientes
- `src/app/shared/components` — componentes reutilizáveis
- `mock-api/db.json` — base de dados fake
- `server.js` — servidor Node.js para simular autenticação

## Scripts principais

```bash
npm start         # Inicia o frontend Angular
npm run json-server  # Inicia a API fake (porta 3000)
npm test          # Executa testes unitários com cobertura
```

# Cobertura dos Testes Unitários

O projeto possui uma cobertura de testes unitários robusta, conforme os resultados mais recentes:

- **Statements:** 97.25% (319/328)
- **Branches:** 86.66% (91/105)
- **Functions:** 99.23% (130/131)
- **Lines:** 97.8% (312/319)

Esses números demonstram o compromisso com a qualidade e a confiabilidade do código.

# Acesso ao sistema

- **Email** admin@gmail.com
- **Senha:** admin123

## Informações Técnicas

- **Angular:** 18+
- **Angular Material:** 18+
- **TypeScript:** 5.5+
- **Node.js:** 18+ (para rodar o mock server)
- **json-server/json-server-auth:** para simulação de API REST e autenticação JWT
- **Arquitetura modular**: fácil de escalar, adicionar novos módulos e componentes sem impactar o core.
- **Padrão de código limpo**: uso de services, guards, interceptors, interfaces e componentes standalone.
- **Pronto para deploy em cloud ou ambientes enterprise.**

## Como rodar

1. Instale as dependências:
	```bash
	npm install
	```
2. Inicie a API fake:
	```bash
	npm run json-server
	```
3. Em outro terminal, inicie o frontend:
	```bash
	npm start
	```
4. Acesse em [http://localhost:4200](http://localhost:4200)

---

**Desenvolvido para avaliação técnica e demonstração de boas práticas Angular.**

