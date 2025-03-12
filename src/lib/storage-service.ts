
import { Meal, WaterIntake } from "@/types";

// LocalStorage keys
const MEALS_STORAGE_KEY = 'mealwellness_meals';
const WATER_STORAGE_KEY = 'mealwellness_water';

// Get all stored meals
export function getMeals(): Meal[] {
  try {
    const storedMeals = localStorage.getItem(MEALS_STORAGE_KEY);
    return storedMeals ? JSON.parse(storedMeals) : [];
  } catch (error) {
    console.error("Error retrieving meals from storage:", error);
    return [];
  }
}

// Save a new meal
export function saveMeal(meal: Meal): void {
  try {
    const currentMeals = getMeals();
    currentMeals.push(meal);
    localStorage.setItem(MEALS_STORAGE_KEY, JSON.stringify(currentMeals));
  } catch (error) {
    console.error("Error saving meal to storage:", error);
  }
}

// Delete a meal by ID
export function deleteMeal(mealId: string): void {
  try {
    const currentMeals = getMeals();
    const updatedMeals = currentMeals.filter(meal => meal.id !== mealId);
    localStorage.setItem(MEALS_STORAGE_KEY, JSON.stringify(updatedMeals));
  } catch (error) {
    console.error("Error deleting meal from storage:", error);
  }
}

// Update an existing meal
export function updateMeal(updatedMeal: Meal): void {
  try {
    const currentMeals = getMeals();
    const mealIndex = currentMeals.findIndex(meal => meal.id === updatedMeal.id);
    
    if (mealIndex !== -1) {
      currentMeals[mealIndex] = updatedMeal;
      localStorage.setItem(MEALS_STORAGE_KEY, JSON.stringify(currentMeals));
    }
  } catch (error) {
    console.error("Error updating meal in storage:", error);
  }
}

// Get water intake for a specific date
export function getWaterIntake(date: string): WaterIntake | null {
  try {
    const storedWaterIntakes = localStorage.getItem(WATER_STORAGE_KEY);
    const waterIntakes = storedWaterIntakes ? JSON.parse(storedWaterIntakes) : {};
    
    return waterIntakes[date] || null;
  } catch (error) {
    console.error("Error retrieving water intake from storage:", error);
    return null;
  }
}

// Save water intake for a specific date
export function saveWaterIntake(date: string, amount: number, goal: number = 2000): void {
  try {
    const storedWaterIntakes = localStorage.getItem(WATER_STORAGE_KEY);
    const waterIntakes = storedWaterIntakes ? JSON.parse(storedWaterIntakes) : {};
    
    waterIntakes[date] = { date, amount, goal };
    localStorage.setItem(WATER_STORAGE_KEY, JSON.stringify(waterIntakes));
  } catch (error) {
    console.error("Error saving water intake to storage:", error);
  }
}
