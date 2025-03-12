
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Meal, MealType } from '@/types';
import { useMealContext } from '@/contexts/MealContext';
import { format } from 'date-fns';
import { Utensils, Trash2, Coffee, Salad, Pizza, Cherry } from 'lucide-react';
import { Button } from '../ui/button';

interface MealListProps {
  onSelectMeal: (meal: Meal) => void;
  searchTerm?: string;
}

const MealList: React.FC<MealListProps> = ({ onSelectMeal, searchTerm = '' }) => {
  const { todayMeals, removeMeal, selectedDate } = useMealContext();
  
  // Filter meals by search term
  const filteredMeals = todayMeals.filter(meal => 
    meal.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Group meals by type
  const mealsByType: Record<MealType, Meal[]> = {
    breakfast: filteredMeals.filter(meal => meal.type === 'breakfast'),
    lunch: filteredMeals.filter(meal => meal.type === 'lunch'),
    dinner: filteredMeals.filter(meal => meal.type === 'dinner'),
    snack: filteredMeals.filter(meal => meal.type === 'snack'),
  };
  
  // Format meal type title
  const formatTitle = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };
  
  // Get meal icon based on type
  const getMealIcon = (type: MealType) => {
    switch(type) {
      case 'breakfast':
        return <Coffee className="h-4 w-4 text-health-blue" />;
      case 'lunch':
        return <Salad className="h-4 w-4 text-health-green" />;
      case 'dinner':
        return <Pizza className="h-4 w-4 text-health-orange" />;
      case 'snack':
        return <Cherry className="h-4 w-4 text-health-red" />;
      default:
        return <Utensils className="h-4 w-4" />;
    }
  };

  // Animation delay calculator
  const getAnimationDelay = (index: number) => {
    return `${0.1 + (index * 0.05)}s`;
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Meals for {format(selectedDate, 'MMMM d, yyyy')}
        </h2>
      </div>
      
      {Object.keys(mealsByType).map((type, typeIndex) => (
        <div key={type} className="space-y-3 fade-in-up" style={{animationDelay: `${0.1 + (typeIndex * 0.1)}s`}}>
          <div className="flex items-center space-x-2">
            {getMealIcon(type as MealType)}
            <h3 className="font-medium">{formatTitle(type)}</h3>
          </div>
          
          <div className="grid gap-3">
            {mealsByType[type as MealType].length > 0 ? (
              mealsByType[type as MealType].map((meal, index) => (
                <Card 
                  key={meal.id} 
                  className="overflow-hidden hover:shadow-md transition-all duration-300 glassmorphism hover:bg-white/15 depth-2"
                  style={{animationDelay: getAnimationDelay(index)}}
                >
                  <CardContent className="p-0">
                    <div 
                      className="flex items-center justify-between p-4 cursor-pointer shimmer overflow-hidden"
                      onClick={() => onSelectMeal(meal)}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium text-lg">{meal.name}</span>
                        <div className="flex items-center mt-1 space-x-2">
                          <Badge variant="outline" className="text-xs glassmorphism bg-white/5">
                            {meal.nutrition.calories} cal
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            P: {meal.nutrition.protein}g • C: {meal.nutrition.carbs}g
                          </span>
                        </div>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeMeal(meal.id);
                        }}
                        className="text-red-500 hover:text-red-400 hover:bg-white/10 opacity-70 hover:opacity-100 transition-all rounded-full"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground italic glassmorphism rounded-lg p-6 depth-1">
                No {type} meals logged today
              </div>
            )}
          </div>
          
          <Separator className="bg-white/10" />
        </div>
      ))}
      
      {filteredMeals.length === 0 && (
        <div className="text-center py-8 text-muted-foreground glassmorphism rounded-lg p-8 depth-2 pulse-subtle">
          <p className="text-lg">No meals logged for today</p>
          <p className="text-sm mt-1">Add your first meal to get started</p>
        </div>
      )}
    </div>
  );
};

export default MealList;
