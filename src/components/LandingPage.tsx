import React from 'react';
import { Heart, Brain, TrendingUp, Shield, Star, CheckCircle, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <nav className="absolute top-0 w-full z-10 bg-white/90 backdrop-blur-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2 text-orange-600">
                <Heart className="h-8 w-8 fill-current" />
                <span className="text-xl font-bold">AI Pet Coach</span>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-gray-700 hover:text-orange-600 transition-colors">Entrar</button>
                <button 
                  onClick={() => onNavigate('assessment')}
                  className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-all transform hover:scale-105"
                >
                  Começar Avaliação Gratuita
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div className="pt-24 pb-16 sm:pt-32 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Transforme o
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600"> Comportamento </span>
                  do seu Pet com IA
                </h1>
                <p className="mt-6 text-xl text-gray-600 leading-relaxed">
                  Obtenha planos de treinamento personalizados, análise comportamental e orientação especializada 
                  com inteligência artificial avançada. Transforme desafios comportamentais em histórias de sucesso.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => onNavigate('assessment')}
                    className="bg-gradient-to-r from-orange-600 to-orange-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-700 hover:to-orange-800 transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2"
                  >
                    <span>Começar Avaliação Gratuita</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all">
                    Ver Demonstração
                  </button>
                </div>
                <div className="mt-8 flex items-center space-x-8">
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-full border-2 border-white"></div>
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-green-400 rounded-full border-2 border-white"></div>
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-2 border-white"></div>
                    </div>
                    <span className="text-sm text-gray-600">10.000+ pets felizes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">4.9/5 avaliação</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Cachorro feliz com dono" 
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Comportamento Melhorado</p>
                      <p className="text-sm text-gray-600">Ansiedade do Max reduziu 78%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Tudo que seu Pet Precisa para Prosperar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa plataforma com IA combina ciência comportamental com coaching personalizado para criar 
              a experiência de treinamento perfeita para cada pet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 h-full hover:shadow-lg transition-all transform group-hover:scale-105">
                <div className="w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-700 transition-colors">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Análise Comportamental com IA</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Avaliação abrangente de 25 perguntas analisada por IA avançada para entender a personalidade única e desafios do seu pet.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Relatório personalizado de 15-20 páginas</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Identificação de padrões comportamentais</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 h-full hover:shadow-lg transition-all transform group-hover:scale-105">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-700 transition-colors">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Planos de Treinamento Personalizados</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Programas de treinamento de 30 dias com exercícios diários, acompanhamento de progresso e cronômetro integrado.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Exercícios diários com cronômetro</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Acompanhamento interativo de progresso</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 h-full hover:shadow-lg transition-all transform group-hover:scale-105">
                <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-700 transition-colors">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Plano Completo</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Análise comportamental completa + plano de treinamento personalizado de 30 dias com sistema de cronômetro.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Análise comportamental com IA</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Plano de 30 dias personalizado</span>
                  </div>
                </div>
                <div className="mt-6 text-right">
                  <span className="text-3xl font-bold text-green-600">$9</span>
                  <span className="text-sm text-gray-500 block">pagamento único</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-orange-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Pronto para Transformar a Vida do seu Pet?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Junte-se a milhares de tutores que já viram resultados incríveis com nosso sistema de coaching com IA.
          </p>
          <button 
            onClick={() => onNavigate('assessment')}
            className="bg-white text-orange-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all transform hover:scale-105 hover:shadow-lg"
          >
            Comece a Jornada do seu Pet Hoje
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;