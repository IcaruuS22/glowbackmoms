import React, { useState } from 'react';
import { ArrowLeft, Heart, Dumbbell, Check, Play, CreditCard as Edit3 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface DayDetailProps {
  dayData: any;
  onBack: () => void;
  onComplete: (type: 'mindset' | 'workout', completed: boolean, reflection?: string) => void;
  progress: { mindset_completed: boolean; workout_completed: boolean; mindset_reflection?: string };
}

export const DayDetail: React.FC<DayDetailProps> = ({ dayData, onBack, onComplete, progress }) => {
  const { workoutsData } = useApp();
  const [mindsetText, setMindsetText] = useState(progress.mindset_reflection || '');
  const [showWorkout, setShowWorkout] = useState(false);

  const workout = workoutsData.find(w => w.id === dayData.workout_id);

  if (showWorkout && workout) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => setShowWorkout(false)} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="h-6 w-6 text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">{workout.name}</h1>
            <div className="w-10"></div>
          </div>
        </div>

        {/* Workout Details */}
        <div className="p-6 space-y-6">
          {/* Workout Info */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">{workout.name}</h2>
                <p className="text-blue-100">{workout.duration_min} min • {workout.level} • {workout.kcal} kcal</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-blue-100">Foco</div>
                <div className="text-lg font-semibold">{workout.focus.join(', ')}</div>
              </div>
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
                <p>Stop immediately if you feel pain, dizziness, or discomfort. This workout is adapted for postpartum, but always listen to your body.</p>
              </div>
            </div>
          </div>

          {/* Exercises */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Exercises</h3>
            <div className="space-y-4">
              {workout.exercises.map((exercise, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
                    <span className="text-sm text-gray-500">#{index + 1}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {exercise.reps && <span>{exercise.reps} reps</span>}
                    {exercise.time_s && <span>{exercise.time_s}s</span>}
                    {exercise.reps && exercise.time_s && <span> • </span>}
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

          {/* Workout Structure */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Workout structure</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• {workout.rounds} rounds</p>
              <p>• {workout.rest_s}s rest between rounds</p>
              <p>• Perform the exercises in sequence</p>
            </div>
          </div>

          {/* Modifications */}
          {workout.mods && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h4 className="font-semibold text-green-800 mb-3">Available modifications</h4>
              <div className="space-y-1">
                {workout.mods.map((mod, index) => (
                  <p key={index} className="text-sm text-green-700">• {mod}</p>
                ))}
              </div>
            </div>
          )}

          {/* Complete Button */}
          <div className="sticky bottom-6">
            <button
              onClick={() => {
                onComplete('workout', !progress.workout_completed);
                setShowWorkout(false);
              }}
              className={`w-full font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-2 shadow-lg transition-colors ${
                progress.workout_completed
                  ? 'bg-gray-500 hover:bg-gray-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              <Check className="h-5 w-5" />
              <span>{progress.workout_completed ? 'Mark as incomplete' : 'Complete workout'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="h-6 w-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Day {dayData.day}</h1>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Day Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Day {dayData.day} of 21
          </h2>
          <p className="text-gray-600">
            Your challenges today
          </p>
        </div>

        {/* Mindset Section */}
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-rose-900">Mindset of the Day</h3>
              <p className="text-rose-700">{dayData.mindset.title}</p>
            </div>
          </div>

          <div className="mb-4">
              <p className="text-sm text-rose-800 mb-3">
              {dayData.mindset.prompt}
            </p>
            <textarea
              value={mindsetText}
              onChange={(e) => setMindsetText(e.target.value)}
              placeholder="Write your reflection here..."
              className="w-full h-24 px-4 py-3 border border-rose-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent resize-none"
            />
          </div>

          <button
            onClick={() => onComplete('mindset', !progress.mindset_completed, mindsetText)}
            className={`w-full py-3 px-6 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors ${
              progress.mindset_completed
                ? 'bg-green-500 text-white'
                : 'bg-rose-500 hover:bg-rose-600 text-white'
            }`}
          >
            {progress.mindset_completed ? (
              <>
                <Check className="h-5 w-5" />
                <span>Mindset completed</span>
              </>
            ) : (
              <>
                <Edit3 className="h-5 w-5" />
                <span>Complete mindset</span>
              </>
            )}
          </button>
        </div>

        {/* Workout Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <Dumbbell className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-900">Workout of the Day</h3>
              <p className="text-blue-700">{dayData.workout_name}</p>
            </div>
          </div>

          {workout && (
            <div className="mb-4 p-4 bg-white rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{workout.name}</h4>
                <div className="flex space-x-2 text-xs text-gray-600">
                  <span>{workout.duration_min}min</span>
                  <span>•</span>
                  <span>{workout.kcal}</span>
                </div>
              </div>
              
              <div className="text-sm text-gray-600 mb-3">
                <p><strong>Focus:</strong> {workout.focus.join(', ')}</p>
                <p><strong>Exercises:</strong> {workout.exercises.length} moves</p>
              </div>

              <div className="space-y-2">
                {workout.exercises.slice(0, 3).map((exercise, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">• {exercise.name}</span>
                    <span className="text-gray-500">
                      {exercise.reps || `${exercise.time_s}s`}
                    </span>
                  </div>
                ))}
                {workout.exercises.length > 3 && (
                  <p className="text-sm text-gray-500 font-medium">
                    +{workout.exercises.length - 3} more
                  </p>
                )}
              </div>
            </div>
          )}

          <button
            onClick={() => setShowWorkout(true)}
            className={`w-full py-3 px-6 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors ${
              progress.workout_completed
                ? 'bg-green-500 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {progress.workout_completed ? (
              <>
                <Check className="h-5 w-5" />
                <span>Workout completed</span>
              </>
            ) : (
              <>
                <Play className="h-5 w-5 ml-0.5" />
                <span>View and perform</span>
              </>
            )}
          </button>
        </div>

        {/* Today's Boost */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6">
          <h3 className="font-semibold text-purple-900 mb-4">Today's Boost</h3>
          
          <div className="space-y-4">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4">
              <h4 className="font-medium text-purple-900 mb-2">💡 Quick tip</h4>
              <p className="text-sm text-purple-800">{dayData.boost.tip}</p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4">
              <h4 className="font-medium text-purple-900 mb-2">🌟 Affirmation</h4>
              <p className="text-sm text-purple-800 italic">"{dayData.boost.affirmation}"</p>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Day progress</h3>
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className={`w-full h-3 rounded-full ${
                progress.mindset_completed ? 'bg-green-500' : 'bg-gray-300'
              }`} />
              <p className="text-xs text-gray-600 mt-1 text-center">Mindset</p>
            </div>
            <div className="flex-1">
              <div className={`w-full h-3 rounded-full ${
                progress.workout_completed ? 'bg-green-500' : 'bg-gray-300'
              }`} />
              <p className="text-xs text-gray-600 mt-1 text-center">Workout</p>
            </div>
          </div>
          
          {progress.mindset_completed && progress.workout_completed && (
            <div className="mt-4 text-center">
              <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                <Check className="h-4 w-4" />
                <span>Day {dayData.day} completed! 🎉</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};