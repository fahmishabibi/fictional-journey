
import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import MealForm from '@/components/meals/MealForm';
import WaterTracker from '@/components/water/WaterTracker';
import NutritionSummary from '@/components/nutrition/NutritionSummary';
import { MealProvider } from '@/contexts/MealContext';
import { Meal } from '@/types';
import AppHeader from '@/components/layout/AppHeader';
import ImageCapture from '@/components/photo/ImageCapture';
import ImagePreview from '@/components/photo/ImagePreview';
import MealDisplay from '@/components/meals/MealDisplay';
import HealthInsights from '@/components/health/HealthInsights';

const Index = () => {
  const [isAddMealOpen, setIsAddMealOpen] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPhotoMode, setIsPhotoMode] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  
  return (
    <MealProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 container py-10 space-y-8 max-w-6xl pb-20 md:pb-10">
          <AppHeader 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            setIsAddMealOpen={setIsAddMealOpen}
          />

          <ImageCapture
            setIsPhotoMode={setIsPhotoMode}
            handleFileChange={handleFileChange}
          />
          
          <ImagePreview
            previewUrl={previewUrl}
            setPreviewUrl={setPreviewUrl}
            setImageFile={setImageFile}
            setIsAddMealOpen={setIsAddMealOpen}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8 fade-in-up" style={{animationDelay: "0.2s"}}>
              <MealDisplay 
                selectedMeal={selectedMeal} 
                setSelectedMeal={setSelectedMeal}
                searchTerm={searchTerm}
              />
            </div>
            
            <div className="space-y-8 fade-in-up" style={{animationDelay: "0.3s"}}>
              <WaterTracker />
              <NutritionSummary />
              <HealthInsights />
            </div>
          </div>
        </main>
        
        <MealForm 
          isOpen={isAddMealOpen} 
          onClose={() => setIsAddMealOpen(false)} 
          initialImage={imageFile ? previewUrl : null}
        />
      </div>
    </MealProvider>
  );
};

export default Index;
