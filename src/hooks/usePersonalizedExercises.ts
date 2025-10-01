import { useState, useEffect } from 'react';
import { supabase, PersonalizedExercise } from '../lib/supabase';
import { useUser } from '../contexts/UserContext';

export const usePersonalizedExercises = (week?: number, day?: number) => {
  const { profile } = useUser();
  const [exercises, setExercises] = useState<PersonalizedExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile?.id) return;

    const fetchExercises = async () => {
      try {
        setLoading(true);
        setError(null);

        let query = supabase
          .from('personalized_exercises')
          .select('*')
          .eq('user_id', profile.id)
          .order('week', { ascending: true })
          .order('day', { ascending: true });

        if (week !== undefined) {
          query = query.eq('week', week);
        }

        if (day !== undefined) {
          query = query.eq('day', day);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) {
          throw fetchError;
        }

        setExercises(data || []);
      } catch (err) {
        console.error('Erro ao buscar exercícios personalizados:', err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    };

    fetchExercises();
  }, [profile?.id, week, day]);

  const markExerciseAsCompleted = async (exerciseId: string, completed: boolean) => {
    try {
      const { error } = await supabase
        .from('personalized_exercises')
        .update({
          is_completed: completed,
          completed_at: completed ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        })
        .eq('id', exerciseId);

      if (error) {
        throw error;
      }

      // Atualizar estado local
      setExercises(prev => 
        prev.map(exercise => 
          exercise.id === exerciseId 
            ? { 
                ...exercise, 
                is_completed: completed, 
                completed_at: completed ? new Date().toISOString() : undefined,
                updated_at: new Date().toISOString()
              }
            : exercise
        )
      );
    } catch (err) {
      console.error('Erro ao marcar exercício como concluído:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    }
  };

  const getExercisesByWeek = (weekNumber: number) => {
    return exercises.filter(exercise => exercise.week === weekNumber);
  };

  const getExercisesByDay = (weekNumber: number, dayNumber: number) => {
    return exercises.filter(exercise => 
      exercise.week === weekNumber && exercise.day === dayNumber
    );
  };

  const getCompletedExercisesCount = (weekNumber?: number) => {
    const filteredExercises = weekNumber 
      ? exercises.filter(exercise => exercise.week === weekNumber)
      : exercises;
    
    return filteredExercises.filter(exercise => exercise.is_completed).length;
  };

  return {
    exercises,
    loading,
    error,
    markExerciseAsCompleted,
    getExercisesByWeek,
    getExercisesByDay,
    getCompletedExercisesCount
  };
};
