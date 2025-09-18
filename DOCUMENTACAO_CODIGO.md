# Documentação do Código - WaterySoil

## 📋 Visão Geral

Este documento fornece uma visão detalhada da arquitetura, padrões de código e documentação inline implementados no projeto WaterySoil.

## 🏗️ Arquitetura Frontend

### Estrutura de Componentes

#### Componentes Base (`src/components/`)
- **Button.tsx**: Componente de botão reutilizável com variantes (primary, secondary, outline, ghost)
- **Input.tsx**: Componente de input com label, ícone e validação de erro
- **Card.tsx**: Componente de card base para layout
- **Header.tsx**: Cabeçalho da aplicação com navegação e logout

#### Componentes Específicos
- **SensorCard.tsx**: Card especializado para exibir dados de sensores
- **SensorChart.tsx**: Gráfico de histórico dos sensores
- **SystemStatus.tsx**: Status geral do sistema IoT
- **RecentAlerts.tsx**: Lista de alertas recentes
- **QuickActions.tsx**: Ações rápidas do dashboard

### Gerenciamento de Estado

#### Contexto de Autenticação
```typescript
// src/contexts/AuthContext.ts
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
```

#### Hook Customizado
```typescript
// src/hooks/useAuthHook.ts
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

#### Provider de Autenticação
```typescript
// src/hooks/useAuth.tsx
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // Gerencia estado global de autenticação
  // Fornece funções: login, register, logout
  // Persiste sessão no localStorage
};
```

### Tipagem TypeScript

#### Tipos Principais (`src/types/index.ts`)
- **User**: Interface do usuário
- **SensorData**: Dados dos sensores IoT
- **Alert**: Alertas do sistema
- **SystemStatus**: Status geral do sistema
- **AuthContextType**: Contexto de autenticação
- **DashboardMetrics**: Métricas do dashboard

### Roteamento

#### Rotas Protegidas
```typescript
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();
  // Redireciona para login se não autenticado
};
```

#### Rotas Públicas
```typescript
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();
  // Redireciona para dashboard se já autenticado
};
```

## 🔧 Arquitetura Backend

### Modelos de Dados (`backend/src/models/`)

#### User.js
```javascript
/**
 * Schema do modelo User para MongoDB
 * - Validações de entrada
 * - Hash automático de senha
 * - Métodos de instância e estáticos
 * - Índices para performance
 */
```

#### SensorData.js
```javascript
/**
 * Schema do modelo SensorData
 * - Dados dos sensores IoT
 * - Cálculo automático de status
 * - Validações de tipo e valor
 */
```

### Controladores (`backend/src/controllers/`)

#### authController.js
```javascript
/**
 * Controladores de autenticação
 * - register: Cadastro de usuário
 * - login: Autenticação
 * - getProfile: Perfil do usuário
 * - updateProfile: Atualização de perfil
 */
```

#### sensorController.js
```javascript
/**
 * Controladores de sensores
 * - CRUD completo para dados de sensores
 * - Analytics e relatórios
 * - Status em tempo real
 */
```

### Middleware (`backend/src/middleware/`)

#### auth.js
```javascript
/**
 * Middleware de autenticação JWT
 * - Verificação de token
 * - Proteção de rotas
 * - Geração de tokens
 */
```

#### validation.js
```javascript
/**
 * Middleware de validação
 * - express-validator
 * - Validação de entrada
 * - Sanitização de dados
 */
```

## 📝 Padrões de Documentação

### JSDoc para Funções
```javascript
/**
 * Descrição da função
 * 
 * @param {tipo} parametro - Descrição do parâmetro
 * @returns {tipo} Descrição do retorno
 * 
 * @example
 * ```javascript
 * exemploDeUso();
 * ```
 */
```

### TypeScript Interfaces
```typescript
/**
 * Interface que define a estrutura de dados
 */
interface ExemploInterface {
  /** Descrição da propriedade */
  propriedade: string;
}
```

### Componentes React
```typescript
/**
 * Componente que faz algo específico
 * 
 * @param props - Props do componente
 * @returns Elemento JSX
 * 
 * @example
 * ```tsx
 * <Componente prop="valor" />
 * ```
 */
```

## 🔒 Segurança Implementada

### Frontend
- Validação de formulários
- Sanitização de entrada
- Proteção de rotas
- Gerenciamento seguro de tokens

### Backend
- Hash de senhas com bcrypt
- Autenticação JWT
- Validação de entrada
- Rate limiting
- Headers de segurança (Helmet)
- CORS configurado

## 🧪 Testes e Qualidade

### ESLint
- Configuração rigorosa
- Regras TypeScript
- React hooks rules
- Fast refresh compliance

### Estrutura para Testes
```
tests/
├── components/     # Testes de componentes
├── hooks/         # Testes de hooks
├── pages/         # Testes de páginas
└── utils/         # Testes de utilitários
```

## 📊 Performance

### Frontend
- Lazy loading de componentes
- Memoização com React.memo
- Otimização de bundle com Vite
- Tree shaking automático

### Backend
- Índices MongoDB otimizados
- Paginação de resultados
- Cache de consultas frequentes
- Compressão de respostas

## 🔄 Fluxo de Dados

### Autenticação
1. Usuário faz login
2. Backend valida credenciais
3. JWT token é gerado
4. Token é armazenado no localStorage
5. Requests subsequentes incluem token
6. Middleware valida token em cada request

### Dados de Sensores
1. Sensores IoT enviam dados
2. API recebe e valida dados
3. Dados são salvos no MongoDB
4. Frontend consulta dados via API
5. Dashboard exibe dados em tempo real
6. Alertas são gerados automaticamente

## 📱 Responsividade

### Breakpoints TailwindCSS
- `sm`: 640px+
- `md`: 768px+
- `lg`: 1024px+
- `xl`: 1280px+

### Estratégia Mobile-First
- Design base para mobile
- Progressive enhancement para desktop
- Componentes adaptáveis
- Navegação otimizada para touch
