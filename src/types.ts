export interface User {
  id: string;
  name: string;
  email: string;
  pets: Pet[];
  subscription?: Subscription;
  createdAt: Date;
}

export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'other';
  breed: string;
  age: number;
  imageUrl?: string;
  behaviorProfile?: BehaviorProfile;
  trainingPlan?: TrainingPlan;
  progressData?: ProgressData;
}

export interface BehaviorProfile {
  id: string;
  petId: string;
  assessmentDate: Date;
  personality: {
    energy: number;
    sociability: number;
    trainability: number;
    anxiety: number;
    aggression: number;
  };
  challenges: string[];
  strengths: string[];
  recommendations: string[];
  reportUrl?: string;
}

export interface TrainingPlan {
  id: string;
  petId: string;
  duration: number; // days
  dailyExercises: DailyExercise[];
  milestones: Milestone[];
  createdAt: Date;
}

export interface DailyExercise {
  day: number;
  title: string;
  description: string;
  duration: number; // minutes
  difficulty: 'easy' | 'medium' | 'hard';
  completed?: boolean;
  completedAt?: Date;
  exercises?: string[]; // List of specific exercises for the day
}

export interface Milestone {
  week: number;
  title: string;
  description: string;
  achieved?: boolean;
  achievedAt?: Date;
}

export interface ProgressData {
  weeklyProgress: number[];
  currentStreak: number;
  totalExercisesCompleted: number;
  improvementAreas: string[];
  nextGoals: string[];
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'monthly' | 'yearly';
  status: 'active' | 'cancelled' | 'expired';
  currentPeriodEnd: Date;
  priceId: string;
}

export interface AssessmentResponse {
  questionId: string;
  question: string;
  answer: string | number;
  category: 'behavior' | 'health' | 'environment' | 'training';
}