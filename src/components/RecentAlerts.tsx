import React from 'react';
import Card from './Card';
import { AlertIcon } from './Icons';

const RecentAlerts: React.FC = () => {
  const alerts = [
    {
      id: '1',
      type: 'warning' as const,
      message: 'Sensor 5 precisa de calibração',
      time: '2h atrás',
    },
    {
      id: '2',
      type: 'info' as const,
      message: 'Irrigação programada para 14:00',
      time: '4h atrás',
    },
    {
      id: '3',
      type: 'critical' as const,
      message: 'pH otimizado com sucesso',
      time: '1 dia atrás',
    },
  ];

  const getAlertIcon = (type: string) => {
    const iconClass = type === 'warning' ? 'text-yellow-600' : 
                     type === 'critical' ? 'text-red-600' : 
                     'text-blue-600';
    return <AlertIcon className={`w-5 h-5 ${iconClass}`} />;
  };

  const getAlertBg = (type: string) => {
    return type === 'warning' ? 'bg-yellow-50' : 
           type === 'critical' ? 'bg-red-50' : 
           'bg-blue-50';
  };

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Alertas Recentes</h3>
      
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`p-3 rounded-lg ${getAlertBg(alert.type)}`}>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  {alert.message}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {alert.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium">
          Ver todos os alertas
        </button>
      </div>
    </Card>
  );
};

export default RecentAlerts;
