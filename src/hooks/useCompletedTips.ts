import { useEffect, useState } from 'react';
import { supabase, CompletedTip } from '../lib/supabase';
import { useSupabaseAuth } from './useSupabaseAuth';

export const useCompletedTips = () => {
  const { user } = useSupabaseAuth();
  const [completedTips, setCompletedTips] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchTodayCompletedTips();
    } else {
      setCompletedTips([]);
      setLoading(false);
    }
  }, [user]);

  const fetchTodayCompletedTips = async () => {
    if (!user) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('completed_tips')
        .select('tip_id')
        .eq('user_id', user.id)
        .eq('completed_date', today);

      if (error) {
        console.error('Error fetching completed tips:', error);
      } else {
        setCompletedTips(data.map(item => item.tip_id));
      }
    } catch (error) {
      console.error('Error fetching completed tips:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTipCompletion = async (tipId: string) => {
    if (!user) throw new Error('User not authenticated');

    const today = new Date().toISOString().split('T')[0];
    const isCompleted = completedTips.includes(tipId);

    if (isCompleted) {
      // Remove completion
      const { error } = await supabase
        .from('completed_tips')
        .delete()
        .eq('user_id', user.id)
        .eq('tip_id', tipId)
        .eq('completed_date', today);

      if (error) throw error;

      setCompletedTips(prev => prev.filter(id => id !== tipId));
    } else {
      // Add completion
      const { error } = await supabase
        .from('completed_tips')
        .insert([{
          user_id: user.id,
          tip_id: tipId,
          completed_date: today,
        }]);

      if (error) throw error;

      setCompletedTips(prev => [...prev, tipId]);
    }
  };

  return {
    completedTips,
    loading,
    toggleTipCompletion,
    refetch: fetchTodayCompletedTips,
  };
};