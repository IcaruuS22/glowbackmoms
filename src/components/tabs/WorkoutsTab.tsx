import React, { useMemo, useState } from 'react';
import { Clock, Zap, Target, Play, CheckCircle, Circle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useUser } from '../../contexts/UserContext';
import { usePersonalizedExercises } from '../../hooks/usePersonalizedExercises';
import { WorkoutDetail } from '../WorkoutDetail';

export const WorkoutsTab: React.FC = () => {
  const { workoutsData, challengeData } = useApp();
  const { currentDay, dailyProgress, updateDayProgress } = useUser();
  const { exercises, loading: exercisesLoading, markExerciseAsCompleted, getExercisesByDay } = usePersonalizedExercises();
  const [selectedWorkout, setSelectedWorkout] = useState<any>(null);
  const [active, setActive] = useState<'today' | 'all' | 'core' | 'cardio' | 'strength' | 'personalized'>('today');
  const [selectedWeek, setSelectedWeek] = useState(1);

  // Get today's workout from challenge data
  const todayChallenge = challengeData.find(day => day.day === currentDay);
  const todayWorkout = todayChallenge ? workoutsData.find(w => w.id === todayChallenge.workout_id) : null;

  const filtered = useMemo(() => {
    if (active === 'today') {
      return todayWorkout ? [todayWorkout] : [];
    }
    if (active === 'all') return workoutsData;
    if (active === 'core') return workoutsData.filter(w => w.focus.some((f: string) => f.toLowerCase().includes('core')));
    if (active === 'cardio') return workoutsData.filter(w => w.focus.some((f: string) => f.toLowerCase().includes('cardio')));
    if (active === 'strength') return workoutsData.filter(w => w.focus.some((f: string) => f.toLowerCase().includes('força') || f.toLowerCase().includes('strength')));
    return workoutsData;
  }, [workoutsData, active, todayWorkout]);

  const personalizedExercises = useMemo(() => {
    if (active !== 'personalized') return [];
    return getExercisesByDay(selectedWeek, currentDay);
  }, [active, selectedWeek, currentDay, getExercisesByDay]);

  // Check if today's workout is completed based on daily progress
  const isTodayWorkoutCompleted = todayChallenge ? dailyProgress[currentDay]?.workout_completed || false : false;

  // Handle workout completion - this will sync with Challenge tab
  const handleWorkoutComplete = async (workoutId: string, completed: boolean) => {
    if (todayChallenge && workoutId === todayChallenge.workout_id) {
      try {
        await updateDayProgress(currentDay, 'workout', completed);
      } catch (error) {
        console.error('Error updating workout progress:', error);
      }
    }
  };

  if (selectedWorkout) {
    return (
      <WorkoutDetail
        workout={selectedWorkout}
        onBack={() => setSelectedWorkout(null)}
      />
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Workouts
        </h1>
        <p className="text-gray-600">
          {active === 'today' && todayChallenge 
            ? `Day ${currentDay} - ${todayChallenge.workout_name}`
            : 'Safe postpartum workouts'
          }
        </p>
      </div>

      {/* Filters */}
      <div className="flex space-x-3 mb-6 overflow-x-auto pb-2">
        <button onClick={() => setActive('today')} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${active==='today'?'bg-rose-100 text-rose-700':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          Today's Workout
        </button>
        <button onClick={() => setActive('all')} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${active==='all'?'bg-rose-100 text-rose-700':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          All
        </button>
        <button onClick={() => setActive('core')} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${active==='core'?'bg-rose-100 text-rose-700':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          Core
        </button>
        <button onClick={() => setActive('cardio')} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${active==='cardio'?'bg-rose-100 text-rose-700':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          Cardio
        </button>
        <button onClick={() => setActive('strength')} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${active==='strength'?'bg-rose-100 text-rose-700':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          Strength
        </button>
        <button onClick={() => setActive('personalized')} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${active==='personalized'?'bg-rose-100 text-rose-700':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          AI Personalized
        </button>
      </div>

      {/* Today's Challenge Info */}
      {active === 'today' && todayChallenge && (
        <div className="mb-6 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-xl font-semibold">Day {currentDay} Challenge</h2>
              <p className="text-rose-100">{todayChallenge.workout_name}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-rose-100">Today's Focus</div>
              <div className="text-lg font-semibold">Workout</div>
            </div>
          </div>
          {todayWorkout && (
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between text-sm">
                <span>{todayWorkout.duration_min} minutes</span>
                <span>{todayWorkout.level}</span>
                <span>{todayWorkout.kcal} kcal</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Week Selector for Personalized */}
      {active === 'personalized' && (
        <div className="mb-6">
          <div className="flex space-x-2">
            {[1, 2, 3].map(week => (
              <button
                key={week}
                onClick={() => setSelectedWeek(week)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedWeek === week
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Week {week}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Workout List */}
      <div className="space-y-4">
        {active === 'today' && !todayWorkout && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-gray-600">No workout scheduled for today</p>
            <p className="text-sm text-gray-500 mt-2">Check the Challenge tab for your daily tasks</p>
          </div>
        )}
        
        {active === 'personalized' ? (
          exercisesLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading personalized exercises...</p>
            </div>
          ) : personalizedExercises.length > 0 ? (
            personalizedExercises.map((exercise) => (
              <div
                key={exercise.id}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                      {exercise.exercise_name}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      {exercise.duration_minutes && (
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{exercise.duration_minutes} min</span>
                        </div>
                      )}
                      {exercise.difficulty_level && (
                        <div className="flex items-center space-x-1">
                          <Target className="h-4 w-4" />
                          <span className="capitalize">{exercise.difficulty_level}</span>
                        </div>
                      )}
                      {exercise.sets && exercise.reps && (
                        <div className="flex items-center space-x-1">
                          <Zap className="h-4 w-4" />
                          <span>{exercise.sets} x {exercise.reps}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => markExerciseAsCompleted(exercise.id, !exercise.is_completed)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      exercise.is_completed 
                        ? 'bg-green-100 hover:bg-green-200' 
                        : 'bg-rose-100 hover:bg-rose-200'
                    }`}
                  >
                    {exercise.is_completed ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <Circle className="h-6 w-6 text-rose-600" />
                    )}
                  </button>
                </div>

                {exercise.description && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">{exercise.description}</p>
                  </div>
                )}

                {exercise.instructions && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Instructions:</p>
                    <p className="text-sm text-gray-700">{exercise.instructions}</p>
                  </div>
                )}

                {exercise.muscle_groups && exercise.muscle_groups.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Muscle groups:</p>
                    <div className="flex flex-wrap gap-2">
                      {exercise.muscle_groups.map((group, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                        >
                          {group}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {exercise.equipment_needed && exercise.equipment_needed.length > 0 && (
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-600 mb-2">Equipment needed:</p>
                    <div className="flex flex-wrap gap-2">
                      {exercise.equipment_needed.map((equipment, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                        >
                          {equipment}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No personalized exercises found for this week and day.</p>
            </div>
          )
        ) : (
          filtered.map((workout, index) => (
            <div
              key={workout.id}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    {workout.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{workout.duration_min} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4" />
                      <span>{workout.level}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Zap className="h-4 w-4" />
                      <span>{workout.kcal} kcal</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {/* Completion button for today's workout */}
                  {active === 'today' && todayChallenge && workout.id === todayChallenge.workout_id && (
                    <button
                      onClick={() => handleWorkoutComplete(workout.id, !isTodayWorkoutCompleted)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        isTodayWorkoutCompleted 
                          ? 'bg-green-100 hover:bg-green-200' 
                          : 'bg-rose-100 hover:bg-rose-200'
                      }`}
                    >
                      {isTodayWorkoutCompleted ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-rose-600" />
                      )}
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedWorkout(workout)}
                    className="w-12 h-12 bg-rose-100 hover:bg-rose-200 rounded-full flex items-center justify-center transition-colors"
                  >
                    <Play className="h-5 w-5 text-rose-600 ml-0.5" />
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Focus:</p>
                <div className="flex flex-wrap gap-2">
                  {workout.focus.map((focus, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm text-gray-600 mb-2">Exercises:</p>
                <div className="space-y-1">
                  {workout.exercises.slice(0, 3).map((exercise, i) => (
                    <div key={i} className="text-sm text-gray-700">
                      • {exercise.name}
                    </div>
                  ))}
                  {workout.exercises.length > 3 && (
                    <div className="text-sm text-gray-500 font-medium">
                      +{workout.exercises.length - 3} more
                    </div>
                  )}
                </div>
              </div>

              {/* Show completion status for today's workout */}
              {active === 'today' && todayChallenge && workout.id === todayChallenge.workout_id && isTodayWorkoutCompleted && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Completed today!</span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};