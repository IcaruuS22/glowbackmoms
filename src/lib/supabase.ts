import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || document.querySelector('meta[name="supabase-url"]')?.getAttribute('content') || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || document.querySelector('meta[name="supabase-anon-key"]')?.getAttribute('content') || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface UserProfile {
  id: string;
  name: string;
  height_cm: number;
  weight_kg: number;
  goal_loss_kg: number;
  weeks_postpartum: string;
  delivery_type: string;
  breastfeeding: boolean;
  diastasis: string;
  pelvic_floor_symptoms: boolean;
  level: string;
  time_per_day_min: number;
  equipment: string[];
  diet: string[];
  objectives: string[];
  medical_disclaimer_accepted: boolean;
  created_at: string;
  updated_at: string;
}

export interface DailyProgress {
  id: string;
  user_id: string;
  day: number;
  mindset_completed: boolean;
  workout_completed: boolean;
  mindset_reflection?: string;
  completed_date: string;
  created_at: string;
  updated_at: string;
}

export interface WeightHistory {
  id: string;
  user_id: string;
  weight_kg: number;
  recorded_date: string;
  created_at: string;
}

export interface WaterIntake {
  id: string;
  user_id: string;
  intake_liters: number;
  intake_date: string;
  created_at: string;
  updated_at: string;
}

export interface ProgressPhoto {
  id: string;
  user_id: string;
  photo_url: string;
  photo_type: string;
  taken_date: string;
  created_at: string;
}

export interface CompletedTip {
  id: string;
  user_id: string;
  tip_id: string;
  completed_date: string;
  created_at: string;
}

// Novos tipos para dados personalizados
export interface PersonalizedExercise {
  id: string;
  user_id: string;
  week: number;
  day: number;
  exercise_name: string;
  description?: string;
  instructions?: string;
  duration_minutes?: number;
  sets?: number;
  reps?: string;
  difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
  equipment_needed?: string[];
  muscle_groups?: string[];
  video_url?: string;
  image_url?: string;
  is_completed: boolean;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PersonalizedMeal {
  id: string;
  user_id: string;
  week: number;
  day: number;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  meal_name: string;
  description?: string;
  ingredients: string[];
  instructions?: string;
  prep_time_minutes?: number;
  cook_time_minutes?: number;
  servings: number;
  calories_per_serving?: number;
  protein_g?: number;
  carbs_g?: number;
  fat_g?: number;
  fiber_g?: number;
  sugar_g?: number;
  sodium_mg?: number;
  dietary_restrictions?: string[];
  allergens?: string[];
  image_url?: string;
  video_url?: string;
  is_completed: boolean;
  completed_at?: string;
  rating?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface ShoppingList {
  id: string;
  user_id: string;
  week: number;
  list_name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ShoppingListItem {
  id: string;
  shopping_list_id: string;
  ingredient_name: string;
  quantity?: number;
  unit?: string;
  category?: string;
  is_purchased: boolean;
  purchased_at?: string;
  estimated_price?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface WebhookLog {
  id: string;
  user_id: string;
  webhook_type: 'user_created' | 'weekly_progress';
  webhook_url: string;
  payload: any;
  response_status?: number;
  response_body?: string;
  error_message?: string;
  sent_at: string;
  created_at: string;
}