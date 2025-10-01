import { useEffect, useState } from 'react';
import { supabase, DailyProgress } from '../lib/supabase';
import { useSupabaseAuth } from './useSupabaseAuth';

export const useDailyProgress = () => {
  const { user } = useSupabaseAuth();
  const [dailyProgress, setDailyProgress] = useState<Record<number, DailyProgress>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDailyProgress();
    } else {
      setDailyProgress({});
      setLoading(false);
    }
  }, [user]);

  const fetchDailyProgress = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('daily_progress')
        .select('*')
        .eq('user_id', user.id)
        .order('day', { ascending: true });

      if (error) {
        console.error('Error fetching daily progress:', error);
      } else {
        const progressMap = data.reduce((acc, progress) => {
          acc[progress.day] = progress;
          return acc;
        }, {} as Record<number, DailyProgress>);
        setDailyProgress(progressMap);
      }
    } catch (error) {
      console.error('Error fetching daily progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateDayProgress = async (
    day: number, 
    type: 'mindset' | 'workout', 
    completed: boolean,
    reflection?: string
  ) => {
    if (!user) throw new Error('User not authenticated');

    const currentProgress = dailyProgress[day];
    const updateData = {
      user_id: user.id,
      day,
      mindset_completed: type === 'mindset' ? completed : (currentProgress?.mindset_completed || false),
      workout_completed: type === 'workout' ? completed : (currentProgress?.workout_completed || false),
      ...(reflection && { mindset_reflection: reflection }),
    };

    const { data, error } = await supabase
      .from('daily_progress')
      .upsert(updateData, { onConflict: 'user_id,day' })
      .select()
      .single();

    if (error) throw error;

    setDailyProgress(prev => ({
      ...prev,
      [day]: data
    }));

    // Check if we completed a week (every 7 days)
    const newProgress = { ...dailyProgress, [day]: data };
    const completedDays = Object.values(newProgress).filter(
      progress => progress.mindset_completed && progress.workout_completed
    ).length;

    // Send webhook every 7 completed days
    if (completedDays > 0 && completedDays % 7 === 0) {
      try {
        await fetch('https://n8n.webhook.nexuscrm.cloud/webhook/glowback-week-complete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: user.id,
            completed_days: completedDays,
            week_completed: Math.ceil(completedDays / 7),
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (webhookError) {
        console.error('Error sending week completion webhook:', webhookError);
        // Don't throw error to avoid breaking the user flow
      }
    }
    return data;
  };

  const getCurrentDay = () => {
    const completedDays = Object.values(dailyProgress).filter(
      progress => progress.mindset_completed && progress.workout_completed
    ).length;
    
    return Math.min(completedDays + 1, 21);
  };

  return {
    dailyProgress,
    loading,
    updateDayProgress,
    getCurrentDay,
    refetch: fetchDailyProgress,
  };
};