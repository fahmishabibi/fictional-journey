
import React from "react";
import { Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

interface ActionItemProps {
  name: string;
  path: string;
  icon: React.ReactNode;
  delay?: number;
  action?: "healthy-insights" | "daily-reports" | "weekly-reports" | "health-alerts";
}

const ActionItem: React.FC<ActionItemProps> = ({
  name,
  path,
  icon,
  delay = 0,
  action,
}) => {
  const { toast } = useToast();

  const handleAction = (e: React.MouseEvent) => {
    if (!action) return;
    
    e.preventDefault();
    
    switch (action) {
      case "healthy-insights":
        toast({
          title: "Healthy Insights",
          description: "Nutritional balance is key to maintaining energy levels throughout the day.",
          duration: 5000,
        });
        break;
      case "daily-reports":
        toast({
          title: "Daily Report from Medical Professionals",
          description: "Your protein intake is optimal. Consider increasing your water intake by 500ml daily.",
          duration: 5000,
        });
        break;
      case "weekly-reports":
        toast({
          title: "Weekly Health Analysis",
          description: "Hospital nutrition team suggests more leafy greens in your diet based on your weekly consumption patterns.",
          duration: 5000,
        });
        break;
      case "health-alerts":
        toast({
          title: "Health Reminder",
          description: "It's time to log your dinner. Don't forget to track your water intake for the day!",
          duration: 5000,
        });
        break;
    }
  };

  return (
    <Link
      to={path}
      className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-700/60 hover:bg-amber-600/80 transition-all duration-300 text-white floating-slow"
      title={name}
      style={{ animationDelay: `${delay}s` }}
      onClick={action ? handleAction : undefined}
    >
      {icon}
    </Link>
  );
};

export default ActionItem;
