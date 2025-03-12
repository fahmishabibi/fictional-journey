
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Meal } from '@/types';
import { Heart, AlertTriangle, AlertCircle, Check, Sparkles } from 'lucide-react';

interface MealDetailProps {
  meal: Meal | null;
}

const MealDetail: React.FC<MealDetailProps> = ({ meal }) => {
  if (!meal) {
    return null;
  }
  
  return (
    <Card className="w-full glassmorphism depth-3 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/20 to-transparent backdrop-blur-md">
        <CardTitle className="text-2xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
          {meal.name}
        </CardTitle>
        <CardDescription className="text-white/70">
          {meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6 p-6">
        {/* Nutrition Information */}
        <div className="space-y-4 fade-in-up">
          <h3 className="font-semibold flex items-center gap-2 text-white/90">
            <AlertCircle className="h-4 w-4 text-health-blue" />
            Nutrition Information
          </h3>
          
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="flex flex-col items-center justify-center p-3 glassmorphism rounded-lg depth-1 pulse-subtle">
              <span className="text-sm text-white/60">Calories</span>
              <span className="text-2xl font-bold text-white">{meal.nutrition.calories}</span>
            </div>
            
            <div className="flex flex-col items-center justify-center p-3 glassmorphism rounded-lg depth-1 pulse-subtle" style={{animationDelay: "0.2s"}}>
              <span className="text-sm text-white/60">Protein</span>
              <span className="text-2xl font-bold text-white">{meal.nutrition.protein}g</span>
            </div>
            
            <div className="flex flex-col items-center justify-center p-3 glassmorphism rounded-lg depth-1 pulse-subtle" style={{animationDelay: "0.4s"}}>
              <span className="text-sm text-white/60">Carbs</span>
              <span className="text-2xl font-bold text-white">{meal.nutrition.carbs}g</span>
            </div>
            
            {meal.nutrition.fat !== undefined && (
              <div className="flex flex-col items-center justify-center p-3 glassmorphism rounded-lg depth-1 pulse-subtle" style={{animationDelay: "0.6s"}}>
                <span className="text-sm text-white/60">Fat</span>
                <span className="text-2xl font-bold text-white">{meal.nutrition.fat}g</span>
              </div>
            )}
            
            {meal.nutrition.fiber !== undefined && (
              <div className="flex flex-col items-center justify-center p-3 glassmorphism rounded-lg depth-1 pulse-subtle" style={{animationDelay: "0.8s"}}>
                <span className="text-sm text-white/60">Fiber</span>
                <span className="text-2xl font-bold text-white">{meal.nutrition.fiber}g</span>
              </div>
            )}
            
            {meal.nutrition.sugar !== undefined && (
              <div className="flex flex-col items-center justify-center p-3 glassmorphism rounded-lg depth-1 pulse-subtle" style={{animationDelay: "1s"}}>
                <span className="text-sm text-white/60">Sugar</span>
                <span className="text-2xl font-bold text-white">{meal.nutrition.sugar}g</span>
              </div>
            )}
          </div>
        </div>
        
        <Separator className="bg-white/10" />
        
        {/* Health Benefits */}
        <div className="space-y-4 fade-in-up" style={{animationDelay: "0.2s"}}>
          <h3 className="font-semibold flex items-center gap-2 text-white/90">
            <Heart className="h-4 w-4 text-health-green" />
            Health Benefits
          </h3>
          
          <ul className="space-y-3">
            {meal.insights.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3 glassmorphism p-3 rounded-lg depth-1 transition-all duration-300 hover:depth-2" style={{animationDelay: `${0.1 + (index * 0.1)}s`}}>
                <Sparkles className="h-5 w-5 text-health-green mt-0.5 floating-fast" />
                <span className="text-white/80">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <Separator className="bg-white/10" />
        
        {/* Warnings */}
        <div className="space-y-4 fade-in-up" style={{animationDelay: "0.3s"}}>
          <h3 className="font-semibold flex items-center gap-2 text-white/90">
            <AlertTriangle className="h-4 w-4 text-health-orange" />
            Health Considerations
          </h3>
          
          <ul className="space-y-3">
            {meal.insights.warnings.map((warning, index) => (
              <li key={index} className="flex items-start gap-3 glassmorphism p-3 rounded-lg depth-1 transition-all duration-300 hover:depth-2" style={{animationDelay: `${0.1 + (index * 0.1)}s`}}>
                <AlertTriangle className="h-5 w-5 text-health-orange mt-0.5 floating-fast" />
                <span className="text-white/80">{warning}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <Separator className="bg-white/10" />
        
        {/* Recommendations */}
        <div className="space-y-4 fade-in-up" style={{animationDelay: "0.4s"}}>
          <h3 className="font-semibold flex items-center gap-2 text-white/90">
            <Check className="h-4 w-4 text-health-blue" />
            Expert Recommendations
          </h3>
          
          <ul className="space-y-3">
            {meal.insights.recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start gap-3 glassmorphism p-3 rounded-lg depth-1 transition-all duration-300 hover:depth-2" style={{animationDelay: `${0.1 + (index * 0.1)}s`}}>
                <Check className="h-5 w-5 text-health-blue mt-0.5 floating-fast" />
                <span className="text-white/80">{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default MealDetail;
