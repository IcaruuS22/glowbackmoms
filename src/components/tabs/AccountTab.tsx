import React, { useState } from 'react';
import { User, CreditCard as Edit3, Save, X, Calendar, Scale, Target, Clock, ArrowLeft } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';

export const AccountTab: React.FC = () => {
  const { profile, updateProfile } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    height_cm: profile?.height_cm?.toString() || '',
    weight_kg: profile?.weight_kg?.toString() || '',
    goal_loss_kg: profile?.goal_loss_kg?.toString() || '',
    time_per_day_min: profile?.time_per_day_min || 10,
    level: profile?.level || '',
    breastfeeding: profile?.breastfeeding || false,
  });

  const handleSave = async () => {
    setLoading(true);
    setError(null);

    try {
      await updateProfile({
        name: formData.name,
        height_cm: parseInt(formData.height_cm),
        weight_kg: parseFloat(formData.weight_kg),
        goal_loss_kg: parseFloat(formData.goal_loss_kg),
        time_per_day_min: formData.time_per_day_min,
        level: formData.level,
        breastfeeding: formData.breastfeeding,
      });
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: profile?.name || '',
      height_cm: profile?.height_cm?.toString() || '',
      weight_kg: profile?.weight_kg?.toString() || '',
      goal_loss_kg: profile?.goal_loss_kg?.toString() || '',
      time_per_day_min: profile?.time_per_day_min || 10,
      level: profile?.level || '',
      breastfeeding: profile?.breastfeeding || false,
    });
    setIsEditing(false);
    setError(null);
  };


  if (!profile) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="h-10 w-10 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          My Account
        </h1>
        <p className="text-gray-600">
          Manage your profile and preferences
        </p>
      </div>

      {/* Profile Information */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition-colors"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit</span>
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleCancel}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X className="h-4 w-4" />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>{loading ? 'Saving...' : 'Save'}</span>
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          {/* Name */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.name}</p>
              )}
            </div>
          </div>

          {/* Height */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Scale className="h-5 w-5 text-green-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
              {isEditing ? (
                <input
                  type="number"
                  value={formData.height_cm}
                  onChange={(e) => setFormData(prev => ({ ...prev, height_cm: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.height_cm} cm</p>
              )}
            </div>
          </div>

          {/* Current Weight */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Scale className="h-5 w-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Weight (kg)</label>
              {isEditing ? (
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight_kg}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight_kg: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.weight_kg} kg</p>
              )}
            </div>
          </div>

          {/* Goal */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <Target className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Weight Loss Goal (kg)</label>
              {isEditing ? (
                <input
                  type="number"
                  step="0.1"
                  value={formData.goal_loss_kg}
                  onChange={(e) => setFormData(prev => ({ ...prev, goal_loss_kg: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.goal_loss_kg} kg</p>
              )}
            </div>
          </div>

          {/* Time per day */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <Clock className="h-5 w-5 text-indigo-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time per day: {formData.time_per_day_min} min
              </label>
              {isEditing ? (
                <input
                  type="range"
                  min="7"
                  max="15"
                  step="1"
                  value={formData.time_per_day_min}
                  onChange={(e) => setFormData(prev => ({ ...prev, time_per_day_min: parseInt(e.target.value) }))}
                  className="w-full"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.time_per_day_min} minutes</p>
              )}
            </div>
          </div>

          {/* Level */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <Target className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Fitness Level</label>
              {isEditing ? (
                <select
                  value={formData.level}
                  onChange={(e) => setFormData(prev => ({ ...prev, level: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                </select>
              ) : (
                <p className="text-gray-900 font-medium capitalize">{profile.level}</p>
              )}
            </div>
          </div>

          {/* Breastfeeding */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              <Calendar className="h-5 w-5 text-pink-600" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Breastfeeding Status</label>
              {isEditing ? (
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.breastfeeding}
                    onChange={(e) => setFormData(prev => ({ ...prev, breastfeeding: e.target.checked }))}
                    className="w-5 h-5 text-rose-500 border-gray-300 rounded focus:ring-rose-500"
                  />
                  <span className="text-sm text-gray-700">I am breastfeeding</span>
                </label>
              ) : (
                <p className="text-gray-900 font-medium">
                  {profile.breastfeeding ? 'Yes, breastfeeding' : 'Not breastfeeding'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6">
        <h3 className="font-semibold text-blue-900 mb-4">Additional Information</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-blue-700 font-medium">Postpartum</p>
            <p className="text-blue-600">{profile.weeks_postpartum} weeks</p>
          </div>
          <div>
            <p className="text-blue-700 font-medium">Delivery</p>
            <p className="text-blue-600 capitalize">{profile.delivery_type}</p>
          </div>
          <div>
            <p className="text-blue-700 font-medium">Diastasis</p>
            <p className="text-blue-600 capitalize">{profile.diastasis}</p>
          </div>
          <div>
            <p className="text-blue-700 font-medium">Pelvic Floor</p>
            <p className="text-blue-600">{profile.pelvic_floor_symptoms ? 'Has symptoms' : 'No symptoms'}</p>
          </div>
        </div>
      </div>

      {/* Equipment & Preferences */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">Equipment & Preferences</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Available Equipment</p>
            <div className="flex flex-wrap gap-2">
              {profile.equipment.length > 0 ? (
                profile.equipment.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                  >
                    {item.replace('_', ' ')}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 text-sm">No equipment specified</span>
              )}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Diet Preferences</p>
            <div className="flex flex-wrap gap-2">
              {profile.diet.length > 0 ? (
                profile.diet.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium"
                  >
                    {item.replace('_', ' ')}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 text-sm">No diet preferences specified</span>
              )}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Goals</p>
            <div className="flex flex-wrap gap-2">
              {profile.objectives.length > 0 ? (
                profile.objectives.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
                  >
                    {item.replace('_', ' ')}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 text-sm">No specific goals set</span>
              )}
            </div>
          </div>
        </div>
      </div>


      {/* App Info */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 text-center">
        <h3 className="font-semibold text-purple-900 mb-2">
          GlowBack+ v1.0
        </h3>
        <p className="text-sm text-purple-700">
          Your postpartum wellness companion
        </p>
      </div>
    </div>
  );
};