import React from 'react';
import Card from './Card';
import { ChartIcon } from './Icons';

const SensorChart: React.FC = () => {
  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Histórico de Sensores</h3>
        <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option>Últimas 24h</option>
          <option>Última semana</option>
          <option>Último mês</option>
        </select>
      </div>

      <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <ChartIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">Gráfico de Tendências</h4>
          <p className="text-gray-600 text-sm">
            Dados em tempo real dos sensores IoT
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <div className="text-sm text-gray-600">Umidade Média</div>
          <div className="text-lg font-semibold text-blue-600">67.3%</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">pH Médio</div>
          <div className="text-lg font-semibold text-green-600">6.8</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Temp. Média</div>
          <div className="text-lg font-semibold text-yellow-600">24°C</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">NPK Médio</div>
          <div className="text-lg font-semibold text-purple-600">84.3%</div>
        </div>
      </div>
    </Card>
  );
};

export default SensorChart;
