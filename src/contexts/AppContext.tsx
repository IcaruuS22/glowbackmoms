import React, { createContext, useContext, ReactNode } from 'react';
import { challengeData } from '../data/challengeData';
import { workoutsData } from '../data/workoutsData';
import { mealsData } from '../data/mealsData';

interface AppContextType {
  challengeData: typeof challengeData;
  workoutsData: typeof workoutsData;
  mealsData: typeof mealsData;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <AppContext.Provider value={{
      challengeData,
      workoutsData,
      mealsData
    }}>
      {children}
    </AppContext.Provider>
  );
};