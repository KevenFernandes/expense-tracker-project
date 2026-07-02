# Expense Tracker Front-end

Este projeto é um aplicativo web que gerencia contas, categorias e despesas financeiras. Ele utiliza uma arquitetura modular e reutilizável, seguindo práticas de TypeScript, React e Next.js.

## Tecnologias

- **TypeScript**: Para tipagem estática dos tipos.
- **React**: Framework para construção da interface do usuário.
- **Next.js**: Framework para aplicações web React com foco em SEO e pre-rendering.
- **Axios**: Cliente HTTP baseado em Promises para fazer chamadas de API.
- **Zod**: Biblioteca para validação de dados usando TypeScript.
- **Jest/React Testing Library**: Para testes unitários e integrados.

## Funcionalidades Principais

O projeto oferece as seguintes funcionalidades principais:

- **Gerenciamento de Contas**: Criação, atualização e exclusão de contas financeiras.
- **Gerenciamento de Categorias**: Criação, atualização e exclusão de categorias de despesa.
- **Controle de Despesas**: Registro de novas despesas, atualização das informações existentes e acompanhamento do limite de gastos.
- **Autenticação**: Login e logout de usuários, com registro de novos usuários e alteração de senha.
- **Exibição de Informações de Usuário**: Visualização e edição dos dados pessoais do usuário.

## Estrutura de Pastas

O projeto é organizado em várias pastas principais, cada uma com um propósito específico:

```
src/
├── actions/
│   ├── account/
│   │   ├── account-create-action.ts
│   │   └── account-update-action.ts
│   ├── category/
│   │   ├── category-create-action.ts
│   │   └── category-update-action.ts
│   ├── expense/
│   │   ├── expense-create.ts
│   │   └── expense-update.ts
│   ├── login/
│   │   ├── login-action.ts
│   │   └── logout-action.ts
│   └── register/
│       └── register-action.ts
├── hooks/
│   └── useAppData.ts
├── lib/
│   └── session.ts
├── proxy.ts
├── types/
│   ├── account-type.ts
│   ├── category-type.ts
│   ├── expense-type.ts
│   └── user-type.ts
└── utils/
│   └── formatDate.ts
public/
├── images/
├── fonts/
styles/
└── globals.css
next.config.ts
package.json
postcss.config.mjs
README.md
tsconfig.json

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
   cd expense-tracker-front
   ```

3. Configure as variáveis de ambiente no arquivo `.env` (baseado em `.env.example`). Exemplo:

   ```
    NEXT_PUBLIC_API_URL=http://localhost:3001
    SECRET_KEY=seu-segredo-jwt
    NODE_ENV=development
   ```

4. Instale as dependências do projeto:

   ```bash
   npm install
   ```

### Variáveis de Ambiente

- `NEXT_PUBLIC_API_URL`: URL da API backend.
- `SECRET_KEY`: secret key do backend.

## Funcionalidades Principais

O projeto oferece as seguintes funcionalidades principais:

- **Gerenciamento de Contas**: Criação, atualização e exclusão de contas financeiras.
- **Gerenciamento de Categorias**: Criação, atualização e exclusão de categorias de despesa.
- **Controle de Despesas**: Registro de novas despesas, atualização das informações existentes e acompanhamento do limite de gastos.
- **Autenticação**: Login e logout de usuários, com registro de novos usuários e alteração de senha.
- **Exibição de Informações de Usuário**: Visualização e edição dos dados pessoais do usuário.
