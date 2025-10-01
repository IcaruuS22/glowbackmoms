import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, AlertTriangle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { UserProfile } from '../lib/supabase';

interface OnboardingFormProps {
  onComplete: () => void;
}

const steps = [
  {
    title: 'Basic information',
    fields: ['name', 'height_cm', 'weight_kg', 'goal_loss_kg']
  },
  {
    title: 'Your postpartum',
    fields: ['weeks_postpartum', 'delivery_type', 'breastfeeding']
  },
  {
    title: 'Health and conditions',
    fields: ['diastasis', 'pelvic_floor_symptoms']
  },
  {
    title: 'Training and preferences',
    fields: ['level', 'time_per_day_min', 'equipment', 'diet', 'objectives']
  },
  {
    title: 'Terms and safety',
    fields: ['consents']
  }
];

export const OnboardingForm: React.FC<OnboardingFormProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    height_cm: '',
    weight_kg: '',
    goal_loss_kg: '',
    weeks_postpartum: '',
    delivery_type: '',
    breastfeeding: false,
    diastasis: '',
    pelvic_floor_symptoms: false,
    level: '',
    time_per_day_min: 10,
    equipment: [] as string[],
    diet: [] as string[],
    objectives: [] as string[],
    consents: { medical_disclaimer: false }
  });

  const { createProfile } = useUser();

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayField = (field: string, value: string) => {
    const currentArray = formData[field as keyof typeof formData] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    updateFormData(field, newArray);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleCompleteOnboarding();
    }
  };

  const handleCompleteOnboarding = async () => {
    setLoading(true);
    setError(null);

    try {
      const profileData: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'> = {
        name: formData.name,
        height_cm: parseInt(formData.height_cm),
        weight_kg: parseInt(formData.weight_kg),
        goal_loss_kg: parseInt(formData.goal_loss_kg),
        weeks_postpartum: formData.weeks_postpartum,
        delivery_type: formData.delivery_type,
        breastfeeding: formData.breastfeeding,
        diastasis: formData.diastasis,
        pelvic_floor_symptoms: formData.pelvic_floor_symptoms,
        level: formData.level,
        time_per_day_min: formData.time_per_day_min,
        equipment: formData.equipment,
        diet: formData.diet,
        objectives: formData.objectives,
        medical_disclaimer_accepted: formData.consents.medical_disclaimer
      };
      
      await createProfile(profileData);
      onComplete();
    } catch (err: any) {
      setError(err.message || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    const step = steps[currentStep];
    
    return (
      <div className="space-y-6">
        {step.fields.includes('name') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateFormData('name', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              placeholder="How would you like to be called?"
              required
            />
          </div>
        )}

        {step.fields.includes('height_cm') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
            <input
              type="number"
              value={formData.height_cm}
              onChange={(e) => updateFormData('height_cm', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              placeholder="165"
              required
            />
          </div>
        )}

        {step.fields.includes('weight_kg') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current weight (kg)</label>
            <input
              type="number"
              value={formData.weight_kg}
              onChange={(e) => updateFormData('weight_kg', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              placeholder="70"
              required
            />
          </div>
        )}

        {step.fields.includes('goal_loss_kg') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Weight loss goal (kg)</label>
            <input
              type="number"
              value={formData.goal_loss_kg}
              onChange={(e) => updateFormData('goal_loss_kg', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              placeholder="5"
              required
            />
          </div>
        )}

        {step.fields.includes('weeks_postpartum') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Postpartum time</label>
            <div className="space-y-2">
              {[
                { value: '0-6', label: '0-6 weeks' },
                { value: '7-12', label: '7-12 weeks' },
                { value: '13-24', label: '3-6 months' },
                { value: '24+', label: 'More than 6 months' }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateFormData('weeks_postpartum', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.weeks_postpartum === option.value
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('delivery_type') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Delivery type</label>
            <div className="space-y-2">
              {[
                { value: 'vaginal', label: 'Vaginal birth' },
                { value: 'cesarean', label: 'C-section' }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateFormData('delivery_type', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.delivery_type === option.value
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('breastfeeding') && (
          <div>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.breastfeeding}
                onChange={(e) => updateFormData('breastfeeding', e.target.checked)}
                className="w-5 h-5 text-rose-500 border-gray-300 rounded focus:ring-rose-500"
              />
              <span className="text-sm font-medium text-gray-700">
                I am breastfeeding
              </span>
            </label>
          </div>
        )}

        {step.fields.includes('diastasis') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Diastasis detected?</label>
            <p className="text-sm text-gray-600 mb-3">
              Separation of the abdominal muscles. If unsure, please seek medical evaluation.
            </p>
            <div className="space-y-2">
              {[
                { value: 'yes', label: 'Yes, confirmed' },
                { value: 'no', label: 'No' },
                { value: 'unsure', label: "I'm not sure / no evaluation" }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateFormData('diastasis', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.diastasis === option.value
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('pelvic_floor_symptoms') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Pelvic floor symptoms?
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Incontinence, pelvic heaviness, pain during intercourse. If yes, we will include specific exercises.
            </p>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.pelvic_floor_symptoms}
                onChange={(e) => updateFormData('pelvic_floor_symptoms', e.target.checked)}
                className="w-5 h-5 text-rose-500 border-gray-300 rounded focus:ring-rose-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Yes, I have symptoms
              </span>
            </label>
          </div>
        )}

        {step.fields.includes('level') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Current level</label>
            <div className="space-y-2">
              {[
                { value: 'beginner', label: 'Beginner - little or no exercise' },
                { value: 'intermediate', label: 'Intermediate - I exercise occasionally' }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateFormData('level', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.level === option.value
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('time_per_day_min') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Time available per day: {formData.time_per_day_min} min
            </label>
            <input
              type="range"
              min="7"
              max="15"
              step="1"
              value={formData.time_per_day_min}
              onChange={(e) => updateFormData('time_per_day_min', parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>7 min</span>
              <span>15 min</span>
            </div>
          </div>
        )}

        {step.fields.includes('equipment') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Available equipment</label>
            <div className="space-y-2">
              {[
                { value: 'none', label: 'None (bodyweight only)' },
                { value: 'miniband', label: 'Mini band' },
                { value: 'light_weights', label: 'Light dumbbells (1-3kg)' }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleArrayField('equipment', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.equipment.includes(option.value)
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('diet') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Diet style</label>
            <div className="space-y-2">
              {[
                { value: 'omnivore', label: 'Omnivore' },
                { value: 'vegetarian', label: 'Vegetarian' },
                { value: 'lactose_free', label: 'Lactose free' },
                { value: 'gluten_free', label: 'Gluten free' }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleArrayField('diet', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.diet.includes(option.value)
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('objectives') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Secondary goals</label>
            <div className="space-y-2">
              {[
                { value: 'energy', label: 'More energy' },
                { value: 'sleep', label: 'Better sleep' },
                { value: 'mood', label: 'Stable mood' },
                { value: 'posture', label: 'Improved posture' }
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleArrayField('objectives', option.value)}
                  className={`w-full p-3 border rounded-xl text-left transition-colors ${
                    formData.objectives.includes(option.value)
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.fields.includes('consents') && (
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <h4 className="font-semibold text-amber-800 mb-2">Important notice</h4>
                  <p className="text-amber-700 mb-2">
                    This app provides educational content on postpartum exercise and nutrition.
                    It does NOT replace medical or physiotherapy guidance.
                  </p>
                  <p className="text-amber-700">
                    If you have severe pain, abnormal bleeding, fever, dizziness, or other symptoms,
                    stop exercising and consult your doctor immediately.
                  </p>
                </div>
              </div>
            </div>
            
            <label className="flex items-start space-x-3">
              <input
                type="checkbox"
                checked={formData.consents.medical_disclaimer}
                onChange={(e) => updateFormData('consents', { medical_disclaimer: e.target.checked })}
                className="w-5 h-5 text-rose-500 border-gray-300 rounded focus:ring-rose-500 mt-1"
                required
              />
              <span className="text-sm text-gray-700">
                I have read and agree with the medical disclaimer. I understand I should consult
                healthcare professionals for guidance specific to my case.
              </span>
            </label>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {currentStep > 0 ? (
            <button onClick={handleBack} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="h-6 w-6 text-gray-600" />
            </button>
          ) : (
            <div className="w-10"></div>
          )}
          
          <div className="text-center">
            <p className="text-sm font-medium text-gray-900">
              {currentStep + 1} of {steps.length}
            </p>
            <div className="flex space-x-2 mt-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-2 rounded-full ${
                    index <= currentStep ? 'bg-rose-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {steps[currentStep].title}
          </h2>
          
          <div className="mt-6">
            {renderStepContent()}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-md mx-auto">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          <button
            onClick={handleNext}
            disabled={loading}
            className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span>
              {loading ? 'Creating profile...' : (currentStep < steps.length - 1 ? 'Continue' : 'Start challenge')}
            </span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};