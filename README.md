# LP CRM

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> Projeto Next.js moderno com Shadcn/ui e MongoDB configurado para sistemas CRM.

## 🚀 Funcionalidades

- **Next.js 14** com App Router e TypeScript
- **Shadcn/ui** para componentes acessíveis e customizáveis
- **MongoDB** com Mongoose para banco de dados NoSQL
- **Tailwind CSS** para estilização utilitária
- **API Routes** para backend completo
- **Hooks personalizados** para gerenciamento de estado
- **Validações** e tratamento de erros
- **Interface responsiva** e moderna

## 📋 Pré-requisitos

- Node.js 18+ 
- MongoDB instalado e rodando localmente
- Ou conta no MongoDB Atlas

## 🛠️ Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/SEU_USUARIO/lp-crm.git
cd lp-crm
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
```bash
# Crie um arquivo .env.local na raiz do projeto
MONGODB_URI=mongodb://localhost:27017/lp-crm
MONGODB_DB_NAME=lp-crm
NODE_ENV=development
```

4. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

5. **Abra [http://localhost:3000](http://localhost:3000) no seu navegador.**

## 🗄️ Configuração do MongoDB

### MongoDB Local
1. Instale o [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Inicie o serviço MongoDB
3. Use a URI: `mongodb://localhost:27017/lp-crm`

### MongoDB Atlas
1. Crie uma conta no [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Crie um cluster gratuito
3. Configure o IP de acesso (0.0.0.0/0 para desenvolvimento)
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

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "name": "João Silva",
      "email": "joao@exemplo.com",
      "role": "user",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "count": 1
}
```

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

O projeto inclui os seguintes componentes configurados:
- **Button** - Com todas as variantes (default, secondary, destructive, outline, ghost, link)
- **Card** - Header, Content, Title, Description
- **Input** - Campos de entrada estilizados
- **Label** - Rótulos para formulários
- **Form** - Componentes de formulário

## 📝 Scripts Disponíveis

```bash
npm run dev          # Inicia o servidor de desenvolvimento
npm run build        # Cria o build de produção
npm run start        # Inicia o servidor de produção
npm run lint         # Executa o ESLint
```

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte seu repositório ao [Vercel](https://vercel.com)
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Outras plataformas
- **Netlify** - Suporte completo ao Next.js
- **Railway** - Deploy simples e rápido
- **DigitalOcean App Platform** - Para projetos maiores

## 🤝 Contribuindo

1. Faça um Fork do projeto
2. Crie uma Branch para sua Feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a Branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Templates disponíveis
- [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md)
- [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md)
- [Pull Request](.github/pull_request_template.md)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🙏 Agradecimentos

- [Next.js](https://nextjs.org/) - Framework React
- [Shadcn/ui](https://ui.shadcn.com/) - Componentes acessíveis
- [MongoDB](https://www.mongodb.com/) - Banco de dados NoSQL
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitário

## 📞 Suporte

Se você tiver alguma dúvida ou problema:

1. Verifique as [Issues](https://github.com/SEU_USUARIO/lp-crm/issues) existentes
2. Crie uma nova [Issue](https://github.com/SEU_USUARIO/lp-crm/issues/new)
3. Entre em contato através do email: seu-email@exemplo.com

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!**
