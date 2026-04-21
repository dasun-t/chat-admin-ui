import React from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useDarkMode } from './DarkModeContext';

export function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <motion.button
      onClick={toggleDarkMode}
      className="relative w-14 h-7 bg-gray-200 dark:bg-gray-600 rounded-full p-1 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-primary-light focus:ring-offset-2 dark:focus:ring-offset-gray-800"
      whileTap={{ scale: 0.95 }}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Track */}
      <motion.div
        className="w-full h-full bg-gray-200 dark:bg-gray-600 rounded-full"
        animate={{
          backgroundColor: isDarkMode ? '#374151' : '#e5e7eb'
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Sliding thumb */}
      <motion.div
        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg flex items-center justify-center"
        animate={{
          x: isDarkMode ? 24 : 0,
          backgroundColor: isDarkMode ? '#1f2937' : '#ffffff'
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 25
        }}
      >
        {/* Icon container */}
        <motion.div
          className="relative w-3 h-3"
          animate={{ rotate: isDarkMode ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Sun icon */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              opacity: isDarkMode ? 0 : 1,
              scale: isDarkMode ? 0.5 : 1
            }}
            transition={{ duration: 0.2 }}
          >
            <Sun className="w-3 h-3 text-yellow-500" />
          </motion.div>
          
          {/* Moon icon */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              opacity: isDarkMode ? 1 : 0,
              scale: isDarkMode ? 1 : 0.5
            }}
            transition={{ duration: 0.2 }}
          >
            <Moon className="w-3 h-3 text-blue-400" />
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: isDarkMode 
            ? '0 0 20px rgba(59, 130, 246, 0.3)' 
            : '0 0 20px rgba(251, 191, 36, 0.3)'
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}