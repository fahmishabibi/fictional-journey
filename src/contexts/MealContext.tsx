
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Meal, MealType, WaterIntake } from '@/types';
import { getMeals, saveMeal, deleteMeal, getWaterIntake, saveWaterIntake } from '@/lib/storage-service';
import { createMeal, getMealsForDate } from '@/lib/meal-utils';
import { useToast } from '@/components/ui/use-toast';

interface MealContextType {
  meals: Meal[];
  todayMeals: Meal[];
  waterIntake: WaterIntake | null;
  addMeal: (name: string, type: MealType) => void;
  removeMeal: (id: string) => void;
  updateWaterIntake: (amount: number) => void;
  selectedDate: Date;
  setSelectedDate: React.Dispatch<React.SetStateAction<Date>>;
}

const MealContext = createContext<MealContextType | undefined>(undefined);

export const MealProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useToast();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [waterIntake, setWaterIntake] = useState<WaterIntake | null>(null);
  
  // Filter today's meals based on selected date
  const todayMeals = getMealsForDate(meals, selectedDate);
  
  // Load meals from storage on mount
  useEffect(() => {
    const storedMeals = getMeals();
    setMeals(storedMeals);
  }, []);
  
  // Load water intake whenever selected date changes
  useEffect(() => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    const intake = getWaterIntake(dateStr);
    
    if (intake) {
      setWaterIntake(intake);
    } else {
      // Initialize water intake for this date
      setWaterIntake({
        date: dateStr,
        amount: 0,
        goal: 2000 // default 2 liters
      });
    }
  }, [selectedDate]);
  
  // Add a new meal
  const addMeal = (name: string, type: MealType) => {
    const newMeal = createMeal(name, type, selectedDate);
    saveMeal(newMeal);
    setMeals([...meals, newMeal]);
    
    toast({
      title: "Meal added",
      description: `${name} added to your ${type}`,
    });
  };
  
  // Remove a meal
  const removeMeal = (id: string) => {
    deleteMeal(id);
    setMeals(meals.filter(meal => meal.id !== id));
    
    toast({
      title: "Meal removed",
      description: "The meal has been removed from your log",
    });
  };
  
  // Update water intake
  const updateWaterIntake = (amount: number) => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    const newAmount = (waterIntake?.amount || 0) + amount;
    
    saveWaterIntake(dateStr, newAmount);
    setWaterIntake({
      date: dateStr,
      amount: newAmount,
      goal: waterIntake?.goal || 2000
    });
    
    if (amount > 0) {
      toast({
        title: "Water intake updated",
        description: `Added ${amount}ml of water`,
      });
    }
  };
  
  return (
    <MealContext.Provider
      value={{
        meals,
        todayMeals,
        waterIntake,
        addMeal,
        removeMeal,
        updateWaterIntake,
        selectedDate,
        setSelectedDate,
      }}
    >
      {children}
    </MealContext.Provider>
  );
};

export const useMealContext = () => {
  const context = useContext(MealContext);
  if (context === undefined) {
    throw new Error('useMealContext must be used within a MealProvider');
  }
  return context;
};
