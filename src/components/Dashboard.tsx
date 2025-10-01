import React, { useState } from 'react';
import { User as UserType, Pet } from '../types';
import { Heart, TrendingUp, Calendar, Download, MessageCircle, Settings, Plus, Target, Award, BarChart3, Play, Clock, CheckCircle2 } from 'lucide-react';

interface DashboardProps {
  user: UserType | null;
  onNavigate: (view: string, data?: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const [selectedPet, setSelectedPet] = useState<Pet | null>(user?.pets?.[0] || null);
  const [activeTab, setActiveTab] = useState<'overview' | 'training' | 'progress' | 'reports'>('overview');

  if (!user || !selectedPet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Bem-vindo ao AI Pet Coach</h2>
          <p className="text-gray-600 mb-6">Vamos começar com sua primeira avaliação</p>
          <button
            onClick={() => onNavigate('assessment')}
            className="bg-gradient-to-r from-orange-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-blue-700 transition-all"
          >
            Iniciar Avaliação
          </button>
        </div>
      </div>
    );
  }

  const completedExercises = selectedPet.trainingPlan?.dailyExercises.filter(ex => ex.completed).length || 0;
  const totalExercises = selectedPet.trainingPlan?.dailyExercises.length || 30;
  const progressPercentage = Math.round((completedExercises / totalExercises) * 100);

