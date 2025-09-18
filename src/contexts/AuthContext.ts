import { createContext } from 'react';
import type { AuthContextType } from '../types';

/**
 * Contexto React para gerenciamento de autenticação
 *
 * Fornece acesso ao estado de autenticação em toda a aplicação,
 * incluindo informações do usuário logado e funções de login/logout.
 *
 * @example
 * ```tsx
 * const { user, login, logout } = useContext(AuthContext);
 * ```
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
