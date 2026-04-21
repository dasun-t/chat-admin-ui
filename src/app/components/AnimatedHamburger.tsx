import React from 'react';
import { cn } from './ui/utils';

interface AnimatedHamburgerProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
  size?: number;
}

export default function AnimatedHamburger({ 
  isOpen, 
  onClick, 
  className,
  size = 20 
}: AnimatedHamburgerProps) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-2 rounded-lg transition-colors hover:bg-brand-secondary",
        className
      )}
      style={{ width: size + 16, height: size + 16 }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        {/* Top line */}
        <div 
          className={cn(
            "absolute h-0.5 bg-current transition-all duration-300 ease-in-out",
            isOpen 
              ? "top-1/2 left-0 w-full rotate-45 -translate-y-0.5" 
              : "top-1 left-0 w-full"
          )}
        />
        
        {/* Middle line */}
        <div 
          className={cn(
            "absolute top-1/2 left-0 h-0.5 bg-current transition-all duration-300 ease-in-out -translate-y-0.5",
            isOpen ? "w-0 opacity-0" : "w-full opacity-100"
          )}
        />
        
        {/* Bottom line */}
        <div 
          className={cn(
            "absolute h-0.5 bg-current transition-all duration-300 ease-in-out",
            isOpen 
              ? "top-1/2 left-0 w-full -rotate-45 -translate-y-0.5" 
              : "bottom-1 left-0 w-full"
          )}
        />
      </div>
    </button>
  );
}