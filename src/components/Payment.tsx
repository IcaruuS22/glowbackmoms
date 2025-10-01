import React, { useState } from 'react';
import { CreditCard, Shield, CheckCircle, Lock, Star, Heart } from 'lucide-react';

interface PaymentProps {
  accountData: any;
  assessmentData: any;
  onComplete: (userData: any) => void;
}

const Payment: React.FC<PaymentProps> = ({ accountData, assessmentData, onComplete }) => {
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    address: '',
    city: '',
    zipCode: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Create complete user data with pet and training plan
      const userData = {
        id: accountData.id,
        name: accountData.name,
        email: accountData.email,
        pets: [
          {
            id: 'pet_' + Date.now(),
            name: assessmentData.petInfo.name,
            type: assessmentData.petInfo.type,
            breed: assessmentData.petInfo.breed,
            age: assessmentData.petInfo.age,
            imageUrl: 'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg?auto=compress&cs=tinysrgb&w=400',
            behaviorProfile: {
              id: 'profile_' + Date.now(),
              petId: 'pet_' + Date.now(),
              assessmentDate: new Date(),
              personality: {
                energy: Math.floor(Math.random() * 5) + 6,
                sociability: Math.floor(Math.random() * 5) + 5,
                trainability: Math.floor(Math.random() * 3) + 7,
                anxiety: Math.floor(Math.random() * 6) + 2,
                aggression: Math.floor(Math.random() * 4) + 1
              },
              challenges: ['Ansiedade de separação', 'Latidos excessivos', 'Puxar na coleira'],
              strengths: ['Alta capacidade de aprendizado', 'Bom com crianças', 'Motivado por comida'],
              recommendations: [
                'Implementar treinamento de reforço positivo',
                'Estabelecer rotina diária consistente',
                'Aumentar gradualmente oportunidades de socialização'
              ]
            },
            trainingPlan: {
              id: 'plan_' + Date.now(),
              petId: 'pet_' + Date.now(),
              duration: 30,
              dailyExercises: generateDailyExercises(),
              milestones: generateMilestones(),
              createdAt: new Date()
            }
          }
        ],
        subscription: {
          id: 'sub_' + Date.now(),
          userId: accountData.id,
          plan: 'monthly' as const,
          status: 'active' as const,
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          priceId: 'price_monthly'
        },
        createdAt: new Date()
      };

      onComplete(userData);
    }, 3000);
  };

  const generateDailyExercises = () => {
    const exercises = [];
    const exerciseTypes = [
      'Comando Básico', 'Reforço Comportamental', 'Socialização', 
      'Controle de Ansiedade', 'Exercício Físico', 'Treinamento Avançado'
    ];
    
    for (let i = 1; i <= 30; i++) {
      const type = exerciseTypes[Math.floor(i / 5) % exerciseTypes.length];
      exercises.push({
        day: i,
        title: `Dia ${i}: ${type}`,
        description: `Sessão de treino focada em ${type.toLowerCase()} com exercícios progressivos`,
        duration: 15 + Math.floor(i / 10) * 5,
        difficulty: i <= 10 ? 'easy' as const : i <= 20 ? 'medium' as const : 'hard' as const,
        completed: false,
        exercises: [
          `Exercício 1: Prática de ${type.toLowerCase()}`,
          `Exercício 2: Reforço positivo`,
          `Exercício 3: Repetição e consolidação`
        ]
      });
    }
    return exercises;
  };

  const generateMilestones = () => {
    return [
      { week: 1, title: 'Comandos Básicos', description: 'Dominar sentar, ficar e vir', achieved: false },
      { week: 2, title: 'Melhora no Foco', description: 'Manter atenção por 10 minutos', achieved: false },
      { week: 3, title: 'Progresso Comportamental', description: 'Reduzir comportamentos problemáticos em 50%', achieved: false },
      { week: 4, title: 'Graduação no Treinamento', description: 'Completar todos os exercícios com consistência', achieved: false }
    ];
  };

  if (processing) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Processando pagamento...</h2>
            <p className="text-gray-600 mb-6">Aguarde enquanto processamos seu pagamento e preparamos o plano personalizado do {assessmentData?.petInfo?.name}.</p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-orange-600 rounded-full animate-pulse"></div>
                <span>Validando informações de pagamento</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <span>Gerando análise comportamental com IA</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                <span>Criando plano de treinamento personalizado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Resumo do Pedido</h2>
              
              <div className="border-b border-gray-200 pb-6 mb-6">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-blue-100 rounded-xl flex items-center justify-center">
                    <Heart className="h-8 w-8 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">Plano Completo AI Pet Coach</h3>
                    <p className="text-gray-600 mt-1">Análise comportamental + Plano de treinamento personalizado</p>
                    <p className="text-sm text-orange-600 mt-2">Para: {assessmentData?.petInfo?.name} ({assessmentData?.petInfo?.breed})</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">$9</div>
                    <div className="text-sm text-gray-500">pagamento único</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <h4 className="font-semibold text-gray-900">O que está incluído:</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Análise comportamental completa com IA</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Plano de treinamento de 30 dias personalizado</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Sistema de cronômetro para treinos</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Acompanhamento de progresso detalhado</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Relatórios de marcos e conquistas</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Garantia de 30 dias ou seu dinheiro de volta</span>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-gray-600 ml-2">Confiado por mais de 10.000 tutores</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="order-1 lg:order-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações de Pagamento</h2>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 mb-1">Conta criada com sucesso!</h4>
                    <p className="text-sm text-blue-800">
                      Olá {accountData?.name}, finalize o pagamento para acessar o plano do {assessmentData?.petInfo?.name}
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Número do Cartão</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all pl-12"
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                    <CreditCard className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Validade</label>
                    <input
                      type="text"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="MM/AA"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Endereço de Cobrança</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all mb-4"
                    placeholder="Rua, número, complemento"
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="Cidade"
                      required
                    />
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="CEP"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Lock className="h-4 w-4" />
                  <span>Suas informações de pagamento são seguras e criptografadas</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:from-orange-700 hover:to-blue-700 transition-all transform hover:scale-105 hover:shadow-lg"
                >
                  Finalizar Pagamento - $9
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;