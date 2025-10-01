import React, { useEffect, useState } from 'react';
import { ArrowLeft, Play, Pause, RotateCcw, Check } from 'lucide-react';

interface WorkoutDetailProps {
  workout: any;
  onBack: () => void;
}

export const WorkoutDetail: React.FC<WorkoutDetailProps> = ({ workout, onBack }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [pendingAction, setPendingAction] = useState<null | 'nextExercise' | 'nextRound'>(null);

  const startWorkout = () => {
    setIsRunning(true);
    const firstExercise = workout.exercises[0];
    if (firstExercise.time_s) {
      setTimeLeft(firstExercise.time_s);
    }
  };

  // Timer engine
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev > 0) return prev - 1;

        // Transition on timer end
        if (isResting) {
          // Finish rest
          setIsResting(false);
          if (pendingAction === 'nextExercise') {
            setCurrentExercise(idx => {
              const nextIndex = idx + 1;
              const nextExercise = workout.exercises[nextIndex];
              setTimeLeft(nextExercise?.time_s || 0);
              return nextIndex;
            });
          } else if (pendingAction === 'nextRound') {
            setCurrentRound(r => r + 1);
            setCurrentExercise(0);
            const first = workout.exercises[0];
            setTimeLeft(first?.time_s || 0);
          }
          setPendingAction(null);
          return 0;
        }

        // Not resting: advance exercise/round
        const isLastExercise = currentExercise >= workout.exercises.length - 1;
        if (!isLastExercise) {
          if (workout.rest_s && workout.rest_s > 0) {
            setIsResting(true);
            setPendingAction('nextExercise');
            return workout.rest_s;
          }
          // Directly move to next exercise
          const nextExercise = workout.exercises[currentExercise + 1];
          setCurrentExercise(currentExercise + 1);
          return nextExercise?.time_s || 0;
        }

        // Last exercise in the round
        if (currentRound < workout.rounds) {
          if (workout.rest_s && workout.rest_s > 0) {
            setIsResting(true);
            setPendingAction('nextRound');
            return workout.rest_s;
          }
          setCurrentRound(currentRound + 1);
          setCurrentExercise(0);
          const first = workout.exercises[0];
          return first?.time_s || 0;
        }

        // Completed all rounds
        setIsRunning(false);
        return 0;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, isResting, currentExercise, currentRound, workout, pendingAction]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="h-6 w-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">{workout.name}</h1>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Workout Info */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">{workout.name}</h2>
              <p className="text-blue-100">{workout.duration_min} min • {workout.level} • {workout.kcal} kcal</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-100">Round</div>
              <div className="text-2xl font-bold">{currentRound}/{workout.rounds}</div>
            </div>
          </div>
        </div>

        {/* Current Exercise */}
        {isRunning && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
            <h3 className="text-lg font-semibold text-rose-900 mb-2">
              {isResting ? 'Rest' : workout.exercises[currentExercise].name}
            </h3>
            {timeLeft > 0 && (
              <div className="text-4xl font-bold text-rose-600 mb-4">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
            )}
            {!isResting && workout.exercises[currentExercise].reps && (
              <p className="text-rose-700">
                {workout.exercises[currentExercise].reps} reps
              </p>
            )}
          </div>
        )}

        {/* Exercise List */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Exercises</h3>
          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => (
              <div 
                key={index}
                className={`bg-white border rounded-xl p-4 transition-all ${
                  isRunning && currentExercise === index && !isResting
                    ? 'border-rose-500 bg-rose-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
                    <div className="text-sm text-gray-600 mt-1">
                      {exercise.reps && <span>{exercise.reps} reps</span>}
                      {exercise.time_s && <span>{exercise.time_s}s</span>}
                      {exercise.reps && exercise.time_s && <span> • </span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-500">#{index + 1}</span>
                    {isRunning && currentExercise > index && (
                      <Check className="h-5 w-5 text-green-500 ml-2" />
                    )}
                  </div>
                </div>
                {exercise.modification && (
                  <div className="mt-2 text-xs text-blue-600 bg-blue-50 p-2 rounded">
                    <span className="font-medium">Modification:</span> {exercise.modification}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Safety Warning */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-amber-600 text-sm font-bold">!</span>
            </div>
            <div className="text-sm text-amber-800">
              <p className="font-semibold mb-1">Safety notice</p>
              <p>Stop immediately if you feel pain, dizziness or discomfort. Keep water nearby and always listen to your body.</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="sticky bottom-6">
          {!isRunning ? (
            <button
              onClick={startWorkout}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-2 shadow-lg"
            >
              <Play className="h-6 w-6 ml-0.5" />
              <span>Start workout</span>
            </button>
          ) : (
            <div className="flex space-x-3">
              <button
                onClick={() => setIsRunning(false)}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-2"
              >
                <Pause className="h-5 w-5" />
                <span>Pause</span>
              </button>
              <button
                onClick={() => {
                  setIsRunning(true);
                  setIsResting(false);
                  setCurrentExercise(0);
                  setCurrentRound(1);
                  const first = workout.exercises[0];
                  setTimeLeft(first?.time_s || 0);
                }}
                className="px-4 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsRunning(false)}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-2"
              >
                <Check className="h-5 w-5" />
                <span>Finish</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};