import React, { useState, useEffect } from 'react';
import { Pet } from '../types';
import { Play, Pause, Square, Clock, CheckCircle, ArrowLeft, ArrowRight, Target } from 'lucide-react';

interface TrainingSessionProps {
  pet: Pet | null;
  onComplete: () => void;
}

const TrainingSession: React.FC<TrainingSessionProps> = ({ pet, onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<boolean[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);

  const currentExercise = pet?.trainingPlan?.dailyExercises.find(ex => !ex.completed);
  const exerciseList = currentExercise?.exercises || [
    'Exercício de aquecimento e preparação',
    'Prática do comando principal',
    'Reforço positivo e repetição',
    'Consolidação e relaxamento'
  ];

  useEffect(() => {
    setCompletedExercises(new Array(exerciseList.length).fill(false));
  }, [exerciseList.length]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsRunning(true);
    setSessionStarted(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
    setSessionStarted(false);
    setCurrentExerciseIndex(0);
    setCompletedExercises(new Array(exerciseList.length).fill(false));
  };

  const handleExerciseComplete = (index: number) => {
    const newCompleted = [...completedExercises];
    newCompleted[index] = !newCompleted[index];
    setCompletedExercises(newCompleted);
  };

  const handleFinishSession = () => {
    // Mark the current day's exercise as completed
    if (pet?.trainingPlan) {
      const exerciseIndex = pet.trainingPlan.dailyExercises.findIndex(ex => !ex.completed);
      if (exerciseIndex !== -1) {
        pet.trainingPlan.dailyExercises[exerciseIndex].completed = true;
        pet.trainingPlan.dailyExercises[exerciseIndex].completedAt = new Date();
      }
    }
    onComplete();
  };

  const allExercisesCompleted = completedExercises.every(completed => completed);
  const completedCount = completedExercises.filter(completed => completed).length;

  if (!pet || !currentExercise) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Nenhum Treino Disponível</h2>
          <p className="text-gray-600 mb-6">Todos os exercícios foram concluídos ou não há plano de treinamento</p>
          <button
            onClick={onComplete}
            className="bg-gradient-to-r from-orange-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-blue-700 transition-all"
          >
            Voltar ao Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onComplete}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Voltar</span>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sessão de Treino - {pet.name}</h1>
                <p className="text-sm text-gray-600">{currentExercise.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{formatTime(time)}</div>
                <div className="text-sm text-gray-600">Tempo de treino</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timer and Controls */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-gradient-to-r from-orange-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-center text-white">
                    <Clock className="h-8 w-8 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{formatTime(time)}</div>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Cronômetro de Treino</h3>
                <p className="text-sm text-gray-600">Duração recomendada: {currentExercise.duration} min</p>
              </div>

              <div className="space-y-3">
                {!sessionStarted ? (
                  <button
                    onClick={handleStart}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all flex items-center justify-center space-x-2"
                  >
                    <Play className="h-5 w-5" />
                    <span>Iniciar Treino</span>
                  </button>
                ) : (
                  <>
                    {isRunning ? (
                      <button
                        onClick={handlePause}
                        className="w-full bg-gradient-to-r from-yellow-600 to-yellow-700 text-white py-3 rounded-lg font-semibold hover:from-yellow-700 hover:to-yellow-800 transition-all flex items-center justify-center space-x-2"
                      >
                        <Pause className="h-5 w-5" />
                        <span>Pausar</span>
                      </button>
                    ) : (
                      <button
                        onClick={handleStart}
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all flex items-center justify-center space-x-2"
                      >
                        <Play className="h-5 w-5" />
                        <span>Continuar</span>
                      </button>
                    )}
                    <button
                      onClick={handleStop}
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all flex items-center justify-center space-x-2"
                    >
                      <Square className="h-5 w-5" />
                      <span>Parar Treino</span>
                    </button>
                  </>
                )}
              </div>

              {/* Progress Summary */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progresso</span>
                  <span className="text-sm text-gray-600">{completedCount}/{exerciseList.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${(completedCount / exerciseList.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Exercise Checklist */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{currentExercise.title}</h2>
                  <p className="text-gray-600 mt-1">{currentExercise.description}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  currentExercise.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                  currentExercise.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {currentExercise.difficulty === 'easy' ? 'Fácil' : 
                   currentExercise.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Lista de Exercícios</h3>
                {exerciseList.map((exercise, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-4 p-4 border-2 rounded-lg transition-all cursor-pointer hover:shadow-md ${
                      completedExercises[index] 
                        ? 'border-green-500 bg-green-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleExerciseComplete(index)}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      completedExercises[index]
                        ? 'border-green-500 bg-green-500'
                        : 'border-gray-300'
                    }`}>
                      {completedExercises[index] && (
                        <CheckCircle className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-medium transition-all ${
                        completedExercises[index] ? 'text-green-900 line-through' : 'text-gray-900'
                      }`}>
                        {exercise}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Clique para marcar como concluído
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Finish Session Button */}
              {allExercisesCompleted && (
                <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                  <div className="text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Parabéns!</h3>
                    <p className="text-gray-600 mb-6">
                      Você completou todos os exercícios de hoje. {pet.name} está fazendo um ótimo progresso!
                    </p>
                    <button
                      onClick={handleFinishSession}
                      className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105"
                    >
                      Finalizar Sessão de Treino
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingSession;