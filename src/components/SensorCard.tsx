import React from 'react';
import Card from './Card';
import type { SensorData } from '../types';

interface SensorCardProps {
  sensor: SensorData;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
}

const SensorCard: React.FC<SensorCardProps> = ({ sensor, icon, bgColor, iconColor }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'critical':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'normal':
        return 'Ideal';
      case 'warning':
        return 'Atenção';
      case 'critical':
        return 'Crítico';
      default:
        return 'Desconhecido';
    }
  };

  return (
    <Card className={`${bgColor} border-opacity-50`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-10 h-10 ${iconColor} rounded-lg flex items-center justify-center`}>
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{sensor.type === 'humidity' ? 'Umidade do Solo' : 
                sensor.type === 'ph' ? 'pH do Solo' : 
                sensor.type === 'temperature' ? 'Temperatura' : 
                'Nutrientes NPK'}</h3>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-gray-900">
                {sensor.value}
              </span>
              <span className="text-lg text-gray-600">{sensor.unit}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(sensor.status)}`}>
              {getStatusText(sensor.status)}
            </span>
            <span className="text-xs text-gray-500">
              Atualizado agora
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SensorCard;
