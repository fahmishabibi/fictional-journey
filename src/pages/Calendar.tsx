
import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { MealProvider, useMealContext } from '@/contexts/MealContext';
import { getMealsForDate } from '@/lib/meal-utils';
import { format } from 'date-fns';
import { Meal } from '@/types';

const CalendarView = () => {
  const { meals, setSelectedDate } = useMealContext();
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date());
  
  // Function to check if a date has meals
  const hasMeals = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return meals.some(meal => meal.date.split('T')[0] === dateStr);
  };
  
  // Handle date selection
  const handleSelect = (date: Date | undefined) => {
    if (date) {
      setCalendarDate(date);
      setSelectedDate(date);
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Meal Calendar</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-4">
              <Calendar
                mode="single"
                selected={calendarDate}
                onSelect={handleSelect}
                className="pointer-events-auto"
                modifiers={{
                  hasMeals: (date) => hasMeals(date),
                }}
                modifiersClassNames={{
                  hasMeals: "bg-health-green/20 font-bold",
                }}
              />
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardContent className="p-4">
              <h2 className="font-semibold mb-3">
                {calendarDate && format(calendarDate, 'MMMM d, yyyy')}
              </h2>
              
              <Separator className="my-2" />
              
              <MealSummary date={calendarDate || new Date()} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const MealSummary: React.FC<{ date: Date }> = ({ date }) => {
  const { meals } = useMealContext();
  
  const dayMeals = getMealsForDate(meals, date);
  
  if (dayMeals.length === 0) {
    return (
      <div className="text-center py-4 text-muted-foreground italic">
        No meals logged for this day
      </div>
    );
  }
  
  // Group by meal type
  const mealsByType: Record<string, Meal[]> = {
    breakfast: dayMeals.filter(meal => meal.type === 'breakfast'),
    lunch: dayMeals.filter(meal => meal.type === 'lunch'),
    dinner: dayMeals.filter(meal => meal.type === 'dinner'),
    snack: dayMeals.filter(meal => meal.type === 'snack'),
  };
  
  return (
    <div className="space-y-4">
      {Object.entries(mealsByType).map(([type, meals]) => (
        meals.length > 0 && (
          <div key={type} className="space-y-2">
            <h3 className="text-sm font-medium">{type.charAt(0).toUpperCase() + type.slice(1)}</h3>
            <ul className="space-y-1">
              {meals.map(meal => (
                <li key={meal.id} className="text-sm">
                  <span>{meal.name}</span>
                  <span className="text-muted-foreground ml-2">
                    ({meal.nutrition.calories} cal)
                  </span>
                </li>
              ))}
            </ul>
            
            <Separator className="my-2" />
          </div>
        )
      ))}
      
      <div className="text-sm">
        <span className="font-medium">Total calories:</span>
        <span className="ml-2">
          {dayMeals.reduce((sum, meal) => sum + meal.nutrition.calories, 0)} cal
        </span>
      </div>
      
      <Button variant="link" size="sm" className="px-0">
        View detailed report
      </Button>
    </div>
  );
};

const CalendarPage = () => {
  return (
    <MealProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 container py-6 space-y-6 max-w-6xl pb-20 md:pb-6">
          <CalendarView />
        </main>
      </div>
    </MealProvider>
  );
};

export default CalendarPage;
