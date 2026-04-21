import React from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useDarkMode } from './DarkModeContext';
import { cn } from './ui/utils';

interface SidebarDarkModeToggleProps {
  isCollapsed?: boolean;
}

export function SidebarDarkModeToggle({ 
  isCollapsed = false
}: SidebarDarkModeToggleProps) {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={cn("pb-4", isCollapsed ? "px-2" : "px-4")}>
      <button
        onClick={toggleDarkMode}
        className={cn(
          "w-full flex items-center gap-3 rounded-xl transition-all duration-200 text-left relative group",
          "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary border border-transparent hover:border-sidebar-border",
          isCollapsed 
            ? "justify-center py-3 px-2" 
            : "px-4 py-3"
        )}
        title={isCollapsed ? (isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode') : undefined}
      >
        {/* Icon */}
        <motion.div
          className="flex-shrink-0"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isDarkMode ? (
            <Moon className="w-5 h-5 text-cyan-400" />
          ) : (
            <Sun className="w-5 h-5 text-amber-500" />
          )}
        </motion.div>

        {/* Text and Switch - Only show when expanded */}
        {!isCollapsed && (
          <>
            <div className="flex-1">
              <span className="font-medium">
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            
            {/* Toggle Switch */}
            <div className="relative">
              <div 
                className={cn(
                  "w-11 h-6 rounded-full transition-colors duration-200",
                  isDarkMode 
                    ? "bg-brand-primary" 
                    : "bg-gray-200 dark:bg-gray-600"
                )}
              >
                <motion.div
                  className={cn(
                    "absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-colors duration-200 shadow-sm",
                    isDarkMode 
                      ? "bg-white" 
                      : "bg-white"
                  )}
                  animate={{
                    x: isDarkMode ? 20 : 0
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* Tooltip for collapsed state */}
        {isCollapsed && (
          <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-border shadow-md">
            {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </div>
        )}
      </button>
    </div>
  );
}