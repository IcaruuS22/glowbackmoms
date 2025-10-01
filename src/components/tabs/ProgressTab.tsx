import React, { useEffect, useMemo, useState } from 'react';
import { TrendingUp, Target, Scale, Heart, Flame, Medal } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import { useWeightHistory } from '../../hooks/useWeightHistory';
import { useWaterIntake } from '../../hooks/useWaterIntake';

export const ProgressTab: React.FC = () => {
  const { profile, dailyProgress, currentDay } = useUser();
  const { weightHistory, addWeightEntry, getCurrentWeight } = useWeightHistory();
  const { todayIntake } = useWaterIntake();
  const [newWeight, setNewWeight] = useState('');
  const [saving, setSaving] = useState(false);

  const completedDays = Object.keys(dailyProgress).filter(day => {
    const progress = dailyProgress[parseInt(day)];
    return progress?.mindset_completed && progress?.workout_completed;
  }).length;

  const progressPercentage = (completedDays / 21) * 100;
  const currentWeight = getCurrentWeight() || profile?.weight_kg || 0;

  // Water goal calculation (same logic used in MealsTab)
  const waterGoal = useMemo(() => {
    if (!profile) return 2.5;
    const baseWater = Math.max(2.0, (profile.weight_kg * 35) / 1000);
    return profile.breastfeeding ? baseWater + 0.7 : baseWater;
  }, [profile]);

  const waterGoalReached = (todayIntake?.intake_liters || 0) >= waterGoal;


  const calculateBMI = () => {
    if (!profile || currentWeight === 0) return 0;
    const heightInM = profile.height_cm / 100;
    return currentWeight / (heightInM * heightInM);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (bmi < 25) return { category: 'Normal weight', color: 'text-green-600', bg: 'bg-green-100' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { category: 'Obesity', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const bmi = calculateBMI();
  const bmiInfo = getBMICategory(bmi);
  const weightLoss = (profile?.weight_kg || 0) - currentWeight;
  const goalProgress = profile?.goal_loss_kg ? (weightLoss / profile.goal_loss_kg) * 100 : 0;

  const handleSaveWeight = async () => {
    const weight = parseFloat(newWeight);
    if (!weight || weight <= 0) return;

    setSaving(true);
    try {
      await addWeightEntry(weight);
      setNewWeight('');
    } catch (error) {
      console.error('Error saving weight:', error);
    } finally {
      setSaving(false);
    }
  };

  // Consistency ring (today): workout + hydration + mindset (+ healthy meal placeholder)
  const todayProgress = dailyProgress[currentDay] || { mindset_completed: false, workout_completed: false };
  const consistencyItems = [
    { id: 'workout', label: 'Workout', done: !!todayProgress.workout_completed },
    { id: 'mindset', label: 'Mindset', done: !!todayProgress.mindset_completed },
    { id: 'water', label: 'Hydration', done: waterGoalReached },
  ];
  const consistencyPct = (consistencyItems.filter(i => i.done).length / consistencyItems.length) * 100;

  // Comparatives
  const totalWorkouts = Object.values(dailyProgress).filter(p => p?.workout_completed).length;
  const estimatedKcal = totalWorkouts * 50; // gentle estimate per workout
  const comparativeCommunity = totalWorkouts >= 9 ? 80 : totalWorkouts >= 6 ? 60 : 40;

  // Microcopy notifications
  const notices: string[] = [];
  if ((todayIntake?.intake_liters || 0) > 0 && !waterGoalReached) {
    notices.push(`You drank ${(todayIntake?.intake_liters || 0).toFixed(1)}L today, almost there! 💧`);
  }
  if (consistencyPct >= 75) {
    notices.push('🔥 Consistency is your superpower — keep it going!');
  }
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Your Progress
        </h1>
        <p className="text-gray-600">
          Track your evolution with care
        </p>
      </div>

      {/* Challenge Progress */}
      <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">21-Day Challenge</h2>
            <p className="text-rose-100">{completedDays} days completed</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{Math.round(progressPercentage)}%</div>
            <div className="text-sm text-rose-100">complete</div>
          </div>
        </div>
        
        <div className="bg-white/20 rounded-full h-3">
          <div 
            className="bg-white rounded-full h-3 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Weekly overview removed by request */}

      {/* Comparatives */}
      <div className="bg-gradient-to-r from-indigo-100 to-blue-100 rounded-2xl p-6">
        <div className="grid gap-4">
          <div className="flex items-start space-x-3">
            <Flame className="h-6 w-6 text-orange-500" />
            <p className="text-sm text-blue-900">
              You already burned about <span className="font-semibold">{estimatedKcal} kcal</span> this month — equivalent to a light <span className="font-semibold">6 km walk</span>.
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <Medal className="h-6 w-6 text-yellow-600" />
            <p className="text-sm text-blue-900">
              You completed <span className="font-semibold">{totalWorkouts} workouts</span> — more than <span className="font-semibold">{comparativeCommunity}%</span> of moms in your community.
            </p>
          </div>
        </div>
      </div>

      {/* Daily consistency removed by request */}

      {/* Progress Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* BMI Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Current BMI</p>
              <p className="font-semibold text-gray-900">{bmi.toFixed(1)}</p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${bmiInfo.bg} ${bmiInfo.color}`}>
            {bmiInfo.category}
          </div>
        </div>

        {/* Weight Goal Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Weight Goal</p>
              <p className="font-semibold text-gray-900">
                -{weightLoss.toFixed(1)}kg
              </p>
            </div>
          </div>
          <div className="bg-green-100 rounded-full h-2">
            <div 
              className="bg-green-500 rounded-full h-2 transition-all duration-300"
              style={{ width: `${Math.min(goalProgress, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Weight Update */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-4">
          <Scale className="h-6 w-6 text-gray-600" />
          <div>
              <h3 className="font-semibold text-gray-900">Update Weight</h3>
              <p className="text-sm text-gray-600">Starting weight: {profile?.weight_kg}kg</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <input
            type="number"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
            placeholder="Current weight (kg)"
            step="0.1"
          />
          <button 
            onClick={handleSaveWeight}
            disabled={saving || !newWeight}
            className="px-6 py-3 bg-rose-500 text-white rounded-xl font-medium hover:bg-rose-600 disabled:bg-gray-300 transition-colors"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      {/* Body Metrics */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">Body Plan</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Starting weight</span>
            <span className="font-medium text-gray-900">{profile?.weight_kg}kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Current weight</span>
            <span className="font-medium text-gray-900">{currentWeight}kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Goal</span>
            <span className="font-medium text-gray-900">
              {(profile?.weight_kg || 0) - (profile?.goal_loss_kg || 0)}kg
            </span>
          </div>
          <div className="border-t border-gray-100 pt-2 flex justify-between items-center">
            <span className="text-sm font-medium text-gray-900">Remaining</span>
            <span className="font-semibold text-rose-600">
              {Math.max(0, currentWeight - ((profile?.weight_kg || 0) - (profile?.goal_loss_kg || 0))).toFixed(1)}kg
            </span>
          </div>
        </div>
      </div>

      {/* Mood & energy removed by request */}


      {/* Positive Notifications */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6">
        <div className="flex items-start space-x-3">
          <Heart className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-purple-900 mb-2">Today’s positives</h3>
            <div className="space-y-1">
              {notices.length === 0 ? (
                <p className="text-purple-800 text-sm">Small steps, big changes — keep showing up for yourself. 💖</p>
              ) : (
                notices.map((n, i) => (
                  <p key={i} className="text-purple-800 text-sm leading-relaxed">{n}</p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};