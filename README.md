# WaterySoil - Plataforma IoT para Agricultura Inteligente

Uma plataforma completa de monitoramento agrícola usando sensores IoT, desenvolvida com React + TypeScript no frontend e Node.js + Express + MongoDB no backend.

## 🌱 Funcionalidades

### Frontend
- **Landing Page** - Apresentação da plataforma com métricas em tempo real
- **Autenticação** - Sistema completo de login e cadastro
- **Dashboard** - Monitoramento em tempo real dos sensores
- **Responsivo** - Interface adaptada para desktop e mobile
- **Design System** - Componentes reutilizáveis com TailwindCSS

### Backend
- **API RESTful** - Endpoints para autenticação e dados dos sensores
- **Autenticação JWT** - Sistema seguro de autenticação
- **MongoDB** - Banco de dados NoSQL para armazenamento
- **Validação** - Validação robusta de dados de entrada
- **Middleware** - Sistema de middleware para segurança e validação

### Sensores Monitorados
- 💧 **Umidade do Solo** - Monitoramento da umidade em tempo real
- 🧪 **pH do Solo** - Controle do pH para otimização das culturas
- 🌡️ **Temperatura** - Monitoramento da temperatura ambiente
- 🌿 **Nutrientes NPK** - Análise dos nutrientes do solo

## 🚀 Como Executar

### Pré-requisitos
- Node.js (v18 ou superior)
- MongoDB (local ou MongoDB Atlas)
- npm ou yarn

### 1. Instalação das Dependências

```bash
# Instalar dependências do frontend
npm install

# Instalar dependências do backend
cd backend
npm install
cd ..
```

### 2. Configuração do Ambiente

Crie um arquivo `.env` na pasta `backend/` com as seguintes variáveis:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/waterysoil

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### 3. Inicializar o Banco de Dados

```bash
# Popular o banco com dados de exemplo
npm run seed
```

### 4. Executar a Aplicação

```bash
# Terminal 1 - Frontend (Vite)
npm run dev

# Terminal 2 - Backend (Express)
npm run server
```

A aplicação estará disponível em:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## 👥 Contas de Teste

Após executar o seed, você pode usar estas contas para testar:

```
Usuário: joao@fazenda.com
Senha: password123

Usuário: maria@agro.com  
Senha: password123

Admin: admin@waterysoil.com
Senha: admin123
```

## 📁 Estrutura do Projeto

```
├── src/                    # Frontend React + TypeScript
│   ├── components/         # Componentes reutilizáveis
│   │   ├── Button.tsx      # Componente de botão customizável
│   │   ├── Input.tsx       # Componente de input com validação
│   │   ├── Card.tsx        # Componente de card base
│   │   ├── Header.tsx      # Cabeçalho da aplicação
│   │   ├── Icons.tsx       # Ícones SVG dos sensores
│   │   ├── SensorCard.tsx  # Card específico para sensores
│   │   ├── SensorChart.tsx # Gráfico de histórico dos sensores
│   │   ├── SystemStatus.tsx # Status do sistema IoT
│   │   ├── RecentAlerts.tsx # Alertas recentes
│   │   ├── QuickActions.tsx # Ações rápidas do dashboard
│   │   └── index.ts        # Barrel exports dos componentes
│   ├── pages/             # Páginas da aplicação
│   │   ├── Home.tsx        # Landing page
│   │   ├── Login.tsx       # Página de login
│   │   ├── Register.tsx    # Página de cadastro
│   │   ├── Dashboard.tsx   # Dashboard principal
│   │   └── index.ts        # Barrel exports das páginas
│   ├── hooks/             # Custom hooks
│   │   ├── useAuth.tsx     # Provider de autenticação
│   │   ├── useAuthHook.ts  # Hook useAuth separado
│   │   └── index.ts        # Barrel exports dos hooks
│   ├── contexts/          # Contextos React
│   │   └── AuthContext.ts  # Contexto de autenticação
│   ├── types/             # Definições de tipos TypeScript
│   │   └── index.ts        # Tipos da aplicação
│   └── utils/             # Utilitários
├── backend/               # Backend Node.js + Express
│   ├── src/
│   │   ├── controllers/   # Controladores das rotas
│   │   │   ├── authController.js    # Autenticação
│   │   │   └── sensorController.js  # Sensores
│   │   ├── models/        # Modelos do MongoDB
│   │   │   ├── User.js              # Modelo de usuário
│   │   │   └── SensorData.js        # Modelo de dados dos sensores
│   │   ├── routes/        # Definição das rotas
│   │   │   ├── auth.js              # Rotas de autenticação
│   │   │   ├── sensors.js           # Rotas dos sensores
│   │   │   └── users.js             # Rotas de usuários (admin)
│   │   ├── middleware/    # Middleware de autenticação e validação
│   │   │   ├── auth.js              # Middleware de autenticação JWT
│   │   │   └── validation.js        # Middleware de validação
│   │   ├── utils/         # Utilitários
│   │   │   └── seedData.js          # Script para popular dados
│   │   └── server.js      # Servidor principal
│   ├── .env              # Variáveis de ambiente
│   └── package.json      # Dependências do backend
├── tailwind.config.js     # Configuração do TailwindCSS
├── postcss.config.js      # Configuração do PostCSS
├── vite.config.ts         # Configuração do Vite
├── tsconfig.json          # Configuração do TypeScript
├── eslint.config.js       # Configuração do ESLint
├── package.json           # Dependências do frontend
└── PROJETO_README.md      # Documentação do projeto
```

