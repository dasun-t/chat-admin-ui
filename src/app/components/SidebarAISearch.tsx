"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, Bot, Globe } from "lucide-react";
import { Button } from "./ui/button";

interface AISuggestedAction {
  id: string;
  text: string;
}

const suggestedActions: AISuggestedAction[] = [
  { id: "1", text: "Search conversations" },
  { id: "2", text: "Navigate to dashboard" },
  { id: "3", text: "Show recent contacts" },
  { id: "4", text: "Open chat settings" },
];

interface SidebarAISearchProps {
  isCollapsed?: boolean;
}

export function SidebarAISearch({
  isCollapsed = false,
}: SidebarAISearchProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
        setInputValue("");
      }
    }

    if (isExpanded) {
      document.addEventListener(
        "mousedown",
        handleClickOutside,
      );
    }

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, [isExpanded]);

  // Focus input when expanded
  useEffect(() => {
    if (isExpanded && inputRef.current) {
      const timer = setTimeout(
        () => inputRef.current?.focus(),
        400,
      );
      return () => clearTimeout(timer);
    }
  }, [isExpanded]);

  const handleExpand = () => {
    console.log("globe clicked");
    setIsExpanded(true);
  };

  const handleClose = () => {
    setIsExpanded(false);
    setInputValue("");
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    setIsTyping(true);
    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      setInputValue("");
    }, 2000);
  };

  const handleSuggestedAction = (action: AISuggestedAction) => {
    setInputValue(action.text);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setInputValue("");
    }, 2000);
  };

  if (isCollapsed) {
    // Collapsed state - show animated globe
    return (
      <div className="relative w-full flex justify-center">
        <motion.button
          onClick={handleExpand}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-accent via-blue-500 to-cyan-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Globe className="w-6 h-6 text-white" />
          </motion.div>

          {/* Pulsing ring */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-accent to-cyan-500 opacity-30 "
            animate={{ scale: [1, 1.3, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <AnimatePresence>
        {!isExpanded ? (
          // Expanded sidebar - show search bar
          <motion.button
            key="collapsed-bar"
            onClick={handleExpand}
            className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-50 to-blue-50 hover:from-purple-100 hover:to-blue-100 border border-purple-200 rounded-xl transition-all duration-200 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Globe className="w-5 h-5 text-brand-accent" />
            </motion.div>
            <span className="text-brand-neutral-dark font-medium">
              AI Assistant
            </span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="ml-auto"
            >
              <Sparkles className="w-4 h-4 text-brand-accent" />
            </motion.div>
          </motion.button>
        ) : (
          // Expanded AI interface
          <motion.div
            key="expanded-interface"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">
                  AI Assistant
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="rounded-full hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4 max-h-80 overflow-y-auto">
              {/* Central AI Orb */}
              <div className="flex justify-center">
                <motion.div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 shadow-xl flex items-center justify-center"
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 2, -2, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Sparkles className="w-5 h-5 text-white" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Welcome Text */}
              <div className="text-center">
                <h4 className="font-medium text-gray-700">
                  How can I help you?
                </h4>
              </div>

              {/* Quick Actions */}
              <div className="space-y-2">
                {suggestedActions
                  .slice(0, 3)
                  .map((action, index) => (
                    <motion.button
                      key={action.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() =>
                        handleSuggestedAction(action)
                      }
                      className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-all duration-200 text-sm font-medium text-gray-700 hover:text-gray-900 text-left"
                    >
                      {action.text}
                    </motion.button>
                  ))}
              </div>

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center justify-center space-x-3 text-gray-500 py-2"
                  >
                    <div className="flex space-x-1">
                      <motion.div
                        className="w-2 h-2 bg-purple-400 rounded-full"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: 0,
                        }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: 0.2,
                        }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-cyan-400 rounded-full"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: 0.4,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium">
                      AI is thinking...
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input Section */}
            <div className="p-4 border-t border-gray-100">
              <form
                onSubmit={handleSubmit}
                className="relative"
              >
                <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-100 transition-all duration-200">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) =>
                      setInputValue(e.target.value)
                    }
                    placeholder="Ask me anything..."
                    disabled={isTyping}
                    className="flex-1 px-4 py-3 bg-transparent border-0 focus:outline-none text-gray-700 placeholder-gray-400 disabled:opacity-50"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!inputValue.trim() || isTyping}
                    className="m-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 rounded-lg p-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}