# Expense Tracker Back-end

Este é um projeto baseado em NestJS para gerenciamento de contas, categorias e despesas. O projeto utiliza uma arquitetura modular para organizar as funcionalidades, incluindo autenticação, usuários, contas, categorias e despesas.

## Tecnologias

- **Node.js**: Versão 20 ou superior
- **NestJS**: Framework de desenvolvimento de back-end baseado em TypeScript.
- **TypeScript**: Versão 5.7 ou superior
- **MongoDB**: Banco de dados NoSQL para armazenamento de dados.
- **JWT**: Para autenticação e autorização dos usuários.
- **bcryptjs**: Para hash e comparação de senhas.

## Funcionalidades Principais

- **Autenticação**: Fornecimento de endpoints para login e gerenciamento de tokens JWT.
- **Contas**: Criação, atualização, exclusão e busca de contas por usuário.
- **Categorias**: Criação, atualização, exclusão e busca de categorias por usuário.
- **Despesas**: Criação, atualização, exclusão e busca de despesas por usuário.

Estas são as funcionalidades básicas do projeto. Para mais detalhes sobre cada endpoint e sua funcionalidade, consulte a documentação gerada pelo Swagger no endpoint `/api`.

## Estrutura de Pastas

```
src/
├── account/
│   ├── account.controller.ts
│   ├── account.module.ts
│   ├── account.service.ts
│   ├── dto/
│   │   ├── create-account.dto.ts
│   │   └── response-account.dto.ts
│   └── schemas/
│       └── account.schema.ts
├── auth/
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── dto/
│   │   └── login-auth.dto.ts
│   ├── guard/
│   │   └── jwt-auth.guard.ts
│   ├── strategy/
│   │   └── jwt.strategy.ts
│   └── types/
│       └── jwt-payload.types.ts
├── category/
│   ├── category.controller.ts
│   ├── category.module.ts
│   ├── category.service.ts
│   ├── dto/
│   │   ├── create-category.dto.ts
│   │   └── update-category.dto.ts
│   └── schemas/
│       └── category.schema.ts
├── common/
│   ├── hashing/
│   │   ├── bcrypt-hashing.service.ts
│   │   └── hashing.service.ts
│   └── module.ts
├── expense/
│   ├── dto/
│   │   ├── create-expense.dto.ts
│   │   └── update-expense.dto.ts
│   ├── expense.controller.ts
│   ├── expense.module.ts
│   ├── expense.service.ts
│   └── schemas/
│       └── expense.schema.ts
├── user/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   ├── response-user.dto.ts
│   │   ├── update-password.dto.ts
│   │   └── update-user.dto.ts
│   ├── user.controller.ts
│   ├── user.module.ts
│   ├── user.service.ts
│   └── schemas/
│       └── user.schema.ts
├── main.ts
├── types/
│   └── expense.types.ts
└── app.module.ts
```

## Como Executar o Projeto

### Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/KevenFernandes/expense-tracker-project.git
   cd expense-tracker-project
   ```

2. Encontre o projeto:

   ```bash
   cd expense-tracker-backend
   ```

3. Instale as dependências do projeto:

   ```bash
   npm install
   ```

### Variáveis de Ambiente

O projeto utiliza variáveis de ambiente para configurar a conexão com o banco de dados e outras configurações importantes.

1. Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

   ```
   MONGO_URI=mongodb://localhost:27017/seu-banco-de-dados
   JWT_SECRET=seu-segredo-jwt
   ```

### Execução

Para iniciar o servidor, execute o seguinte comando:

```bash
npm run start
```

O projeto será iniciado em `http://localhost:3000`.

## Como Testar a API (REST Client)

O projeto já inclui um arquivo chamado api.http na raiz com todas as rotas configuradas para testes (Users, Auth, Accounts, Categories e Expenses).

Para utilizá-lo:

- Instale a extensão **REST Client** no seu VS Code.
- Abra a pasta **rest-client** localizado na raiz do projeto.
- Clique em **Send Request** (o link em texto que aparece logo acima de cada rota) para disparar as requisições.
