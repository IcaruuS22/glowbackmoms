import React, { useState, useMemo } from 'react';
import { Clock, Flame, Droplets, Plus, CheckCircle, Circle, Star, ShoppingCart, X } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import { useApp } from '../../contexts/AppContext';
import { useWaterIntake } from '../../hooks/useWaterIntake';
import { usePersonalizedMeals } from '../../hooks/usePersonalizedMeals';
import { useShoppingLists } from '../../hooks/useShoppingLists';

export const MealsTab: React.FC = () => {
  const { profile, currentDay } = useUser();
  const { challengeData } = useApp();
  const { todayIntake, updateWaterIntake } = useWaterIntake();
  const { meals, loading: mealsLoading, markMealAsCompleted, rateMeal, getMealsByDayAndType } = usePersonalizedMeals();
  const { shoppingListItems, getItemsByShoppingList } = useShoppingLists();
  const [activeCategory, setActiveCategory] = useState('breakfast');
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(1);

  // Get today's meal suggestion from challenge data
  const todayChallenge = challengeData.find(day => day.day === currentDay);

  const categories = [
    { id: 'breakfast', label: 'Breakfast', emoji: '☀️' },
    { id: 'lunch', label: 'Lunch', emoji: '🥗' },
    { id: 'dinner', label: 'Dinner', emoji: '🍽️' },
    { id: 'snack', label: 'Snack', emoji: '🍎' }
  ];

  // Calculate daily water goal
  const calculateWaterGoal = () => {
    if (!profile) return 2.5;
    const baseWater = Math.max(2.0, (profile.weight_kg * 35) / 1000);
    return profile.breastfeeding ? baseWater + 0.7 : baseWater;
  };

  const waterGoal = calculateWaterGoal();
  const currentWaterIntake = todayIntake?.intake_liters || 0;
  const waterPercentage = Math.min((currentWaterIntake / waterGoal) * 100, 100);

  const handleWaterUpdate = async (change: number) => {
    const newIntake = Math.max(0, currentWaterIntake + change);
    try {
      await updateWaterIntake(newIntake);
    } catch (error) {
      console.error('Error updating water intake:', error);
    }
  };
  // Determine week based on user progress
  const currentWeek = Math.min(Math.ceil(currentDay / 7), 3);
  
  const personalizedMeals = useMemo(() => {
    return getMealsByDayAndType(currentWeek, currentDay, activeCategory);
  }, [currentWeek, currentDay, activeCategory, getMealsByDayAndType]);

  // Get shopping list items for current week
  const currentShoppingItems = useMemo(() => {
    // For simplicity, show all items for current week
    return shoppingListItems.filter(item =>
      item.shopping_list_id &&
      item.shopping_list_id.includes(currentWeek.toString())
    );
  }, [shoppingListItems, currentWeek]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Meals & Nutrition
        </h1>
        <p className="text-gray-600">
          {todayChallenge?.meal_suggestion_id 
            ? `Day ${currentDay} - Suggested: ${todayChallenge.meal_suggestion_id.replace('_', ' ')}`
            : 'Personalized nutrition for your journey'
          }
        </p>
        <div className="mt-2 text-sm text-rose-600 font-medium">
          Week {currentWeek} • Day {currentDay}
        </div>
      </div>

      {/* Today's Meal Suggestion */}
      {todayChallenge?.meal_suggestion_id && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-xl font-semibold">Today's Suggestion</h2>
              <p className="text-green-100 capitalize">{todayChallenge.meal_suggestion_id.replace('_', ' ')}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Star className="h-6 w-6" />
            </div>
          </div>
          <p className="text-sm text-green-100">
            This meal is specially recommended for Day {currentDay} of your challenge
          </p>
        </div>
      )}

      {/* Water Tracking */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Water Goal</h2>
            <p className="text-blue-100">
              {profile?.breastfeeding ? 'Including breastfeeding' : 'Daily hydration'}
            </p>
          </div>
          <Droplets className="h-8 w-8" />
        </div>

        {/* Water Progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">{currentWaterIntake.toFixed(1)}L</span>
            <span className="text-sm">{waterGoal.toFixed(1)}L</span>
          </div>
          <div className="bg-white/20 rounded-full h-3">
            <div 
              className="bg-white rounded-full h-3 transition-all duration-300"
              style={{ width: `${waterPercentage}%` }}
            />
          </div>
        </div>

        {/* Water Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleWaterUpdate(-0.25)}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            -
          </button>
          <span className="flex-1 text-center font-medium">
            +250ml
          </span>
          <button
            onClick={() => handleWaterUpdate(0.25)}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        
        <div className="mt-3 text-center">
          <span className="text-xs text-blue-100">
            Weight: {profile?.weight_kg || 70}kg
            {profile?.breastfeeding && ' • Breastfeeding'}
          </span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === category.id
                ? 'bg-rose-100 text-rose-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">{category.emoji}</span>
            {category.label}
          </button>
        ))}
      </div>

      {/* Meal Cards */}
      <div className="space-y-4">
                {mealsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Loading personalized meals...</p>
                  </div>
        ) : personalizedMeals.length > 0 ? (
          personalizedMeals.map((meal) => (
              <div
                key={meal.id}
                className="bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                      {meal.meal_name}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      {meal.prep_time_minutes && (
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{meal.prep_time_minutes} min</span>
                        </div>
                      )}
                      {meal.calories_per_serving && (
                        <div className="flex items-center space-x-1">
                          <Flame className="h-4 w-4" />
                          <span>{meal.calories_per_serving} kcal</span>
                        </div>
                      )}
                            {meal.servings > 1 && (
                              <div className="flex items-center space-x-1">
                                <span className="text-gray-500">{meal.servings} servings</span>
                              </div>
                            )}
                    </div>
                  </div>
                  <button
                    onClick={() => markMealAsCompleted(meal.id, !meal.is_completed)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      meal.is_completed 
                        ? 'bg-green-100 hover:bg-green-200' 
                        : 'bg-rose-100 hover:bg-rose-200'
                    }`}
                  >
                    {meal.is_completed ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <Circle className="h-6 w-6 text-rose-600" />
                    )}
                  </button>
                </div>

                {meal.description && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">{meal.description}</p>
                  </div>
                )}

                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2">Ingredients:</p>
                        <div className="flex flex-wrap gap-1">
                          {meal.ingredients.slice(0, 5).map((ingredient, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs"
                            >
                              {ingredient}
                            </span>
                          ))}
                          {meal.ingredients.length > 5 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-lg text-xs">
                              +{meal.ingredients.length - 5}
                            </span>
                          )}
                        </div>
                      </div>

                {meal.dietary_restrictions && meal.dietary_restrictions.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Dietary restrictions:</p>
                    <div className="flex flex-wrap gap-2">
                      {meal.dietary_restrictions.map((restriction, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium"
                        >
                          {restriction}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {meal.rating && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Your rating:</p>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => rateMeal(meal.id, star)}
                          className="text-yellow-400 hover:text-yellow-500"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              star <= meal.rating! ? 'fill-current' : ''
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                      <div className="border-t border-gray-100 pt-4">
                        <div className="flex items-center justify-end">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setShowShoppingList(true)}
                              className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors flex items-center space-x-1"
                            >
                              <ShoppingCart className="h-4 w-4" />
                              <span>Shopping List</span>
                            </button>
                            <button
                              onClick={() => setSelectedMealId(meal.id)}
                              className="px-4 py-2 bg-rose-100 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-200 transition-colors"
                            >
                              View Recipe
                            </button>
                          </div>
                        </div>
                      </div>
              </div>
            ))
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600">We don't have any custom recipes yet. Please wait while we create your list. ⏳</p>
          </div>
        )}
      </div>

      {/* Quick Tips */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
        <h3 className="font-semibold text-yellow-800 mb-2">💡 Quick tip</h3>
        <p className="text-sm text-yellow-700">
          Drink a glass of water before each meal. It helps with digestion and your daily goal!
        </p>
      </div>

      {/* Shopping List Popup */}
      {showShoppingList && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowShoppingList(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative w-full max-w-md max-h-[80vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white rounded-2xl w-full overflow-hidden">
              <div className="bg-green-500 text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-6 w-6" />
                  <h3 className="text-lg font-semibold">Lista de Compras</h3>
                </div>
                <button 
                  onClick={() => setShowShoppingList(false)}
                  className="text-white hover:text-gray-200"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-4 max-h-96 overflow-y-auto">
                        <div className="mb-4">
                          <p className="text-sm text-gray-600 mb-2">
                            Ingredients for Week {currentWeek} recipes
                          </p>
                        </div>
                
                        {currentShoppingItems.length > 0 ? (
                          <div className="space-y-3">
                            {currentShoppingItems.map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900">{item.ingredient_name}</p>
                                  {item.quantity && item.unit && (
                                    <p className="text-sm text-gray-600">
                                      {item.quantity} {item.unit}
                                    </p>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                ) : (
                  <div className="text-center py-8">
                    <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No items in shopping list</p>
                  </div>
                )}
              </div>
              
              <div className="p-4 border-t border-gray-200">
                <button 
                  onClick={() => setShowShoppingList(false)}
                  className="w-full px-4 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedMealId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedMealId(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white rounded-2xl w-full p-0 overflow-hidden">
            <div className="p-6">
              {(() => {
                const meal = personalizedMeals.find(m => m.id === selectedMealId);
                if (!meal) return null;
                return (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{meal.meal_name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{meal.prep_time_minutes} min • {meal.calories_per_serving} kcal</p>
                            <h4 className="font-medium text-gray-900 mb-2">How to make</h4>
                            <p className="text-sm text-gray-700 whitespace-pre-wrap">{meal.instructions}</p>
                          </div>
                        );
                      })()}
                      <div className="mt-6">
                        <button onClick={() => setSelectedMealId(null)} className="w-full px-4 py-3 bg-rose-500 text-white rounded-xl font-semibold">Close</button>
                      </div>
            </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};