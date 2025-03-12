
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useMealContext } from '@/contexts/MealContext';
import { calculateDailyNutrition } from '@/lib/meal-utils';
import { BarChart, InfoIcon, Sparkles } from 'lucide-react';

const NutritionSummary: React.FC = () => {
  const { todayMeals } = useMealContext();
  
  const dailyNutrition = calculateDailyNutrition(todayMeals);
  
  // Sample recommended values (these would ideally come from user profile)
  const recommended = {
    calories: 2000,
    protein: 50,
    carbs: 275,
    fat: 55
  };
  
  // Calculate percentages of daily goals
  const percentages = {
    calories: Math.min(Math.round((dailyNutrition.calories / recommended.calories) * 100), 100),
    protein: Math.min(Math.round((dailyNutrition.protein / recommended.protein) * 100), 100),
    carbs: Math.min(Math.round((dailyNutrition.carbs / recommended.carbs) * 100), 100),
    fat: Math.min(Math.round(((dailyNutrition.fat || 0) / recommended.fat) * 100), 100)
  };
  
  return (
    <Card className="glassmorphism depth-3">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-white">
          <BarChart className="h-5 w-5 text-health-green floating-fast" />
          Daily Nutrition Summary
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {todayMeals.length === 0 ? (
          <div className="text-center py-6 text-white/70 italic">
            <p>No meals logged today to summarize</p>
          </div>
        ) : (
          <>
            {/* Calories */}
            <div className="space-y-2 fade-in-up">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white">Calories</span>
                <span className="text-sm text-white/70">
                  {dailyNutrition.calories} / {recommended.calories} kcal
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-health-green to-health-blue rounded-full transition-all duration-1000 relative shimmer"
                  style={{ width: `${percentages.calories}%` }}
                >
                  {percentages.calories >= 100 && (
                    <Sparkles className="absolute -right-2 -top-0.5 h-3 w-3 text-yellow-300 floating-fast" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Protein */}
            <div className="space-y-2 fade-in-up" style={{animationDelay: "0.1s"}}>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white">Protein</span>
                <span className="text-sm text-white/70">
                  {dailyNutrition.protein} / {recommended.protein} g
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-blue rounded-full transition-all duration-1000 relative shimmer"
                  style={{ width: `${percentages.protein}%` }}
                >
                  {percentages.protein >= 100 && (
                    <Sparkles className="absolute -right-2 -top-0.5 h-3 w-3 text-yellow-300 floating-fast" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Carbs */}
            <div className="space-y-2 fade-in-up" style={{animationDelay: "0.2s"}}>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white">Carbohydrates</span>
                <span className="text-sm text-white/70">
                  {dailyNutrition.carbs} / {recommended.carbs} g
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-orange rounded-full transition-all duration-1000 relative shimmer"
                  style={{ width: `${percentages.carbs}%` }}
                >
                  {percentages.carbs >= 100 && (
                    <Sparkles className="absolute -right-2 -top-0.5 h-3 w-3 text-yellow-300 floating-fast" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Fat */}
            <div className="space-y-2 fade-in-up" style={{animationDelay: "0.3s"}}>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white">Fat</span>
                <span className="text-sm text-white/70">
                  {dailyNutrition.fat || 0} / {recommended.fat} g
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-red rounded-full transition-all duration-1000 relative shimmer"
                  style={{ width: `${percentages.fat}%` }}
                >
                  {percentages.fat >= 100 && (
                    <Sparkles className="absolute -right-2 -top-0.5 h-3 w-3 text-yellow-300 floating-fast" />
                  )}
                </div>
              </div>
            </div>
            
            <Separator className="bg-white/10 my-2" />
            
            <div className="flex items-start gap-2 text-sm text-white/70 fade-in-up" style={{animationDelay: "0.4s"}}>
              <InfoIcon className="h-4 w-4 mt-0.5 floating-slow" />
              <p>
                These are based on general recommendations. For personalized nutrition advice, consult with a healthcare professional.
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default NutritionSummary;
