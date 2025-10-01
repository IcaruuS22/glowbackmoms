import React, { useState } from 'react';
import { Home, Calendar, Dumbbell, Utensils, TrendingUp, Zap, User, LogOut, Download } from 'lucide-react';
import { HomeTab } from './tabs/HomeTab';
import { ChallengeTab } from './tabs/ChallengeTab';
import { WorkoutsTab } from './tabs/WorkoutsTab';
import { MealsTab } from './tabs/MealsTab';
import { ProgressTab } from './tabs/ProgressTab';
import { BoostTab } from './tabs/BoostTab';
import { AccountTab } from './tabs/AccountTab';
import { useUser } from '../contexts/UserContext';
import PWAInstallModal from './PWAInstallModal';

export const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showPWAModal, setShowPWAModal] = useState(false);
  const { profile, signOut } = useUser();

  const tabs = [
    { id: 'home', label: 'Home', icon: Home, component: HomeTab },
    { id: 'challenge', label: 'Challenge', icon: Calendar, component: ChallengeTab },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell, component: WorkoutsTab },
    { id: 'meals', label: 'Meals', icon: Utensils, component: MealsTab },
    { id: 'progress', label: 'Progress', icon: TrendingUp, component: ProgressTab },
    { id: 'boost', label: 'Boost', icon: Zap, component: BoostTab }
  ];

  const ActiveComponent = activeTab === 'account' ? AccountTab : tabs.find(tab => tab.id === activeTab)?.component || HomeTab;

  const handleLogout = async () => {
    try {
      await signOut();
      setShowAccountMenu(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Account Icon */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-40">
        <div className="max-w-md mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">GlowBack+</h1>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPWAModal(true)}
                className="w-10 h-10 border-2 border-rose-500 text-rose-500 rounded-full flex items-center justify-center hover:bg-rose-50 transition-all"
                aria-label="Install app"
              >
                <Download className="h-5 w-5" />
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowAccountMenu(!showAccountMenu)}
                  className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center hover:shadow-lg transition-all"
                >
                  <User className="h-5 w-5 text-white" />
                </button>
              
              {/* Account Menu */}
              {showAccountMenu && (
                <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{profile?.name || 'User'}</p>
                    <p className="text-xs text-gray-500">Postpartum wellness</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('account');
                      setShowAccountMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <User className="h-4 w-4" />
                    <span>My Account</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-md mx-auto pt-4">
        <ActiveComponent />
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto">
          <div className="flex justify-around">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-2 py-2 flex flex-col items-center space-y-1 transition-colors duration-200 ${
                    isActive ? 'text-rose-500' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-rose-500' : ''}`} />
                  <span className={`text-xs font-medium ${isActive ? 'text-rose-500' : ''}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overlay to close account menu */}
      {showAccountMenu && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowAccountMenu(false)}
        />
      )}

      {/* PWA Install Modal */}
      <PWAInstallModal isOpen={showPWAModal} onClose={() => setShowPWAModal(false)} />
    </div>
  );
};