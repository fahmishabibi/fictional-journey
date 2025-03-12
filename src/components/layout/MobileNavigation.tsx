
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavigationItem {
  name: string;
  icon: React.ReactNode;
  path: string;
}

interface MobileNavigationProps {
  items: NavigationItem[];
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ items }) => {
  const location = useLocation();

  return (
    <div className="md:hidden flex items-center justify-between fixed bottom-0 left-0 right-0 h-16 glassmorphism border-t border-white/5 px-6 z-20 depth-3 bg-health-dark-green/80">
      {items.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          className={cn(
            "flex flex-col items-center justify-center gap-1 text-xs font-bold transition-colors",
            location.pathname === item.path ? "text-white" : "text-white/60"
          )}
        >
          <div
            className={cn(
              "relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300",
              location.pathname === item.path
                ? "bg-health-green/40"
                : "bg-transparent hover:bg-health-green/20"
            )}
          >
            {item.icon}
            {location.pathname === item.path && (
              <span className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-health-light-brown rounded-full" />
            )}
          </div>
          <span>{item.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default MobileNavigation;
