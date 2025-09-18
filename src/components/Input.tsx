import React from 'react';

/**
 * Props do componente Input que estende as propriedades nativas do elemento input
 */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label opcional para o input */
  label?: string;
  /** Mensagem de erro para exibir abaixo do input */
  error?: string;
  /** Ícone opcional para exibir dentro do input */
  icon?: React.ReactNode;
}

/**
 * Componente de input reutilizável com label, ícone e validação de erro
 *
 * Suporta todas as propriedades nativas do elemento HTML input.
 * Inclui estados visuais para erro e suporte a ícones.
 *
 * @param props - Props do componente incluindo propriedades nativas do input
 * @returns Elemento input estilizado com label e tratamento de erro
 *
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="Digite seu email"
 *   error={errors.email}
 *   icon={<EmailIcon />}
 * />
 * ```
 */
const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {icon}
            </div>
          </div>
        )}
        <input
          id={inputId}
          className={`
            w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;
