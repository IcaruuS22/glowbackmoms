import React, { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { AuthFlow } from './components/AuthFlow';
import { OnboardingForm } from './components/OnboardingForm';
import { MainApp } from './components/MainApp';
import { UserProvider } from './contexts/UserContext';
import { AppProvider } from './contexts/AppContext';
import { useUser } from './contexts/UserContext';

const AppContent: React.FC = () => {
  const { isAuthenticated, profile, loading } = useUser();
  const [currentView, setCurrentView] = useState<'home' | 'auth' | 'onboarding' | 'app'>('home');
  const [justSignedUp, setJustSignedUp] = useState(false);

  useEffect(() => {
    if (loading) return;
    
    if (!isAuthenticated) {
      setCurrentView('home');
    } else if (!profile) {
      setCurrentView('onboarding');
    } else {
      setCurrentView('app');
    }
  }, [isAuthenticated, profile, loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
      {currentView === 'home' && <Home onGetStarted={() => setCurrentView('auth')} />}
      {currentView === 'auth' && (
        <AuthFlow 
          onSuccess={(isLogin) => {
            setJustSignedUp(!isLogin);
            setCurrentView(isLogin ? 'app' : 'onboarding');
          }} 
          onBack={() => setCurrentView('home')}
        />
      )}
      {currentView === 'onboarding' && (
        <OnboardingForm onComplete={() => setCurrentView('app')} />
      )}
      {currentView === 'app' && <MainApp />}
    </div>
  );
};
function App() {

  return (
    <UserProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </UserProvider>
  );
}

export default App;