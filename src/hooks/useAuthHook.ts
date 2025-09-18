import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

/**
 * Hook customizado para acessar o contexto de autenticação
 *
 * Fornece acesso às funções e estado de autenticação da aplicação.
 * Deve ser usado dentro de um AuthProvider.
 *
 * @returns {AuthContextType} Objeto contendo user, login, register, logout e isLoading
 *
 * @throws {Error} Lança erro se usado fora do AuthProvider
 *
 * @example
 * ```tsx
 * const { user, login, logout, isLoading } = useAuth();
 *
 * // Verificar se usuário está logado
 * if (user) {
 *   console.log('Usuário logado:', user.name);
 * }
 *
 * // Fazer login
 * await login('email@example.com', 'password');
 * ```
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
