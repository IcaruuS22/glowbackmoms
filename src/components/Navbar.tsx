import React from 'react';
import { Heart, User, Settings, LogOut } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  user: UserType | null;
  onNavigate: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onNavigate }) => {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('landing')}
              className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors"
            >
              <Heart className="h-8 w-8 fill-current" />
              <span className="text-xl font-bold">AI Pet Coach</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:inline">Dashboard</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                  <Settings className="h-5 w-5" />
                  <span className="hidden sm:inline">Settings</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors">
                  <LogOut className="h-5 w-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <button className="text-gray-700 hover:text-orange-600 transition-colors">Sign In</button>
                <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;