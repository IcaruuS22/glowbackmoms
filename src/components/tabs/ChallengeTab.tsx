import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Heart, Dumbbell, Calendar } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import { useApp } from '../../contexts/AppContext';
import { DayDetail } from '../DayDetail';

export const ChallengeTab: React.FC = () => {
  const { currentDay, dailyProgress, updateDayProgress } = useUser();
  const { challengeData } = useApp();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const completedDays = Object.keys(dailyProgress).filter(day => {
    const progress = dailyProgress[parseInt(day)];
    return progress?.mindset_completed && progress?.workout_completed;
  }).length;

  const todayData = challengeData.find(day => day.day === currentDay);

  useEffect(() => {
    const progress = dailyProgress[currentDay];
    if (progress && progress.mindset_completed && progress.workout_completed) {
      // trigger a simple confetti effect using CSS particles
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [dailyProgress, currentDay]);

  if (selectedDay && challengeData.find(d => d.day === selectedDay)) {
    return (
      <DayDetail
        dayData={challengeData.find(d => d.day === selectedDay)!}
        onBack={() => setSelectedDay(null)}
        onComplete={(type, completed, reflection) => {
          updateDayProgress(selectedDay, type, completed, reflection);
        }}
        progress={dailyProgress[selectedDay] || { mindset_completed: false, workout_completed: false, mindset_reflection: '' }}
      />
    );
  }

  return (
    <div className="p-6 space-y-6 relative overflow-hidden">
      {showConfetti && (
        <div className="pointer-events-none absolute inset-0 animate-[fadeout_2.5s_forwards]">
          {Array.from({ length: 60 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-0 left-1/2 w-2 h-2 bg-rose-500 rounded-sm"
              style={{
                transform: `translateX(${(i - 30) * 6}px)`,
                animation: `confetti-fall 2.2s ease-out ${i * 0.01}s forwards`,
              }}
            />
          ))}
          <style>{`
            @keyframes confetti-fall { to { transform: translateY(120vh) translateX(0) rotate(360deg); opacity: 0; } }
            @keyframes fadeout { to { opacity: 0; } }
          `}</style>
        </div>
      )}
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          21-Day Challenge
        </h1>
        <p className="text-gray-600">
          {completedDays} of 21 days completed
        </p>
      </div>

      {/* Progress Ring */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#f3f4f6"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#f43f5e"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - completedDays / 21)}`}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{completedDays}</div>
              <div className="text-xs text-gray-600">days</div>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Challenge */}
      {currentDay <= 21 && todayData && (
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">Day {currentDay}</h2>
              <p className="text-rose-100">Today</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Calendar className="h-6 w-6" />
            </div>
          </div>

          {/* Today's Tasks */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl">
              <div className="flex items-center space-x-3">
                <Heart className="h-5 w-5" />
                <div>
                  <p className="font-medium">Mindset</p>
                  <p className="text-sm text-rose-100">{todayData.mindset.title}</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                dailyProgress[currentDay]?.mindset_completed ? 'bg-white' : ''
              }`}>
                {dailyProgress[currentDay]?.mindset_completed && (
                  <Check className="h-4 w-4 text-rose-500" />
                )}
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl">
              <div className="flex items-center space-x-3">
                <Dumbbell className="h-5 w-5" />
                <div>
                  <p className="font-medium">Workout</p>
                  <p className="text-sm text-rose-100">{todayData.workout_name}</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                dailyProgress[currentDay]?.workout_completed ? 'bg-white' : ''
              }`}>
                {dailyProgress[currentDay]?.workout_completed && (
                  <Check className="h-4 w-4 text-rose-500" />
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => setSelectedDay(currentDay)}
            className="w-full bg-white text-rose-500 font-semibold py-3 px-6 rounded-xl flex items-center justify-center space-x-2 hover:bg-rose-50 transition-colors"
          >
            <span>Start day {currentDay}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Calendar Grid */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendar</h3>
        <div className="grid grid-cols-7 gap-3">
          {Array.from({ length: 21 }, (_, i) => i + 1).map(day => {
            const isCompleted = dailyProgress[day]?.mindset_completed && dailyProgress[day]?.workout_completed;
            const isCurrent = day === currentDay;
            const isAvailable = day <= currentDay;
            const isPartiallyComplete = dailyProgress[day]?.mindset_completed || dailyProgress[day]?.workout_completed;

            return (
              <button
                key={day}
                onClick={() => isAvailable && setSelectedDay(day)}
                disabled={!isAvailable}
                className={`
                  aspect-square rounded-xl flex items-center justify-center text-sm font-semibold transition-all
                  ${isCompleted 
                    ? 'bg-green-500 text-white shadow-lg' 
                    : isCurrent 
                    ? 'bg-rose-500 text-white shadow-lg ring-4 ring-rose-200' 
                    : isPartiallyComplete
                    ? 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300'
                    : isAvailable 
                    ? 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  day
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-medium text-gray-900 mb-3">Legend</h4>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-600">Completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-rose-500 rounded"></div>
            <span className="text-gray-600">Current</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-100 border-2 border-yellow-300 rounded"></div>
            <span className="text-gray-600">Partial</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-100 rounded"></div>
            <span className="text-gray-600">Locked</span>
          </div>
        </div>
      </div>
    </div>
  );
};