## 🏗️ Arquitetura e Organização

### Frontend (React + TypeScript)
- **Componentes Modulares**: Cada componente tem responsabilidade única e é reutilizável
- **Hooks Customizados**: Lógica de estado separada em hooks para reusabilidade
- **Contextos Isolados**: Contextos React em arquivos separados para melhor organização
- **Barrel Exports**: Arquivos index.ts para facilitar imports
- **Tipagem Forte**: TypeScript em todos os arquivos com tipos bem definidos
- **ESLint + Prettier**: Código padronizado e sem erros de lint

### Backend (Node.js + Express)
- **Arquitetura MVC**: Separação clara entre Models, Views (JSON) e Controllers
- **Middleware Chain**: Sistema de middleware para autenticação, validação e segurança
- **Modelos Mongoose**: Schemas bem definidos com validações e métodos customizados
- **Validação Robusta**: express-validator para validação de entrada
- **Segurança**: JWT, bcrypt, helmet, rate limiting e CORS

### Padrões de Código
- **Documentação Inline**: JSDoc em todas as funções e componentes
- **Tratamento de Erros**: Try-catch com logging adequado
- **Responsividade**: Mobile-first design com TailwindCSS
- **Performance**: Lazy loading e otimizações de bundle

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19** - Biblioteca para interfaces de usuário
- **TypeScript** - Superset tipado do JavaScript
- **Vite** - Build tool e dev server
- **TailwindCSS** - Framework CSS utilitário
- **React Router** - Roteamento do lado do cliente

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web para Node.js
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticação baseada em tokens
- **bcryptjs** - Hash de senhas
- **express-validator** - Validação de dados

## 📊 APIs Disponíveis

### Autenticação
- `POST /api/auth/register` - Cadastro de usuário
- `POST /api/auth/login` - Login de usuário
- `GET /api/auth/profile` - Perfil do usuário
- `PUT /api/auth/profile` - Atualizar perfil

### Sensores
- `GET /api/sensors/latest` - Últimas leituras dos sensores
- `GET /api/sensors` - Histórico de dados com paginação
- `POST /api/sensors` - Criar nova leitura
- `GET /api/sensors/analytics` - Analytics dos sensores
- `GET /api/sensors/status` - Status dos sensores

## 🔒 Segurança

- Autenticação JWT
- Hash de senhas com bcrypt
- Validação de entrada com express-validator
- Rate limiting
- Helmet para headers de segurança
- CORS configurado

## 📱 Responsividade

A interface foi desenvolvida com design responsivo usando TailwindCSS, funcionando perfeitamente em:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📚 Documentação

### Documentação do Código
- **DOCUMENTACAO_CODIGO.md** - Documentação detalhada da arquitetura e padrões de código
- **JSDoc inline** - Documentação inline em todas as funções e componentes
- **TypeScript** - Tipagem forte com interfaces bem documentadas
- **Comentários explicativos** - Código comentado para facilitar manutenção

### Padrões de Código
- **ESLint** - Linting rigoroso sem erros
- **Prettier** - Formatação consistente
- **Conventional Commits** - Padrão de commits
- **Arquitetura limpa** - Separação clara de responsabilidades

### Estrutura de Documentação
```
├── PROJETO_README.md          # Documentação principal
├── DOCUMENTACAO_CODIGO.md     # Arquitetura e padrões
├── src/                       # Código documentado inline
│   ├── types/index.ts         # Interfaces TypeScript documentadas
│   ├── hooks/                 # Hooks com JSDoc
│   ├── components/            # Componentes documentados
│   └── pages/                 # Páginas com documentação
└── backend/src/               # Backend documentado
    ├── models/                # Modelos com comentários
    ├── controllers/           # Controladores documentados
    └── middleware/            # Middleware comentado
```

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
