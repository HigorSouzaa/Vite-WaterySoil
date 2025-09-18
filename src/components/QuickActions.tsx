import React from 'react';
import { Card, Button } from './';
import { IrrigationIcon, ChartIcon, SettingsIcon } from './Icons';

const QuickActions: React.FC = () => {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Ações Rápidas</h3>
      
      <div className="space-y-3">
        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => console.log('Ativar irrigação')}
        >
          <IrrigationIcon className="w-5 h-5 mr-3 text-blue-600" />
          Ativar Irrigação
        </Button>

        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => console.log('Ver relatório')}
        >
          <ChartIcon className="w-5 h-5 mr-3 text-green-600" />
          Ver Relatório
        </Button>

        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => console.log('Configurar alertas')}
        >
          <SettingsIcon className="w-5 h-5 mr-3 text-yellow-600" />
          Configurar Alertas
        </Button>
      </div>
    </Card>
  );
};

export default QuickActions;
