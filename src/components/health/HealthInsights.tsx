
import React, { useState } from 'react';
import { Leaf, Heart, AlertTriangle, Bell, Plus, Minus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const HealthInsights: React.FC = () => {
  const { toast } = useToast();
  const [expanded, setExpanded] = useState(false);
  
  const showMoreInsights = () => {
    toast({
      title: "Health Tip",
      description: "Eating meals at consistent times each day helps regulate your metabolism and energy levels.",
      duration: 5000,
    });
    setExpanded(!expanded);
  };

  return (
    <div className="glassmorphism rounded-lg p-4 animate-float-vertical">
      <h3 className="text-lg font-medium mb-3 text-health-light-brown flex items-center gap-2">
        <Heart className="h-4 w-4 text-health-red icon-bounce" />
        Health Insights
      </h3>
      <div className="space-y-3">
        <p className="text-sm">
          <span className="font-medium">Doctor's Note:</span> Regular meal tracking helps maintain balanced nutrition and can prevent various health issues.
        </p>
        <p className="text-sm">
          <span className="font-medium">Hospital Research:</span> Studies show that consistent meal logging improves dietary choices and supports weight management goals.
        </p>
        
        {expanded && (
          <>
            <p className="text-sm">
              <span className="font-medium">Nutritionist Recommendation:</span> Try to include protein with each meal to help maintain stable blood sugar levels.
            </p>
            <p className="text-sm">
              <span className="font-medium">Health Trend:</span> Your meal consistency has improved by 15% this week compared to last week.
            </p>
          </>
        )}
        
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full text-xs mt-1" 
          onClick={showMoreInsights}
        >
          {expanded ? (
            <span className="flex items-center gap-1">
              <Minus className="h-3 w-3" /> Show Less
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Plus className="h-3 w-3" /> Show More
            </span>
          )}
        </Button>
        
        <div className="mt-4 border-t border-white/10 pt-3">
          <h4 className="text-sm font-medium flex items-center gap-2 mb-2">
            <Bell className="h-3.5 w-3.5 text-amber-400" />
            Active Reminders
          </h4>
          <ul className="text-xs space-y-1">
            <li className="flex items-center gap-1.5">
              <Leaf className="h-3 w-3 text-health-green" />
              Increase vegetable intake this week
            </li>
            <li className="flex items-center gap-1.5">
              <AlertTriangle className="h-3 w-3 text-amber-400" />
              Track your water consumption daily
            </li>
            <li className="flex items-center gap-1.5">
              <Heart className="h-3 w-3 text-health-red" />
              Schedule your monthly nutrition review
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HealthInsights;
