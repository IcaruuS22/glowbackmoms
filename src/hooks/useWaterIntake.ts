import { useEffect, useState } from 'react';
import { supabase, WaterIntake } from '../lib/supabase';
import { useSupabaseAuth } from './useSupabaseAuth';

export const useWaterIntake = () => {
  const { user } = useSupabaseAuth();
  const [todayIntake, setTodayIntake] = useState<WaterIntake | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchTodayIntake();
    } else {
      setTodayIntake(null);
      setLoading(false);
    }
  }, [user]);

  const fetchTodayIntake = async () => {
    if (!user) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('water_intake')
        .select('*')
        .eq('user_id', user.id)
        .eq('intake_date', today)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching water intake:', error);
      } else {
        setTodayIntake(data);
      }
    } catch (error) {
      console.error('Error fetching water intake:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateWaterIntake = async (liters: number) => {
    if (!user) throw new Error('User not authenticated');

    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('water_intake')
      .upsert({
        user_id: user.id,
        intake_liters: liters,
        intake_date: today,
      }, { onConflict: 'user_id,intake_date' })
      .select()
      .single();

    if (error) throw error;

    setTodayIntake(data);
    return data;
  };

  return {
    todayIntake,
    loading,
    updateWaterIntake,
    refetch: fetchTodayIntake,
  };
};