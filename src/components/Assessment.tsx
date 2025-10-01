import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, CheckCircle } from 'lucide-react';
import { AssessmentResponse } from '../types';

interface AssessmentProps {
  onComplete: (data: { responses: AssessmentResponse[], petInfo: any }) => void;
}

const questions = [
  // Behavior Questions (1-10)
  { id: '1', category: 'behavior', question: 'How would you rate your pet\'s energy level?', type: 'scale', min: 1, max: 10 },
  { id: '2', category: 'behavior', question: 'Does your pet display aggressive behavior?', type: 'multiple', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
  { id: '3', category: 'behavior', question: 'How does your pet react to strangers?', type: 'multiple', options: ['Very friendly', 'Friendly', 'Neutral', 'Cautious', 'Fearful/Aggressive'] },
  { id: '4', category: 'behavior', question: 'Rate your pet\'s anxiety level', type: 'scale', min: 1, max: 10 },
  { id: '5', category: 'behavior', question: 'How well does your pet respond to commands?', type: 'multiple', options: ['Excellent', 'Good', 'Average', 'Poor', 'Very poor'] },
  { id: '6', category: 'behavior', question: 'Does your pet have destructive behaviors?', type: 'multiple', options: ['Never', 'Rarely', 'Monthly', 'Weekly', 'Daily'] },
  { id: '7', category: 'behavior', question: 'How social is your pet with other animals?', type: 'scale', min: 1, max: 10 },
  { id: '8', category: 'behavior', question: 'Rate your pet\'s attention span during training', type: 'scale', min: 1, max: 10 },
  { id: '9', category: 'behavior', question: 'What triggers your pet\'s problematic behavior most?', type: 'multiple', options: ['Loud noises', 'New people', 'Other animals', 'Being alone', 'Changes in routine'] },
  { id: '10', category: 'behavior', question: 'How often does your pet exhibit excessive barking/meowing?', type: 'multiple', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Constantly'] },

  // Health Questions (11-15)
  { id: '11', category: 'health', question: 'What is your pet\'s age?', type: 'number', min: 0, max: 25 },
  { id: '12', category: 'health', question: 'How would you rate your pet\'s overall health?', type: 'scale', min: 1, max: 10 },
  { id: '13', category: 'health', question: 'Does your pet have any chronic health conditions?', type: 'text' },
  { id: '14', category: 'health', question: 'How active is your pet daily?', type: 'multiple', options: ['Very active (2+ hours)', 'Active (1-2 hours)', 'Moderate (30-60 min)', 'Low (15-30 min)', 'Sedentary (<15 min)'] },
  { id: '15', category: 'health', question: 'Any mobility issues or physical limitations?', type: 'text' },

  // Environment Questions (16-20)
  { id: '16', category: 'environment', question: 'What type of home environment does your pet live in?', type: 'multiple', options: ['House with yard', 'House without yard', 'Apartment', 'Condo', 'Other'] },
  { id: '17', category: 'environment', question: 'How many hours per day is your pet alone?', type: 'multiple', options: ['0-2 hours', '2-4 hours', '4-6 hours', '6-8 hours', '8+ hours'] },
  { id: '18', category: 'environment', question: 'Are there other pets in the household?', type: 'multiple', options: ['No other pets', '1 other pet', '2-3 other pets', '4+ other pets'] },
  { id: '19', category: 'environment', question: 'How many people live in your household?', type: 'number', min: 1, max: 10 },
  { id: '20', category: 'environment', question: 'Rate the noise level in your home environment', type: 'scale', min: 1, max: 10 },

  // Training Questions (21-25)
  { id: '21', category: 'training', question: 'What is your primary training goal?', type: 'multiple', options: ['Basic obedience', 'Reduce aggression', 'Anxiety management', 'Social skills', 'Stop destructive behavior'] },
  { id: '22', category: 'training', question: 'How experienced are you with pet training?', type: 'multiple', options: ['Complete beginner', 'Some experience', 'Moderate experience', 'Very experienced', 'Professional level'] },
  { id: '23', category: 'training', question: 'How much time can you dedicate to training daily?', type: 'multiple', options: ['10-15 minutes', '15-30 minutes', '30-45 minutes', '45-60 minutes', '60+ minutes'] },
  { id: '24', category: 'training', question: 'What training methods have you tried before?', type: 'text' },
  { id: '25', category: 'training', question: 'Rate your pet\'s motivation level with treats/rewards', type: 'scale', min: 1, max: 10 }
];

const Assessment: React.FC<AssessmentProps> = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<AssessmentResponse[]>([]);
  const [petInfo, setPetInfo] = useState({
    name: '',
    type: 'dog' as 'dog' | 'cat' | 'other',
    breed: '',
    age: 0
  });
  const [showPetInfo, setShowPetInfo] = useState(true);

  const handlePetInfoSubmit = () => {
    if (petInfo.name && petInfo.breed && petInfo.age > 0) {
      setShowPetInfo(false);
    }
  };

  const handleResponse = (answer: string | number) => {
    const newResponse: AssessmentResponse = {
      questionId: questions[currentQuestion].id,
      question: questions[currentQuestion].question,
      answer,
      category: questions[currentQuestion].category as any
    };

    const updatedResponses = responses.filter(r => r.questionId !== questions[currentQuestion].id);
    updatedResponses.push(newResponse);
    setResponses(updatedResponses);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete({ responses, petInfo });
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const getCurrentResponse = () => {
    return responses.find(r => r.questionId === questions[currentQuestion].id)?.answer;
  };

  const isCurrentQuestionAnswered = () => {
    return getCurrentResponse() !== undefined;
  };

  const progress = showPetInfo ? 0 : ((currentQuestion + 1) / questions.length) * 100;

  if (showPetInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tell Us About Your Pet</h2>
              <p className="text-gray-600">Let's start with some basic information</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pet's Name</label>
                <input
                  type="text"
                  value={petInfo.name}
                  onChange={(e) => setPetInfo({ ...petInfo, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Enter your pet's name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pet Type</label>
                <select
                  value={petInfo.type}
                  onChange={(e) => setPetInfo({ ...petInfo, type: e.target.value as any })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Breed</label>
                <input
                  type="text"
                  value={petInfo.breed}
                  onChange={(e) => setPetInfo({ ...petInfo, breed: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Enter breed (e.g., Golden Retriever, Maine Coon)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age (years)</label>
                <input
                  type="number"
                  value={petInfo.age || ''}
                  onChange={(e) => setPetInfo({ ...petInfo, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Enter age in years"
                  min="0"
                  max="25"
                />
              </div>

              <button
                onClick={handlePetInfoSubmit}
                disabled={!petInfo.name || !petInfo.breed || petInfo.age <= 0}
                className="w-full bg-gradient-to-r from-orange-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-orange-600 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <div className="inline-flex px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-4 capitalize">
              {question.category}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">
              {question.question}
            </h2>
          </div>

          {/* Answer Options */}
          <div className="space-y-4 mb-8">
            {question.type === 'multiple' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleResponse(option)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      getCurrentResponse() === option
                        ? 'border-orange-500 bg-orange-50 text-orange-900'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {getCurrentResponse() === option && (
                        <CheckCircle className="h-5 w-5 text-orange-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {question.type === 'scale' && (
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Low ({question.min})</span>
                  <span>High ({question.max})</span>
                </div>
                <div className="flex space-x-2">
                  {Array.from({ length: question.max! - question.min! + 1 }, (_, i) => {
                    const value = question.min! + i;
                    return (
                      <button
                        key={value}
                        onClick={() => handleResponse(value)}
                        className={`flex-1 py-3 rounded-lg border-2 transition-all ${
                          getCurrentResponse() === value
                            ? 'border-orange-500 bg-orange-500 text-white'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {question.type === 'number' && (
              <input
                type="number"
                value={getCurrentResponse() || ''}
                onChange={(e) => handleResponse(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                min={question.min}
                max={question.max}
                placeholder="Enter a number"
              />
            )}

            {question.type === 'text' && (
              <textarea
                value={getCurrentResponse() || ''}
                onChange={(e) => handleResponse(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                rows={4}
                placeholder="Enter your answer"
              />
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Previous</span>
            </button>

            <button
              onClick={nextQuestion}
              disabled={!isCurrentQuestionAnswered()}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-blue-600 text-white rounded-lg hover:from-orange-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
            >
              <span>{currentQuestion === questions.length - 1 ? 'Complete Assessment' : 'Next'}</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessment;