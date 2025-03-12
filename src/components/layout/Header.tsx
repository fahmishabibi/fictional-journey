
import { Bell, Calendar, Home, User, Camera, FileText, Upload, LogIn, Leaf, Heart, AlertTriangle } from "lucide-react";
import { useLocation } from "react-router-dom";
import NavigationItem from "./NavigationItem";
import ActionItem from "./ActionItem";
import MobileNavigation from "./MobileNavigation";
import Logo from "./Logo";

const Header = () => {
  const location = useLocation();
  
  const navigationItems = [
    { name: "Home", icon: <Home className="h-5 w-5" />, path: "/" },
    { name: "Add Meal", icon: <Bell className="h-5 w-5" />, path: "/add-meal" },
    { name: "Calendar", icon: <Calendar className="h-5 w-5" />, path: "/calendar" },
    { name: "Reports", icon: <FileText className="h-5 w-5" />, path: "/reports" },
  ];

  const actionItems = [
    { 
      name: "Healthy Insights", 
      icon: <Leaf className="h-5 w-5" />, 
      path: "/", 
      action: "healthy-insights" as const 
    },
    { 
      name: "Daily & Weekly Reports", 
      icon: <FileText className="h-5 w-5" />, 
      path: "/calendar", 
      action: "daily-reports" as const 
    },
    { 
      name: "Health Alerts", 
      icon: <AlertTriangle className="h-5 w-5" />, 
      path: "/alerts", 
      action: "health-alerts" as const 
    },
    { 
      name: "Medical Insights", 
      icon: <Heart className="h-5 w-5" />, 
      path: "/reports", 
      action: "weekly-reports" as const 
    },
  ];

  return (
    <header className="sticky top-0 z-30 w-full glassmorphism backdrop-blur-lg border-white/10 depth-2">
      <div className="container flex h-16 items-center justify-between">
        <Logo />
        
        <nav className="hidden md:flex gap-6">
          {navigationItems.map((item, index) => (
            <NavigationItem
              key={item.name}
              name={item.name}
              path={item.path}
              icon={item.icon}
              isActive={location.pathname === item.path}
              delay={index * 0.1}
            />
          ))}
        </nav>
        
        <div className="flex items-center gap-3">
          {actionItems.map((item, index) => (
            <ActionItem
              key={item.name}
              name={item.name}
              path={item.path}
              icon={item.icon}
              action={item.action}
              delay={index * 0.1}
            />
          ))}
        </div>
        
        <MobileNavigation items={navigationItems} />
      </div>
    </header>
  );
};

export default Header;
