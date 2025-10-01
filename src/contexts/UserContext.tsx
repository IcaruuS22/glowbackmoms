import React, { createContext, useContext, ReactNode } from 'react';
import { useSupabaseAuth } from '../hooks/useSupabaseAuth';
import { useUserProfile } from '../hooks/useUserProfile';
import { useDailyProgress } from '../hooks/useDailyProgress';
import { UserProfile } from '../lib/supabase';


interface UserContextType {
  profile: UserProfile | null;
  createProfile: (profileData: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>) => Promise<UserProfile>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<UserProfile>;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<any>;
  signUp: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<any>;
  dailyProgress: Record<number, any>;
  updateDayProgress: (day: number, type: 'mindset' | 'workout', completed: boolean, reflection?: string) => Promise<any>;
  currentDay: number;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, loading: authLoading, signIn, signUp, signOut } = useSupabaseAuth();
  const { profile, loading: profileLoading, createProfile, updateProfile } = useUserProfile();
  const { dailyProgress, loading: progressLoading, updateDayProgress, getCurrentDay } = useDailyProgress();
  
  const loading = authLoading || profileLoading || progressLoading;
  const isAuthenticated = !!user;
  const currentDay = getCurrentDay();

  return (
    <UserContext.Provider value={{
      profile,
      createProfile,
      updateProfile,
      isAuthenticated,
      signIn,
      signUp,
      signOut,
      dailyProgress,
      updateDayProgress,
      currentDay: Math.min(currentDay, 21),
      loading
    }}>
      {children}
    </UserContext.Provider>
  );
};