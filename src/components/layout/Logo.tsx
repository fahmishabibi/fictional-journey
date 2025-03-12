
import React from "react";

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-700 to-amber-500 text-white floating-slow">
        <span className="font-bold text-lg">M</span>
      </div>
      <h1 className="text-xl font-bold tracking-tight gold-text shadow-md">MealWellness</h1>
    </div>
  );
};

export default Logo;
