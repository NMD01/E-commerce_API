# E-commerce API

API REST para um sistema de e-commerce desenvolvida com NestJS.

## 🚀 Tecnologias

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Docker
- JWT
- Bcrypt
- Swagger

## ✨ Funcionalidades

- Cadastro de usuários
- Login com JWT
- Hash de senha com bcrypt
- Autenticação via Bearer Token
- Validação de dados
- Documentação com Swagger

## Roadmap

- ✅ Autenticação JWT
- ✅ CRUD de Usuários
- ⏳ CRUD de Categorias
- ⏳ CRUD de Produtos
- ⏳ Upload de imagens
- ⏳ Carrinho
- ⏳ Pedidos
- ⏳ Paginação
- ⏳ Testes

## 📖 Documentação da API

Após iniciar a aplicação, acesse:

http://localhost:3000/api

A documentação interativa está disponível através do Swagger.

## ⚙️ Como executar

```bash
git clone ...

npm install

docker compose up -d

npm run migration:run

npm run start:dev
