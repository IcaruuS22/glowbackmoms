import React from 'react';
import { Star, Clock, Target, Calendar } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import ProductCarousel, { Product } from '../ProductCarousel';

// ==========================================
// CONFIGURAÇÃO DOS PRODUTOS
// ==========================================
// Para modificar os produtos do carrossel, edite o array abaixo:
// - id: identificador único do produto
// - title: nome do produto
// - price: preço formatado (ex: R$ 29,90)
// - description: descrição detalhada do produto
// - imageUrl: URL da imagem do produto (use imagens do Pexels ou outras fontes)
// - purchaseUrl: URL fictícia ou real para onde o usuário será direcionado ao clicar em "Comprar"
const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Ebook: 50 Receitas Saudáveis',
    price: 'R$ 29,90',
    description: 'Receitas deliciosas e nutritivas perfeitas para o pós-parto. Inclui opções para lactantes e orientações nutricionais completas.',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    purchaseUrl: 'https://exemplo.com/produto/ebook-receitas' // MODIFICAR: URL do produto
  },
  {
    id: '2',
    title: 'Guia de Exercícios Pós-Parto',
    price: 'R$ 39,90',
    description: 'Programa completo de recuperação física pós-parto com foco em diástase e assoalho pélvico. Mais de 100 exercícios ilustrados.',
    imageUrl: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400',
    purchaseUrl: 'https://exemplo.com/produto/guia-exercicios' // MODIFICAR: URL do produto
  },
  {
    id: '3',
    title: 'Plano Alimentar Personalizado',
    price: 'R$ 49,90',
    description: 'Plano de refeições de 30 dias adaptado às suas necessidades. Inclui lista de compras e receitas detalhadas.',
    imageUrl: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=400',
    purchaseUrl: 'https://exemplo.com/produto/plano-alimentar' // MODIFICAR: URL do produto
  },
  {
    id: '4',
    title: 'Kit Bem-Estar Completo',
    price: 'R$ 99,90',
    description: 'Pacote com todos os produtos digitais: ebook de receitas, guia de exercícios, plano alimentar e bônus exclusivos.',
    imageUrl: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
    purchaseUrl: 'https://exemplo.com/produto/kit-completo' // MODIFICAR: URL do produto
  }
];
// ==========================================

export const HomeTab: React.FC = () => {
  const { profile, currentDay, dailyProgress } = useUser();
  
  const completedDays = Object.keys(dailyProgress).filter(day => {
    const progress = dailyProgress[parseInt(day)];
    return progress.mindset_completed && progress.workout_completed;
  }).length;

  const progressPercentage = (completedDays / 21) * 100;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Hello, {profile?.name || 'Mama'}! 👋
        </h1>
        <p className="text-gray-600">
          How are you feeling today?
        </p>
      </div>

      {/* Progress Summary */}
      <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Your Progress</h2>
            <p className="text-rose-100">21-day challenge</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{completedDays}/21</div>
            <div className="text-sm text-rose-100">days completed</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="bg-white/20 rounded-full h-3 mb-4">
          <div 
            className="bg-white rounded-full h-3 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-rose-100">Current day: {currentDay}</span>
          <span className="font-semibold">{Math.round(progressPercentage)}% complete</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Time/day</p>
              <p className="font-semibold text-gray-900">{profile?.time_per_day_min || 10} min</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Goal</p>
              <p className="font-semibold text-gray-900">-{profile?.goal_loss_kg || 0}kg</p>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Highlight */}
      {currentDay <= 21 && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full flex items-center justify-center">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Today - Day {currentDay}</h3>
              <p className="text-sm text-gray-600">Your tasks for today</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="text-sm font-medium text-gray-700">Mindset of the day</span>
              <div className={`w-4 h-4 rounded-full ${dailyProgress[currentDay]?.mindset_completed ? 'bg-green-500' : 'bg-gray-300'}`} />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="text-sm font-medium text-gray-700">Workout of the day</span>
              <div className={`w-4 h-4 rounded-full ${dailyProgress[currentDay]?.workout_completed ? 'bg-green-500' : 'bg-gray-300'}`} />
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <Star className="h-8 w-8 text-yellow-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Quick Workouts</h3>
          <p className="text-xs text-gray-600">Exercise library</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center mb-3">
            <span className="text-white font-bold text-sm">H₂O</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Water Goal</h3>
          <p className="text-xs text-gray-600">Daily hydration</p>
        </div>
      </div>

      {/* Product Carousel - Substitui a seção Special Offer */}
      <ProductCarousel products={FEATURED_PRODUCTS} />

      {/* Motivational Message */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          You're doing great! 🌟
        </h3>
        <p className="text-sm text-gray-700">
          Every small step counts. Keep taking care of yourself with love.
        </p>
      </div>
    </div>
  );
};