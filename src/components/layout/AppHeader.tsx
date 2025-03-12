
import React from 'react';
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';
import DateSelector from '@/components/common/DateSelector';
import SearchBar from '@/components/common/SearchBar';

interface AppHeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setIsAddMealOpen: (isOpen: boolean) => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ 
  searchTerm, 
  setSearchTerm, 
  setIsAddMealOpen 
}) => {
  return (
    <>
      <div className="text-center space-y-4 fade-in-up">
        <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-health-green to-health-light-brown">
          MealWellness Hub
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Track your meals, monitor nutrition, and get personalized health insights
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 fade-in-up glassmorphism p-4 rounded-lg" style={{animationDelay: "0.1s"}}>
        <DateSelector />
        
        <div className="flex items-center gap-3">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          
          <Button 
            onClick={() => setIsAddMealOpen(true)} 
            className="glassmorphism hover:bg-white/20 text-white flex items-center gap-2 rounded-full depth-2 pulse-subtle"
          >
            <Plus className="h-4 w-4" />
            Add Meal
          </Button>
        </div>
      </div>
    </>
  );
};

export default AppHeader;
