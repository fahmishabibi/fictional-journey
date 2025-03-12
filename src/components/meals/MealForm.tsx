
import React, { useState } from 'react';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerClose } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useMealContext } from '@/contexts/MealContext';
import { MealType } from '@/types';
import { X } from 'lucide-react';

interface MealFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialImage: string | null;
  embedded?: boolean;
}

const MealForm = ({ isOpen, onClose, initialImage, embedded = false }: MealFormProps) => {
  const { addMeal } = useMealContext();
  const [mealName, setMealName] = useState('');
  const [mealType, setMealType] = useState<MealType>('breakfast');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mealName.trim()) {
      addMeal(mealName, mealType as MealType);
      setMealName('');
      
      if (!embedded) {
        onClose();
      }
    }
  };

  const FormContent = () => (
    <form onSubmit={handleSubmit} className="space-y-6">
      {initialImage && (
        <div className="rounded-lg overflow-hidden aspect-video bg-amber-800/30">
          <img 
            src={initialImage} 
            alt="Meal preview" 
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="meal-name">Meal Name</Label>
          <Input
            id="meal-name"
            placeholder="What did you eat?"
            value={mealName}
            onChange={(e) => setMealName(e.target.value)}
            className="mt-1"
          />
        </div>
        
        <div>
          <Label>Meal Type</Label>
          <Tabs defaultValue={mealType} className="mt-1" onValueChange={(value) => setMealType(value as MealType)}>
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
              <TabsTrigger value="lunch">Lunch</TabsTrigger>
              <TabsTrigger value="dinner">Dinner</TabsTrigger>
              <TabsTrigger value="snack">Snack</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      
      <Button type="submit" className="w-full">
        Add Meal
      </Button>
    </form>
  );
  
  if (embedded) {
    return <FormContent />;
  }
  
  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader>
          <DrawerTitle>Add New Meal</DrawerTitle>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-4" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="p-4 pb-8">
          <FormContent />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default MealForm;
