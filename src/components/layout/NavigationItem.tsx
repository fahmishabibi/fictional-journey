
import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavigationItemProps {
  name: string;
  path: string;
  icon: React.ReactNode;
  isActive: boolean;
  delay?: number;
}

const NavigationItem: React.FC<NavigationItemProps> = ({
  name,
  path,
  icon,
  isActive,
  delay = 0,
}) => {
  return (
    <Link
      to={path}
      className={cn(
        "flex items-center gap-1 text-sm font-bold transition-colors group hover:text-white animate-float-vertical",
        isActive ? "text-white" : "text-white/80"
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className={cn(
          "relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300",
          isActive ? "bg-health-green/50" : "bg-transparent group-hover:bg-health-green/30"
        )}
      >
        {icon}
        {isActive && (
          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-health-light-brown rounded-full" />
        )}
      </div>
      <span>{name}</span>
    </Link>
  );
};

export default NavigationItem;
