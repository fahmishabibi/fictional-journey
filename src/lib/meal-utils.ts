
import { Meal, MealType, NutritionInfo, HealthInsight } from "@/types";
import { v4 as uuidv4 } from "uuid";

// Mock nutrition data generator based on meal name
export function generateMockNutrition(mealName: string): NutritionInfo {
  const nameLower = mealName.toLowerCase();
  
  // Base values
  let calories = Math.floor(Math.random() * 300) + 100;
  let protein = Math.floor(Math.random() * 15) + 2;
  let carbs = Math.floor(Math.random() * 30) + 5;
  let fat = Math.floor(Math.random() * 15) + 2;
  
  // Adjust based on common food categories
  if (nameLower.includes("salad") || nameLower.includes("vegetable")) {
    calories = Math.floor(Math.random() * 150) + 50;
    protein = Math.floor(Math.random() * 5) + 1;
    carbs = Math.floor(Math.random() * 10) + 5;
    fat = Math.floor(Math.random() * 5) + 1;
  } else if (nameLower.includes("meat") || nameLower.includes("chicken") || nameLower.includes("fish")) {
    calories = Math.floor(Math.random() * 200) + 150;
    protein = Math.floor(Math.random() * 15) + 20;
    carbs = Math.floor(Math.random() * 5) + 0;
    fat = Math.floor(Math.random() * 10) + 5;
  } else if (nameLower.includes("rice") || nameLower.includes("pasta") || nameLower.includes("bread")) {
    calories = Math.floor(Math.random() * 150) + 150;
    protein = Math.floor(Math.random() * 5) + 3;
    carbs = Math.floor(Math.random() * 20) + 30;
    fat = Math.floor(Math.random() * 3) + 1;
  } else if (nameLower.includes("fruit") || nameLower.includes("apple") || nameLower.includes("banana")) {
    calories = Math.floor(Math.random() * 100) + 50;
    protein = Math.floor(Math.random() * 2) + 1;
    carbs = Math.floor(Math.random() * 15) + 10;
    fat = Math.floor(Math.random() * 1) + 0;
  }
  
  return {
    calories,
    protein,
    carbs,
    fat,
    fiber: Math.floor(Math.random() * 5) + 1,
    sugar: Math.floor(Math.random() * 10) + 1,
    sodium: Math.floor(Math.random() * 300) + 10,
  };
}

// Mock health insights generator based on meal name
export function generateMockInsights(mealName: string): HealthInsight {
  const nameLower = mealName.toLowerCase();
  const insights: HealthInsight = {
    benefits: [],
    warnings: [],
    recommendations: []
  };
  
  // Generate benefits based on food category
  if (nameLower.includes("vegetable") || nameLower.includes("salad")) {
    insights.benefits = [
      "Rich in essential vitamins and minerals",
      "High in dietary fiber to support digestive health",
      "Low in calories, supporting weight management"
    ];
  } else if (nameLower.includes("fruit") || nameLower.includes("apple") || nameLower.includes("banana")) {
    insights.benefits = [
      "Contains natural antioxidants to fight free radicals",
      "Provides quick energy from natural sugars",
      "Good source of dietary fiber"
    ];
  } else if (nameLower.includes("fish") || nameLower.includes("salmon")) {
    insights.benefits = [
      "Rich in omega-3 fatty acids for heart health",
      "Excellent source of lean protein",
      "Contains vitamin D for bone health"
    ];
  } else if (nameLower.includes("chicken") || nameLower.includes("turkey")) {
    insights.benefits = [
      "High-quality lean protein source",
      "Contains B vitamins for energy production",
      "Lower in saturated fat than red meats"
    ];
  } else if (nameLower.includes("nuts") || nameLower.includes("seeds")) {
    insights.benefits = [
      "Good source of healthy fats and plant protein",
      "Rich in minerals like magnesium and zinc",
      "May help reduce cholesterol levels"
    ];
  } else {
    insights.benefits = [
      "Provides energy to fuel your day",
      "Contains various nutrients for overall health",
      "Part of a balanced diet when consumed in moderation"
    ];
  }
  
  // Generate general warnings
  insights.warnings = [
    "Consume in moderation as part of a balanced diet",
    "Consider portion size for optimal health benefits",
    "Individual nutritional needs may vary based on health status"
  ];
  
  // Generate general recommendations
  insights.recommendations = [
    "Pair with plenty of vegetables for a balanced meal",
    "Stay hydrated throughout the day with water",
    "Consider your daily nutritional goals when planning meals",
    "Include a variety of food groups in your daily diet"
  ];
  
  return insights;
}

// Create a new meal with generated mock data
export function createMeal(name: string, type: MealType, date: Date = new Date()): Meal {
  const nutrition = generateMockNutrition(name);
  const insights = generateMockInsights(name);
  
  return {
    id: uuidv4(),
    name,
    type,
    date: date.toISOString(),
    nutrition,
    insights,
    description: `${name} - a healthy addition to your ${type}.`
  };
}

// Calculate total daily nutrition from meals
export function calculateDailyNutrition(meals: Meal[]): NutritionInfo {
  return meals.reduce((total, meal) => {
    return {
      calories: total.calories + (meal.nutrition.calories || 0),
      protein: total.protein + (meal.nutrition.protein || 0),
      carbs: total.carbs + (meal.nutrition.carbs || 0),
      fat: (total.fat || 0) + (meal.nutrition.fat || 0),
      fiber: (total.fiber || 0) + (meal.nutrition.fiber || 0),
      sugar: (total.sugar || 0) + (meal.nutrition.sugar || 0),
      sodium: (total.sodium || 0) + (meal.nutrition.sodium || 0)
    };
  }, {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0
  });
}

// Get meals for a specific date
export function getMealsForDate(meals: Meal[], date: Date): Meal[] {
  const dateStr = date.toISOString().split('T')[0];
  
  return meals.filter(meal => {
    const mealDate = meal.date.split('T')[0];
    return mealDate === dateStr;
  });
}
