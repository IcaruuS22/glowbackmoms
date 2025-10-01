import React, { useState } from 'react';
import { Pet } from '../types';
import { Target, Clock, TrendingUp, CheckCircle, Star, ArrowRight } from 'lucide-react';

interface TrainingPlanProps {
  pet: Pet | null;
  onComplete: (data: any) => void;
}

const TrainingPlan: React.FC<TrainingPlanProps> = ({ pet, onComplete }) => {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [intensity, setIntensity] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [timeCommitment, setTimeCommitment] = useState<number>(15);

  const trainingGoals = [
    { id: 'obedience', title: 'Basic Obedience', description: 'Sit, stay, come, down commands' },
    { id: 'leash', title: 'Leash Training', description: 'Walk calmly without pulling' },
    { id: 'socialization', title: 'Socialization', description: 'Interact well with people and pets' },
    { id: 'anxiety', title: 'Anxiety Reduction', description: 'Manage stress and fearful behaviors' },
    { id: 'aggression', title: 'Aggression Control', description: 'Reduce aggressive responses' },
    { id: 'destructive', title: 'Stop Destructive Behavior', description: 'Prevent chewing, scratching, digging' },
    { id: 'house', title: 'House Training', description: 'Proper bathroom habits' },
    { id: 'tricks', title: 'Fun Tricks', description: 'Learn entertaining commands and tricks' }
  ];

  const handleGoalToggle = (goalId: string) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleCreatePlan = () => {
    const planData = {
      pet,
      goals: selectedGoals,
      intensity,
      timeCommitment,
      duration: 30
    };
    onComplete(planData);
  };

  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Pet Selected</h2>
          <p className="text-gray-600">Please select a pet to create a training plan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-orange-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Training Plan for {pet.name}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Let's design a personalized 30-day training program that addresses {pet.name}'s specific needs and your goals.
          </p>
        </div>

        <div className="space-y-8">
          {/* Training Goals Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What are your training goals?</h2>
            <p className="text-gray-600 mb-6">Select all areas you'd like to focus on (recommended: 2-4 goals for best results)</p>
            
            <div className="grid md:grid-cols-2 gap-4">
              {trainingGoals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => handleGoalToggle(goal.id)}
                  className={`text-left p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                    selectedGoals.includes(goal.id)
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{goal.title}</h3>
                      <p className="text-sm text-gray-600">{goal.description}</p>
                    </div>
                    {selectedGoals.includes(goal.id) && (
                      <CheckCircle className="h-5 w-5 text-orange-600 mt-1" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Training Intensity */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Training Intensity Level</h2>
            <p className="text-gray-600 mb-6">Choose the intensity level that matches your experience and {pet.name}'s needs</p>
            
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { 
                  id: 'beginner', 
                  title: 'Beginner', 
                  description: 'New to training, gentle approach',
                  duration: '10-15 min sessions',
                  color: 'green'
                },
                { 
                  id: 'intermediate', 
                  title: 'Intermediate', 
                  description: 'Some experience, balanced approach',
                  duration: '15-25 min sessions',
                  color: 'blue'
                },
                { 
                  id: 'advanced', 
                  title: 'Advanced', 
                  description: 'Experienced, intensive training',
                  duration: '25-40 min sessions',
                  color: 'orange'
                }
              ].map((level) => (
                <button
                  key={level.id}
                  onClick={() => setIntensity(level.id as any)}
                  className={`text-left p-6 rounded-lg border-2 transition-all hover:shadow-md ${
                    intensity === level.id
                      ? `border-${level.color}-500 bg-${level.color}-50`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{level.title}</h3>
                    {intensity === level.id && (
                      <Star className={`h-5 w-5 text-${level.color}-600`} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{level.description}</p>
                  <p className="text-xs text-gray-500">{level.duration}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Time Commitment */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Time Commitment</h2>
            <p className="text-gray-600 mb-6">How much time can you dedicate to training each day?</p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">Daily training time:</span>
                </div>
                <span className="text-xl font-bold text-orange-600">{timeCommitment} minutes</span>
              </div>
              
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={timeCommitment}
                onChange={(e) => setTimeCommitment(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              
              <div className="flex justify-between text-sm text-gray-500">
                <span>10 min</span>
                <span>30 min</span>
                <span>60 min</span>
              </div>
            </div>
          </div>

          {/* Plan Preview */}
          {selectedGoals.length > 0 && (
            <div className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-2xl shadow-lg p-8 border border-orange-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Training Plan Preview</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-orange-600" />
                    <span className="font-medium text-gray-900">Training Goals ({selectedGoals.length})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Intensity: {intensity}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-gray-900">{timeCommitment} min/day</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">What you'll get:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 30 days of structured exercises</li>
                    <li>• Progress tracking & milestones</li>
                    <li>• Video demonstrations</li>
                    <li>• Weekly progress reports</li>
                    <li>• Adjustment recommendations</li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">$39</div>
                <p className="text-gray-600 mb-6">One-time payment for complete 30-day program</p>
                
                <button
                  onClick={handleCreatePlan}
                  disabled={selectedGoals.length === 0}
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-600 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 hover:shadow-lg"
                >
                  <span>Create Training Plan</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {selectedGoals.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">Select at least one training goal to see your plan preview</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrainingPlan;