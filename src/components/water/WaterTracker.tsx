
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useMealContext } from '@/contexts/MealContext';
import { Droplet, Plus, Minus, Sparkles } from 'lucide-react';

const WaterTracker: React.FC = () => {
  const { waterIntake, updateWaterIntake } = useMealContext();
  
  if (!waterIntake) {
    return null;
  }
  
  const percentage = Math.min(Math.round((waterIntake.amount / waterIntake.goal) * 100), 100);
  const remaining = Math.max(waterIntake.goal - waterIntake.amount, 0);
  
  const handleAddWater = (amount: number) => {
    updateWaterIntake(amount);
  };

  // Wave animation
  const wave = (
    <div className="absolute inset-x-0 bottom-0 h-full overflow-hidden rounded-lg" style={{ height: `${percentage}%`, maxHeight: "100%", transition: "height 1s ease-in-out" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-blue-300/30 to-blue-500/50" />
      <div 
        className="absolute inset-x-0 bottom-0 h-[200%] w-[200%] -translate-x-1/4" 
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 88.7'%3E%3Cpath d='M800 56.9c-155.5 0-204.9-50-405.5-49.9-200 0-250 49.9-394.5 49.9v31.8h800v-31.8z' fill='%23ffffff33'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat-x",
          animation: "wave 15s linear infinite",
          animationDelay: "-5s",
        }}
      />
      <div 
        className="absolute inset-x-0 bottom-0 h-[200%] w-[200%] -translate-x-1/2" 
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 88.7'%3E%3Cpath d='M800 56.9c-155.5 0-204.9-50-405.5-49.9-200 0-250 49.9-394.5 49.9v31.8h800v-31.8z' fill='%23ffffff22'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat-x",
          animation: "wave 20s linear infinite",
        }}
      />
      <style>{`
        @keyframes wave {
          0% {
            transform: translateX(0) translateZ(0) scaleY(1);
          }
          50% {
            transform: translateX(-25%) translateZ(0) scaleY(0.8);
          }
          100% {
            transform: translateX(-50%) translateZ(0) scaleY(1);
          }
        }
      `}</style>
    </div>
  );
  
  return (
    <Card className="glassmorphism overflow-hidden depth-3 relative">
      <CardHeader className="pb-2 relative z-10 backdrop-blur-sm">
        <CardTitle className="text-lg flex items-center gap-2 text-white">
          <Droplet className="h-5 w-5 text-health-blue floating-fast" />
          Water Intake
        </CardTitle>
        <CardDescription className="text-white/70">
          Track your daily hydration
        </CardDescription>
      </CardHeader>
      
      {wave}
      
      <CardContent className="space-y-6 relative z-10 backdrop-blur-sm">
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-white">
            <span>{waterIntake.amount}ml</span>
            <span>{waterIntake.goal}ml</span>
          </div>
          <Progress value={percentage} className="h-2 bg-white/20" />
        </div>
        
        <div className="text-center text-sm text-white/80">
          {remaining > 0 ? (
            <p>{remaining}ml remaining to reach your goal</p>
          ) : (
            <p className="flex items-center justify-center gap-1">
              <Sparkles className="h-4 w-4 text-yellow-300 floating-fast" />
              Congratulations! You've reached your water goal
              <Sparkles className="h-4 w-4 text-yellow-300 floating-fast" />
            </p>
          )}
        </div>
        
        <div className="flex justify-center space-x-3 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-1 glassmorphism hover:bg-white/20 text-white border-white/20 group transition-all duration-300 depth-1 hover:depth-2"
            onClick={() => handleAddWater(250)}
          >
            <Plus className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>250ml</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-1 glassmorphism hover:bg-white/20 text-white border-white/20 group transition-all duration-300 depth-1 hover:depth-2"
            onClick={() => handleAddWater(500)}
          >
            <Plus className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>500ml</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-1 glassmorphism hover:bg-white/20 text-white border-white/20 group transition-all duration-300 depth-1 hover:depth-2"
            onClick={() => handleAddWater(-250)}
          >
            <Minus className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>250ml</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default WaterTracker;
