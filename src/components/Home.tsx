import React from 'react';
import { Heart, Star, Clock, Users, Image as ImageIcon } from 'lucide-react';

interface HomeProps {
  onGetStarted: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-orange-50 px-6 py-12">
        <div className="absolute inset-0 bg-white/20"></div>
        <div className="relative max-w-md mx-auto text-center">
          <div className="mb-8 flex flex-col items-center">
            <img
              src="/logo.png"
              alt="GlowBack+ logo"
              className="h-16 mb-4"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
                const fallback = document.getElementById('gb-text-logo');
                if (fallback) fallback.style.display = 'block';
              }}
            />
            <h1 id="gb-text-logo" style={{ display: 'none' }} className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Glow<span className="text-rose-500">Back+</span>
            </h1>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Reclaim your confidence in 21 days with safe exercises,
              positive mindset, and postpartum nutrition.
            </p>
          </div>

          {/* Key Benefits */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 text-center">
              <Clock className="h-6 w-6 text-rose-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">7-15 min</p>
              <p className="text-xs text-gray-600">per day</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 text-center">
              <Star className="h-6 w-6 text-rose-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">21 days</p>
              <p className="text-xs text-gray-600">challenge</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 text-center">
              <Heart className="h-6 w-6 text-rose-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">No restrictive</p>
              <p className="text-xs text-gray-600">diets</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 text-center">
              <Users className="h-6 w-6 text-rose-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Clinically</p>
              <p className="text-xs text-gray-600">safe</p>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={onGetStarted}
            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Start now — you deserve to feel good
          </button>

          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            Educational content developed by specialists. 
            Does not replace professional medical guidance.
          </p>
        </div>
      </div>

      {/* Features Preview */}
      <div className="px-6 py-12 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          What you’ll find in the app
        </h2>
        
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
              <Heart className="h-6 w-6 text-rose-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Safe exercises</h3>
              <p className="text-sm text-gray-600">Personalized workouts for the postpartum phase, with modifications for C-section, diastasis, and pelvic floor.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center">
              <Star className="h-6 w-6 text-mint-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Daily mindset</h3>
              <p className="text-sm text-gray-600">Short reflections and affirmations to strengthen self-esteem and keep motivation high.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Clock className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Practical nutrition</h3>
              <p className="text-sm text-gray-600">Quick recipes and hydration tips, especially friendly for breastfeeding moms.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};