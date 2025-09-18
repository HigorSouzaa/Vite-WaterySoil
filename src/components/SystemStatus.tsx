import React from 'react';
import Card from './Card';

const SystemStatus: React.FC = () => {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Status do Sistema</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span className="text-gray-700">Sensores Online</span>
          </div>
          <span className="font-semibold text-gray-900">12/12</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span className="text-gray-700">Sistema de Irrigação</span>
          </div>
          <span className="font-semibold text-blue-600">Ativo</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <span className="text-gray-700">Próxima Manutenção</span>
          </div>
          <span className="font-semibold text-gray-900">5 dias</span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Eficiência Geral</span>
          <span className="text-sm font-medium text-gray-900">92%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
        </div>
      </div>
    </Card>
  );
};

export default SystemStatus;
