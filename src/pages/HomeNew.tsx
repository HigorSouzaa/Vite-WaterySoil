import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Leaf, BarChart3, Users, ArrowRight, CheckCircle, Thermometer } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed w-full z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Droplets className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                WaterySoil
              </span>
            </div>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Entrar
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center pt-16 pb-12">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Agricultura{' '}
              <span className="bg-gradient-to-r from-blue-600 via-green-500 to-amber-500 bg-clip-text text-transparent">
                Inteligente
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Monitore suas plantações em tempo real com sensores IoT avançados. 
              Otimize recursos hídricos e maximize sua produtividade de forma sustentável.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
              >
                Começar Agora
                <ArrowRight className="h-5 w-5" />
              </Link>
              <button className="text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/50 transition-all duration-300 flex items-center gap-2">
                Ver Demonstração
                <BarChart3 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                  <Droplets className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Umidade do Solo</h3>
                  <div className="text-3xl font-bold text-blue-600">68%</div>
                  <div className="text-sm text-gray-600">Ideal</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                  <Leaf className="h-10 w-10 text-green-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">pH do Solo</h3>
                  <div className="text-3xl font-bold text-green-600">6.8</div>
                  <div className="text-sm text-gray-600">Ótimo</div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-2xl">
                  <BarChart3 className="h-10 w-10 text-amber-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Temperatura</h3>
                  <div className="text-3xl font-bold text-amber-600">24°C</div>
                  <div className="text-sm text-gray-600">Perfeita</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Tecnologia que{' '}
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Transforma
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa plataforma utiliza sensores IoT de última geração para fornecer 
              insights precisos sobre suas culturas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Droplets className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Monitoramento em Tempo Real</h3>
              <p className="text-gray-600 leading-relaxed">
                Acompanhe a umidade, pH e temperatura do solo 24/7 com 
                alertas instantâneos para otimização contínua.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sustentabilidade Inteligente</h3>
              <p className="text-gray-600 leading-relaxed">
                Reduza o desperdício de água em até 40% com irrigação 
                automatizada baseada em dados precisos do solo.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-8 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Analytics Avançados</h3>
              <p className="text-gray-600 leading-relaxed">
                Dashboards intuitivos com predições de crescimento e 
                recomendações personalizadas para cada cultura.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
