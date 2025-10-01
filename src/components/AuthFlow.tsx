import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Heart, Star, Sparkles } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

interface AuthFlowProps {
  onSuccess: (isLogin: boolean) => void;
  onBack: () => void;
}

export const AuthFlow: React.FC<AuthFlowProps> = ({ onSuccess, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { signIn, signUp } = useUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    if (!normalizedEmail || !normalizedPassword) return;
    
    setLoading(true);
    setError(null);

    try {
      let resp;
      if (isLogin) {
        resp = await signIn(normalizedEmail, normalizedPassword);
      } else {
        resp = await signUp(normalizedEmail, normalizedPassword);
        if (resp.error) {
          const msg = (resp.error.message || '').toLowerCase();
          const isAlready = msg.includes('already registered') || msg.includes('already exists');
          if (isAlready) {
            setIsLogin(true);
            setError('User already registered. Please sign in.');
            setLoading(false);
            return;
          } else {
            setError(resp.error.message);
            setLoading(false);
            return;
          }
        }
      }

      const { error } = resp;

      if (error) {
        setError(error.message);
      } else {
        onSuccess(isLogin);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white/80 backdrop-blur-sm">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="h-6 w-6 text-gray-600" />
        </button>
        <h1 className="text-xl font-semibold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
          {isLogin ? 'Sign in' : 'Create account'}
        </h1>
        <div className="w-10"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-6 opacity-20">
        <Heart className="h-8 w-8 text-rose-400" />
      </div>
      <div className="absolute top-32 right-8 opacity-20">
        <Star className="h-6 w-6 text-pink-400" />
      </div>
      <div className="absolute top-48 left-12 opacity-20">
        <Sparkles className="h-7 w-7 text-orange-400" />
      </div>

      {/* Form */}
      <div className="flex-1 px-6">
        <div className="max-w-md mx-auto">
          {/* Welcome Message */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome back!' : 'Start your journey'}
            </h2>
            <p className="text-gray-600">
            {isLogin ? 'Sign in to continue' : 'Create your account to start the challenge'}
          </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-rose-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white/80"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-rose-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white/80"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-rose-400 hover:text-rose-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !email || !password}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-300 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              {loading ? 'Loading...' : (isLogin ? 'Sign in' : 'Create account')}
            </button>
          </form>
          </div>

          {/* Switch */}
          <div className="mt-8 text-center">
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-gray-700">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-rose-600 font-semibold ml-2 hover:text-rose-700 transition-colors"
              >
                {isLogin ? 'Create now' : 'Sign in'}
              </button>
            </p>
            </div>
          </div>
          
          {/* Motivational Message */}
          <div className="mt-6 text-center">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4">
              <p className="text-sm text-purple-800 font-medium">
                ✨ Join thousands of moms reclaiming their confidence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};