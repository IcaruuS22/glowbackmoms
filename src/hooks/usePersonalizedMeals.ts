import { useState, useEffect } from 'react';
import { supabase, PersonalizedMeal } from '../lib/supabase';
import { useUser } from '../contexts/UserContext';

export const usePersonalizedMeals = (week?: number, day?: number, mealType?: string) => {
  const { profile } = useUser();
  const [meals, setMeals] = useState<PersonalizedMeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile?.id) return;

    const fetchMeals = async () => {
      try {
        setLoading(true);
        setError(null);

        // Buscar refeições do usuário atual ou usar dados de exemplo se não houver
        let query = supabase
          .from('personalized_meals')
          .select('*')
          .eq('user_id', profile.id)
          .order('week', { ascending: true })
          .order('day', { ascending: true })
          .order('meal_type', { ascending: true });

        if (week !== undefined) {
          query = query.eq('week', week);
        }

        if (day !== undefined) {
          query = query.eq('day', day);
        }

        if (mealType) {
          query = query.eq('meal_type', mealType);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) {
          throw fetchError;
        }

        setMeals(data || []);
      } catch (err) {
        console.error('Erro ao buscar refeições personalizadas:', err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [profile?.id, week, day, mealType]);

  const markMealAsCompleted = async (mealId: string, completed: boolean) => {
    try {
      const { error } = await supabase
        .from('personalized_meals')
        .update({
          is_completed: completed,
          completed_at: completed ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        })
        .eq('id', mealId);

      if (error) {
        throw error;
      }

      // Atualizar estado local
      setMeals(prev => 
        prev.map(meal => 
          meal.id === mealId 
            ? { 
                ...meal, 
                is_completed: completed, 
                completed_at: completed ? new Date().toISOString() : undefined,
                updated_at: new Date().toISOString()
              }
            : meal
        )
      );
    } catch (err) {
      console.error('Erro ao marcar refeição como concluída:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    }
  };

  const rateMeal = async (mealId: string, rating: number, notes?: string) => {
    try {
      const { error } = await supabase
        .from('personalized_meals')
        .update({
          rating,
          notes,
          updated_at: new Date().toISOString()
        })
        .eq('id', mealId);

      if (error) {
        throw error;
      }

      // Atualizar estado local
      setMeals(prev => 
        prev.map(meal => 
          meal.id === mealId 
            ? { 
                ...meal, 
                rating,
                notes,
                updated_at: new Date().toISOString()
              }
            : meal
        )
      );
    } catch (err) {
      console.error('Erro ao avaliar refeição:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    }
  };

  const getMealsByWeek = (weekNumber: number) => {
    return meals.filter(meal => meal.week === weekNumber);
  };

  const getMealsByDay = (weekNumber: number, dayNumber: number) => {
    return meals.filter(meal => 
      meal.week === weekNumber && meal.day === dayNumber
    );
  };

  const getMealsByType = (mealType: string) => {
    return meals.filter(meal => meal.meal_type === mealType);
  };

  const getCompletedMealsCount = (weekNumber?: number) => {
    const filteredMeals = weekNumber 
      ? meals.filter(meal => meal.week === weekNumber)
      : meals;
    
    return filteredMeals.filter(meal => meal.is_completed).length;
  };

  const getMealsByDayAndType = (weekNumber: number, dayNumber: number, mealType: string) => {
    return meals.filter(meal => 
      meal.week === weekNumber && 
      meal.day === dayNumber && 
      meal.meal_type === mealType
    );
  };

  return {
    meals,
    loading,
    error,
    markMealAsCompleted,
    rateMeal,
    getMealsByWeek,
    getMealsByDay,
    getMealsByType,
    getCompletedMealsCount,
    getMealsByDayAndType
  };
};
