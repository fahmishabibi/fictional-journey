
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat?: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

export interface HealthInsight {
  benefits: string[];
  warnings: string[];
  recommendations: string[];
}

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  date: string; // ISO string
  nutrition: NutritionInfo;
  insights: HealthInsight;
  description?: string;
  imageUrl?: string;
}

export interface DailyNutrition {
  date: string;
  total: NutritionInfo;
  meals: Meal[];
}

export interface WaterIntake {
  date: string;
  amount: number; // in ml
  goal: number; // in ml
}