  const renderOverview = () => (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Pet Profile Card */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-orange-400 to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Heart className="h-12 w-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedPet.name}</h3>
            <p className="text-gray-600 mb-2">{selectedPet.breed} • {selectedPet.age} anos</p>
            <div className="inline-flex px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium capitalize">
              {selectedPet.type === 'dog' ? 'Cachorro' : selectedPet.type === 'cat' ? 'Gato' : selectedPet.type}
            </div>
          </div>

          {selectedPet.behaviorProfile && (
            <div className="mt-6 space-y-3">
              <h4 className="font-semibold text-gray-900">Perfil de Personalidade</h4>
              {Object.entries(selectedPet.behaviorProfile.personality).map(([trait, score]) => {
                const traitNames: any = {
                  energy: 'Energia',
                  sociability: 'Sociabilidade',
                  trainability: 'Treinabilidade',
                  anxiety: 'Ansiedade',
                  aggression: 'Agressividade'
                };
                return (
                  <div key={trait} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">{traitNames[trait]}</span>
                      <span className="text-gray-900 font-medium">{score}/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${(score / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Stats and Actions */}
      <div className="lg:col-span-2 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Target className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{completedExercises}</p>
                <p className="text-xs text-gray-600">Exercícios</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">12</p>
                <p className="text-xs text-gray-600">Dias Seguidos</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Award className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-xs text-gray-600">Marcos</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{progressPercentage}%</p>
                <p className="text-xs text-gray-600">Progresso</p>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Training */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <Play className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Treino de Hoje</h3>
                <p className="text-sm text-gray-600">Dia {completedExercises + 1} de 30</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('training-session', { pet: selectedPet })}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all flex items-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>Iniciar Treino</span>
            </button>
          </div>
          
          {selectedPet.trainingPlan && (
            <div className="bg-white rounded-xl p-4">
              <h4 className="font-semibold text-gray-900 mb-2">
                {selectedPet.trainingPlan.dailyExercises[completedExercises]?.title || 'Treino Concluído!'}
              </h4>
              <p className="text-gray-600 mb-3">
                {selectedPet.trainingPlan.dailyExercises[completedExercises]?.description || 'Parabéns! Você completou todos os exercícios.'}
              </p>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">
                    <Clock className="h-4 w-4 inline mr-1" />
                    {selectedPet.trainingPlan.dailyExercises[completedExercises]?.duration || 0} min
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    selectedPet.trainingPlan.dailyExercises[completedExercises]?.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    selectedPet.trainingPlan.dailyExercises[completedExercises]?.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedPet.trainingPlan.dailyExercises[completedExercises]?.difficulty === 'easy' ? 'Fácil' :
                     selectedPet.trainingPlan.dailyExercises[completedExercises]?.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Atividades Recentes</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Ótimo progresso no treino de coleira!</p>
                <p className="text-xs text-gray-600">2 horas atrás</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Marco de socialização alcançado</p>
                <p className="text-xs text-gray-600">1 dia atrás</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Novas recomendações de exercícios disponíveis</p>
                <p className="text-xs text-gray-600">3 dias atrás</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTraining = () => (
    <div className="space-y-6">
      {selectedPet.trainingPlan ? (
        <>
          {/* Training Progress */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">Plano de Treinamento de 30 Dias</h3>
              <div className="text-sm text-gray-600">Dia {completedExercises + 1} de 30</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div className="bg-gradient-to-r from-orange-500 to-blue-500 h-3 rounded-full transition-all" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{completedExercises}</div>
                <div className="text-sm text-gray-600">Dias Completados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{totalExercises - completedExercises}</div>
                <div className="text-sm text-gray-600">Dias Restantes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{progressPercentage}%</div>
                <div className="text-sm text-gray-600">Taxa de Sucesso</div>
              </div>
            </div>
          </div>

          {/* Exercise List */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">Lista de Exercícios</h3>
              <button
                onClick={() => onNavigate('training-session', { pet: selectedPet })}
                className="bg-gradient-to-r from-orange-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-orange-700 hover:to-blue-700 transition-all flex items-center space-x-2"
              >
                <Play className="h-4 w-4" />
                <span>Iniciar Próximo Treino</span>
              </button>
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {selectedPet.trainingPlan.dailyExercises.map((exercise, index) => (
                <div key={index} className={`flex items-center space-x-4 p-4 border rounded-lg transition-all ${
                  exercise.completed ? 'bg-green-50 border-green-200' : 
                  index === completedExercises ? 'bg-orange-50 border-orange-200' : 
                  'bg-gray-50 border-gray-200'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    exercise.completed ? 'bg-green-100 text-green-600' : 
                    index === completedExercises ? 'bg-orange-100 text-orange-600' : 
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {exercise.completed ? <CheckCircle2 className="h-4 w-4" /> : exercise.day}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{exercise.title}</h4>
                    <p className="text-sm text-gray-600">{exercise.description}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{exercise.duration} min</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        exercise.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                        exercise.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {exercise.difficulty === 'easy' ? 'Fácil' : exercise.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                      </span>
                    </div>
                  </div>
                  {exercise.completed && (
                    <div className="text-sm text-green-600 font-medium">Concluído!</div>
                  )}
                  {index === completedExercises && !exercise.completed && (
                    <div className="text-sm text-orange-600 font-medium">Próximo</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Marcos Semanais</h3>
            <div className="space-y-4">
              {selectedPet.trainingPlan.milestones.map((milestone, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    milestone.achieved ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {milestone.achieved ? '✓' : milestone.week}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{milestone.title}</h4>
                    <p className="text-sm text-gray-600">{milestone.description}</p>
                  </div>
                  {milestone.achieved && (
                    <div className="text-sm text-green-600 font-medium">Completado!</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhum Plano de Treinamento</h3>
          <p className="text-gray-600 mb-6">Crie um plano de treinamento personalizado para {selectedPet.name}</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Bem-vindo de volta, {user.name}!</h1>
              <p className="text-gray-600 mt-1">Veja como {selectedPet.name} está progredindo</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                <Download className="h-4 w-4" />
                <span>Baixar Relatório</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pet Selector */}
        {user.pets.length > 1 && (
          <div className="mb-6">
            <div className="flex space-x-2">
              {user.pets.map((pet) => (
                <button
                  key={pet.id}
                  onClick={() => setSelectedPet(pet)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedPet?.id === pet.id
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {pet.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', label: 'Visão Geral', icon: Heart },
                { id: 'training', label: 'Treinamento', icon: TrendingUp },
                { id: 'progress', label: 'Progresso', icon: BarChart3 },
                { id: 'reports', label: 'Relatórios', icon: Download }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-all ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'training' && renderTraining()}
        {activeTab === 'progress' && (
          <div className="text-center py-12">
            <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Análise de Progresso</h3>
            <p className="text-gray-600">Acompanhamento detalhado de progresso em breve!</p>
          </div>
        )}
        {activeTab === 'reports' && (
          <div className="text-center py-12">
            <Download className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Relatórios Gerados</h3>
            <p className="text-gray-600">Seus relatórios gerados por IA aparecerão aqui</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;