
import React from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MealList from '@/components/meals/MealList';
import MealDetail from '@/components/meals/MealDetail';
import { Meal } from '@/types';

interface MealDisplayProps {
  selectedMeal: Meal | null;
  setSelectedMeal: (meal: Meal | null) => void;
  searchTerm: string;
}

const MealDisplay: React.FC<MealDisplayProps> = ({ 
  selectedMeal, 
  setSelectedMeal, 
  searchTerm 
}) => {
  if (selectedMeal) {
    return (
      <div className="space-y-4">
        <Button 
          variant="ghost" 
          onClick={() => setSelectedMeal(null)}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to meal list
        </Button>
        <MealDetail meal={selectedMeal} />
      </div>
    );
  }

  return (
    <Tabs defaultValue="meal-list" className="w-full">
      <TabsList className="glassmorphism mb-4">
        <TabsTrigger value="meal-list">Meal List</TabsTrigger>
        <TabsTrigger value="calendar-view">Calendar View</TabsTrigger>
        <TabsTrigger value="weekly-report">Weekly Report</TabsTrigger>
      </TabsList>
      
      <TabsContent value="meal-list">
        <MealList onSelectMeal={setSelectedMeal} searchTerm={searchTerm} />
      </TabsContent>
      
      <TabsContent value="calendar-view">
        <div className="glassmorphism p-6 rounded-lg">
          <h3 className="text-xl font-medium mb-4">Calendar View</h3>
          <p className="text-muted-foreground mb-4">
            View your meals organized by date. Click on a day to see detailed information.
          </p>
          <div className="flex justify-end">
            <Button>
              Export as PDF
            </Button>
          </div>
        </div>
      </TabsContent>
      
      <TabsContent value="weekly-report">
        <div className="glassmorphism p-6 rounded-lg">
          <h3 className="text-xl font-medium mb-4">Weekly Nutrition Report</h3>
          <p className="text-muted-foreground mb-4">
            Summary of your nutritional intake for the week with expert recommendations.
          </p>
          <div className="mt-6 space-y-4">
            <h4 className="font-medium text-health-light-brown">Expert Medical Insights:</h4>
            <p className="text-sm glassmorphism p-3 rounded-lg">
              Medical insights from doctors and hospitals will be displayed here based on your weekly consumption patterns.
            </p>
            
            <h4 className="font-medium text-health-light-brown">Nutritional Balance:</h4>
            <p className="text-sm glassmorphism p-3 rounded-lg">
              Analysis of your protein, carbohydrate, and fat intake throughout the week with recommendations for adjustments.
            </p>
            
            <h4 className="font-medium text-health-light-brown">Health Recommendations:</h4>
            <p className="text-sm glassmorphism p-3 rounded-lg">
              Personalized health recommendations based on your eating habits and nutritional needs.
            </p>
          </div>
          <div className="flex justify-end mt-6">
            <Button>
              Download as PDF
            </Button>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default MealDisplay;
