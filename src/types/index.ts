/**
 * Interface que define a estrutura de um usuário no sistema
 */
export interface User {
  /** Identificador único do usuário */
  id: string;
  /** Nome completo do usuário */
  name: string;
  /** Email do usuário (usado para login) */
  email: string;
  /** Data de criação da conta */
  createdAt: string;
}

/**
 * Interface que define a estrutura dos dados de um sensor IoT
 */
export interface SensorData {
  /** Identificador único do sensor */
  id: string;
  /** Tipo do sensor (umidade, pH, temperatura ou nutrientes) */
  type: 'humidity' | 'ph' | 'temperature' | 'nutrients';
  /** Valor medido pelo sensor */
  value: number;
  /** Unidade de medida (%, °C, etc.) */
  unit: string;
  /** Timestamp da leitura */
  timestamp: string;
  /** Status da leitura baseado nos valores ideais */
  status: 'normal' | 'warning' | 'critical';
}

/**
 * Interface que define a estrutura de um alerta do sistema
 */
export interface Alert {
  /** Identificador único do alerta */
  id: string;
  /** Tipo do alerta (warning, critical ou info) */
  type: 'warning' | 'critical' | 'info';
  /** Mensagem descritiva do alerta */
  message: string;
  /** Timestamp de quando o alerta foi gerado */
  timestamp: string;
  /** Indica se o alerta foi lido pelo usuário */
  isRead: boolean;
}

/**
 * Interface que define o status geral do sistema IoT
 */
export interface SystemStatus {
  /** Número de sensores online */
  sensorsOnline: number;
  /** Número total de sensores cadastrados */
  totalSensors: number;
  /** Status do sistema de irrigação */
  irrigationStatus: 'active' | 'inactive';
  /** Data da próxima manutenção programada */
  nextMaintenance: string;
}

/**
 * Interface que define o contexto de autenticação da aplicação
 */
export interface AuthContextType {
  /** Usuário logado (null se não estiver logado) */
  user: User | null;
  /** Função para fazer login */
  login: (email: string, password: string) => Promise<void>;
  /** Função para registrar novo usuário */
  register: (name: string, email: string, password: string) => Promise<void>;
  /** Função para fazer logout */
  logout: () => void;
  /** Indica se uma operação de autenticação está em andamento */
  isLoading: boolean;
}

/**
 * Interface que define as métricas do dashboard
 */
export interface DashboardMetrics {
  /** Dados do sensor de umidade */
  humidity: SensorData;
  /** Dados do sensor de pH */
  ph: SensorData;
  /** Dados do sensor de temperatura */
  temperature: SensorData;
  /** Dados do sensor de nutrientes */
  nutrients: SensorData;
}
