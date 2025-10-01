import React, { useEffect, useState } from 'react';
import { Zap, Heart, Wind, Clock, CheckCircle } from 'lucide-react';
import { useCompletedTips } from '../../hooks/useCompletedTips';

export const BoostTab: React.FC = () => {
  const [activeBoost, setActiveBoost] = useState<string | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const { completedTips, toggleTipCompletion } = useCompletedTips();

  const quickTips = [
    {
      id: 'water-meals',
      title: '1 glass of water before meals',
      description: 'Helps digestion and contributes to satiety',
      icon: '💧',
      duration: '30s'
    },
    {
      id: 'squats-bathroom',
      title: '10 squats after bathroom break',
      description: 'Activate glutes and strengthen the core',
      icon: '🏋️‍♀️',
      duration: '1 min'
    },
    {
      id: 'half-plate-veggies',
      title: 'Half plate with veggies',
      description: 'Fiber, vitamins, and satiety',
      icon: '🥗',
      duration: 'At meals'
    },
    {
      id: 'protein-meals',
      title: 'Protein in 3 main meals',
      description: 'Maintains lean mass and boosts metabolism',
      icon: '🍳',
      duration: 'Daily'
    },
    {
      id: 'walk-after-breastfeeding',
      title: 'Walk 5 min after breastfeeding',
      description: 'Better digestion and gentle energy',
      icon: '🚶‍♀️',
      duration: '5 min'
    },
    {
      id: 'posture-check',
      title: 'Posture check every hour',
      description: 'Shoulders back, core engaged',
      icon: '🧘‍♀️',
      duration: '10s'
    }
  ];

  const affirmations = [
    "I’m getting stronger and more confident with every choice I make",
    "My body is recovering and transforming in its own time",
    "Every movement, however small, is an investment in my health",
    "I’m a dedicated mom who deserves self-care with love",
    "My energy is increasing each day I practice self-care",
    "I’m building healthy habits that will last forever",
    "My body is wise and is responding positively to care"
  ];

  const todayAffirmation = affirmations[new Date().getDay()];

  const handleTipComplete = async (tipId: string) => {
    try {
      await toggleTipCompletion(tipId);
    } catch (error) {
      console.error('Error toggling tip completion:', error);
    }
  };

  const startQuickBoost = (type: string) => {
    setActiveBoost(type);
    setRemainingSeconds(type === 'breathing' ? 120 : type === 'stretch' ? 180 : 120);
  };

  useEffect(() => {
    if (!activeBoost) return;

    const interval = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setActiveBoost(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeBoost]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (activeBoost) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 text-center max-w-sm w-full">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            {activeBoost === 'breathing' && <Wind className="h-10 w-10 text-blue-600" />}
            {activeBoost === 'stretch' && <Heart className="h-10 w-10 text-rose-600" />}
            {activeBoost === 'reset' && <Zap className="h-10 w-10 text-purple-600" />}
          </div>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {activeBoost === 'breathing' && 'Deep Breathing'}
            {activeBoost === 'stretch' && 'Gentle Stretch'}
            {activeBoost === 'reset' && 'Energy Reset'}
          </h2>
          
          <p className="text-gray-600 mb-6">
            {activeBoost === 'breathing' && 'Inhale through the nose for 4s, hold 4s, exhale through the mouth for 6s'}
            {activeBoost === 'stretch' && 'Gentle movements for neck, shoulders, and spine'}
            {activeBoost === 'reset' && 'A short pause to reconnect with yourself'}
          </p>
          
          <div className="text-3xl font-bold text-gray-900 mb-6">
            {formatTime(remainingSeconds || (activeBoost === 'stretch' ? 180 : 120))}
          </div>
          
          <button
            onClick={() => setActiveBoost(null)}
            className="w-full bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Pause
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Daily Boost ⚡
        </h1>
        <p className="text-gray-600">
          Quick tips and positive energy for your day
        </p>
      </div>

      {/* Daily Affirmation */}
      <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 text-white text-center">
        <Heart className="h-8 w-8 mx-auto mb-4" />
        <h2 className="text-lg font-semibold mb-3">Affirmation of the Day</h2>
        <p className="text-rose-100 leading-relaxed">
          "{todayAffirmation}"
        </p>
      </div>

      {/* Quick Boosts */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Reset</h3>
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={() => startQuickBoost('breathing')}
            className="bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-2xl p-4 text-left transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Wind className="h-6 w-6" />
              <div>
                <p className="font-semibold">Breathing 2 min</p>
                <p className="text-sm text-blue-600">Reduce anxiety and stress</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => startQuickBoost('stretch')}
            className="bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-2xl p-4 text-left transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Heart className="h-6 w-6" />
              <div>
                <p className="font-semibold">Stretch 3 min</p>
                <p className="text-sm text-rose-600">Relieve tension and improve posture</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => startQuickBoost('reset')}
            className="bg-purple-100 hover:bg-purple-200 text-purple-800 rounded-2xl p-4 text-left transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Zap className="h-6 w-6" />
              <div>
                <p className="font-semibold">2-minute reset</p>
                <p className="text-sm text-purple-600">Pause and reconnect</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Quick Win Tips */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Win Tips</h3>
        <div className="space-y-3">
          {quickTips.map((tip) => {
            const isCompleted = completedTips.includes(tip.id);
            
            return (
              <div
                key={tip.id}
                className={`bg-white rounded-2xl p-4 border transition-all ${
                  isCompleted 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">{tip.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className={`font-semibold ${
                          isCompleted ? 'text-green-800' : 'text-gray-900'
                        }`}>
                          {tip.title}
                        </h4>
                        <p className={`text-sm ${
                          isCompleted ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {tip.description}
                        </p>
                        <div className="flex items-center space-x-3 mt-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            isCompleted 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            <Clock className="h-3 w-3 inline mr-1" />
                            {tip.duration}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleTipComplete(tip.id)}
                        className={`p-2 rounded-full transition-colors ${
                          isCompleted
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                        }`}
                      >
                        <CheckCircle className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Summary */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6">
        <h3 className="font-semibold text-purple-900 mb-2">
          Tips Completed Today
        </h3>
        <div className="flex items-center space-x-3">
          <div className="text-2xl font-bold text-purple-900">
            {completedTips.length}/{quickTips.length}
          </div>
          <div className="flex-1 bg-white/50 rounded-full h-3">
            <div 
              className="bg-purple-500 rounded-full h-3 transition-all duration-300"
              style={{ width: `${(completedTips.length / quickTips.length) * 100}%` }}
            />
          </div>
        </div>
        <p className="text-sm text-purple-700 mt-2">
          Great job! Every small action counts. 🎉
        </p>
      </div>
    </div>
  );
};