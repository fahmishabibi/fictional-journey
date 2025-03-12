
import React from 'react';
import Header from '@/components/layout/Header';
import MealForm from '@/components/meals/MealForm';
import { MealProvider } from '@/contexts/MealContext';

const AddMealPage = () => {
  return (
    <MealProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 container py-6 space-y-6 max-w-6xl pb-20 md:pb-6">
          <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Add New Meal</h1>
            <div className="glassmorphism p-6 rounded-lg">
              <MealForm 
                isOpen={true} 
                onClose={() => {}} 
                initialImage={null}
                embedded={true}
              />
            </div>
          </div>
        </main>
      </div>
    </MealProvider>
  );
};

export default AddMealPage;
