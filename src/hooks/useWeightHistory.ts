import { useEffect, useState } from 'react';
import { supabase, WeightHistory } from '../lib/supabase';
import { useSupabaseAuth } from './useSupabaseAuth';

export const useWeightHistory = () => {
  const { user } = useSupabaseAuth();
  const [weightHistory, setWeightHistory] = useState<WeightHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchWeightHistory();
    } else {
      setWeightHistory([]);
      setLoading(false);
    }
  }, [user]);

  const fetchWeightHistory = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('weight_history')
        .select('*')
        .eq('user_id', user.id)
        .order('recorded_date', { ascending: false });

      if (error) {
        console.error('Error fetching weight history:', error);
      } else {
        setWeightHistory(data || []);
      }
    } catch (error) {
      console.error('Error fetching weight history:', error);
    } finally {
      setLoading(false);
    }
  };

  const addWeightEntry = async (weight: number, date?: string) => {
    if (!user) throw new Error('User not authenticated');

    const recordedDate = date || new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('weight_history')
      .insert([{
        user_id: user.id,
        weight_kg: weight,
        recorded_date: recordedDate,
      }])
      .select()
      .single();

    if (error) throw error;

    setWeightHistory(prev => [data, ...prev]);
    return data;
  };

  const getCurrentWeight = () => {
    return weightHistory.length > 0 ? weightHistory[0].weight_kg : null;
  };

  return {
    weightHistory,
    loading,
    addWeightEntry,
    getCurrentWeight,
    refetch: fetchWeightHistory,
  };
};