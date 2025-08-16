# LP CRM

Projeto Next.js com Shadcn/ui e MongoDB configurado.

## 🚀 Funcionalidades

- **Next.js 14** com App Router
- **TypeScript** para tipagem estática
- **Tailwind CSS** para estilização
- **Shadcn/ui** para componentes acessíveis
- **MongoDB** com Mongoose para banco de dados
- **API Routes** para backend
- **Hooks personalizados** para gerenciamento de estado

## 📋 Pré-requisitos

- Node.js 18+
- MongoDB instalado e rodando localmente
- Ou conta no MongoDB Atlas

## 🛠️ Instalação

1. Clone o repositório:

```bash
git clone <seu-repositorio>
cd lp-crm
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

```bash
# Crie um arquivo .env.local na raiz do projeto
MONGODB_URI=mongodb://localhost:27017/lp-crm
MONGODB_DB_NAME=lp-crm
NODE_ENV=development
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🗄️ Configuração do MongoDB

### MongoDB Local

1. Instale o MongoDB Community Server
2. Inicie o serviço MongoDB
3. Use a URI: `mongodb://localhost:27017/lp-crm`

### MongoDB Atlas

1. Crie uma conta no [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Crie um cluster
3. Configure o IP de acesso
4. Use a URI de conexão fornecida

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   │   └── users/         # Endpoints de usuários
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/             # Componentes reutilizáveis
│   └── ui/                # Componentes do Shadcn/ui
├── hooks/                  # Hooks personalizados
│   └── useUsers.ts        # Hook para gerenciar usuários
├── lib/                    # Utilitários e configurações
│   ├── mongodb.ts         # Configuração da conexão MongoDB
│   └── utils.ts           # Funções utilitárias
├── models/                 # Modelos Mongoose
│   └── User.ts            # Modelo de usuário
└── types/                  # Definições de tipos TypeScript
    └── mongodb.d.ts       # Tipos para MongoDB
```

## 🔧 Uso da API

### Endpoints disponíveis

#### GET /api/users

Lista todos os usuários cadastrados.

#### POST /api/users

Cria um novo usuário.

**Body:**

```json
{
  "name": "Nome do Usuário",
  "email": "email@exemplo.com",
  "role": "user"
}
```

**Roles disponíveis:**

- `user` - Usuário comum
- `manager` - Gerente
- `admin` - Administrador

## 🎨 Componentes Shadcn/ui

O projeto inclui os seguintes componentes:

- Button (com todas as variantes)
- Card (Header, Content, Title, Description)
- Input
- Label
- Form

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria o build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o ESLint

## 🌟 Próximos Passos

- [ ] Autenticação e autorização
- [ ] Mais modelos de dados (Clientes, Produtos, etc.)
- [ ] Dashboard com gráficos
- [ ] Sistema de notificações
- [ ] Testes automatizados
- [ ] Deploy automatizado

## 📄 Licença

Este projeto está sob a licença MIT.
