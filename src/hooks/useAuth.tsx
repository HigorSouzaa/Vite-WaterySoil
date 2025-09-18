import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthContextType } from '../types';
import { AuthContext } from '../contexts/AuthContext';

/**
 * Props do componente AuthProvider
 */
interface AuthProviderProps {
  /** Componentes filhos que terão acesso ao contexto de autenticação */
  children: ReactNode;
}

/**
 * Provider de autenticação que gerencia o estado global de autenticação
 *
 * Fornece funcionalidades de login, registro, logout e persistência de sessão.
 * Deve envolver toda a aplicação para disponibilizar o contexto de autenticação.
 *
 * @param {AuthProviderProps} props - Props do componente
 * @returns {JSX.Element} Provider com contexto de autenticação
 *
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // Estado do usuário logado
  const [user, setUser] = useState<User | null>(null);
  // Estado de carregamento para operações assíncronas
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Effect para verificar se existe uma sessão ativa ao inicializar a aplicação
   * Verifica localStorage por token e dados do usuário salvos
   */
  useEffect(() => {
    // Verifica se o usuário está logado ao iniciar a aplicação
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {
        // Remove dados corrompidos do localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  /**
   * Função para autenticar usuário no sistema
   *
   * @param email - Email do usuário
   * @param password - Senha do usuário
   * @throws {Error} Lança erro se as credenciais forem inválidas
   */
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Salva token e dados do usuário no localStorage
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      setUser(data.data.user);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Função para registrar novo usuário no sistema
   *
   * @param name - Nome completo do usuário
   * @param email - Email do usuário
   * @param password - Senha do usuário
   * @throws {Error} Lança erro se o registro falhar
   */
  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Salva token e dados do usuário no localStorage
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      setUser(data.data.user);
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Função para fazer logout do usuário
   * Remove token e dados do localStorage e limpa o estado
   */
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


