"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Send,
  Sparkles,
  Bot,
  ArrowRight,
} from "lucide-react";
import { Button } from "./ui/button";

interface AISuggestedAction {
  id: string;
  text: string;
  icon?: React.ReactNode;
}

const suggestedActions: AISuggestedAction[] = [
  { id: "1", text: "Generate Summary" },
  { id: "2", text: "Are they a good fit for my job post?" },
  { id: "3", text: "What is their training style?" },
  { id: "4", text: "Show product features" },
];

export function AISearch() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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
        setShowMore(false);
        setInputValue("");
        setIsHovered(false);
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
    setIsExpanded(true);
    setIsHovered(false);
  };

  const handleClose = () => {
    setIsExpanded(false);
    setInputValue("");
    setShowMore(false);
    setIsTyping(false);
    setIsHovered(false);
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

  return (
    // Fixed height container that only accommodates collapsed state
    <div
      ref={containerRef}
      className="relative h-14 w-full overflow-visible z-50"
    >
      <motion.div
        className="relative group cursor-pointer overflow-visible"
        onClick={!isExpanded ? handleExpand : undefined}
        onMouseEnter={() => !isExpanded && setIsHovered(true)}
        onMouseLeave={() => !isExpanded && setIsHovered(false)}
        animate={{
          width: isExpanded ? 520 : 400,
          height: isExpanded ? 580 : 46,
          borderRadius: isExpanded ? 24 : 28,
        }}
        style={{ transformOrigin: "top left" }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Background container */}
        <div className="absolute inset-0 rounded-[inherit] bg-background/95 backdrop-blur-xl border border-gray-200/50 shadow-md hover:shadow-lg transition-shadow duration-500" />

        {/* Animated gradient border - always present but opacity controlled */}
        <motion.div
          className="absolute inset-0 p-[1px] rounded-[inherit]"
          style={{
            background:
              "linear-gradient(45deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
          }}
          animate={{
            opacity: isExpanded ? 1 : isHovered ? 1 : 0,
            background:
              isExpanded || isHovered
                ? [
                    "linear-gradient(45deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
                    "linear-gradient(135deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
                    "linear-gradient(225deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
                    "linear-gradient(315deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
                    "linear-gradient(45deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
                  ]
                : "linear-gradient(45deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
          }}
          transition={{
            opacity: { duration: 0.3, ease: "easeInOut" },
            background: {
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          <div className="w-full h-full bg-background/95 backdrop-blur-xl rounded-[inherit]" />
        </motion.div>

        {/* Content container */}
        <div className="relative h-full overflow-hidden rounded-[inherit]">
          <AnimatePresence mode="wait">
            {!isExpanded ? (
              // Collapsed Search Bar Content
              <motion.div
                key="collapsed-content"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between px-3 py-1 h-full"
              >
                {/* Left side - AI Icon and text */}
                <div className="flex items-center space-x-4">
                  {/* AI Orb */}
                  <div className="relative">
                    <motion.div
                      className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 p-0.5"
                      animate={{
                        boxShadow: [
                          "0 0 20px rgba(168, 85, 247, 0.3)",
                          "0 0 30px rgba(59, 130, 246, 0.3)",
                          "0 0 20px rgba(168, 85, 247, 0.3)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <Sparkles className="w-4 h-4 text-purple-500" />
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Pulsing ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 opacity-20"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  {/* Placeholder text */}
                  <span className="text-gray-500 font-medium text-lg">
                    Ask me anything...
                  </span>
                </div>

                {/* Ask Button with default gradient and shadow */}
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 hover:from-purple-500 hover:via-blue-500 hover:to-cyan-500 text-gray-700 hover:text-white border-0 rounded-full px-3 py-2 font-medium hover:shadow-xl transition-all duration-300"
                  style={{
                    boxShadow:
                      "0 4px 14px 0 rgba(168, 85, 247, 0.25), 0 2px 8px 0 rgba(59, 130, 246, 0.15)",
                  }}
                >
                  Ask
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ) : (
              // Expanded Chat Interface Content
              <motion.div
                key="expanded-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="flex flex-col h-full"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 flex-shrink-0">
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
                    className="rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto min-h-0">
                  <div className="p-6 space-y-6">
                    {/* Central AI Orb */}
                    <div className="flex justify-center">
                      <motion.div
                        className="relative"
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
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 shadow-2xl flex items-center justify-center">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 12,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            <Sparkles className="w-6 h-6 text-white" />
                          </motion.div>
                        </div>
                        <motion.div
                          className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 opacity-30"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      </motion.div>
                    </div>

                    {/* Welcome Text */}
                    <div className="text-center space-y-2">
                      <h4 className="text-lg font-medium text-gray-700">
                        What do you want to know?
                      </h4>
                    </div>

                    {/* Quick Actions Section - Right aligned and smaller */}
                    <div className="space-y-3">
                      <div className="flex flex-col gap-4 items-end">
                        {suggestedActions
                          .slice(
                            0,
                            showMore
                              ? suggestedActions.length
                              : 3,
                          )
                          .map((action, index) => (
                            <motion.button
                              key={action.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: index * 0.1 + 0.3,
                              }}
                              onClick={() =>
                                handleSuggestedAction(action)
                              }
                              className="px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-full transition-all duration-200 text-sm font-medium text-gray-700 hover:text-gray-900 hover:border-gray-300 shadow-sm hover:shadow-md whitespace-nowrap w-fit"
                            >
                              {action.text}
                            </motion.button>
                          ))}
                      </div>

                      {/* Show more link */}
                      {!showMore &&
                        suggestedActions.length > 3 && (
                          <div className="flex justify-end">
                            <button
                              onClick={() => setShowMore(true)}
                              className="text-sm text-gray-500 hover:text-gray-700 transition-colors px-2 py-1"
                            >
                              Show more
                            </button>
                          </div>
                        )}
                    </div>

                    {/* Typing indicator */}
                    <AnimatePresence>
                      {isTyping && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center justify-center space-x-3 text-gray-500 py-4"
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
                </div>

                {/* Input Section - Fixed at bottom */}
                <div className="p-6 border-t border-gray-100 flex-shrink-0">
                  <form
                    onSubmit={handleSubmit}
                    className="relative"
                  >
                    <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-2xl focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-100 transition-all duration-200">
                      {/* Topics button on left */}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="flex items-center space-x-2 px-4 py-3 text-gray-600 hover:text-gray-800 rounded-l-2xl hover:bg-transparent"
                      >
                        <Sparkles className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-medium">
                          Topics
                        </span>
                      </Button>

                      {/* Input field */}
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

                      {/* Send button on right */}
                      <Button
                        type="submit"
                        size="sm"
                        disabled={
                          !inputValue.trim() || isTyping
                        }
                        className="m-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 rounded-xl p-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all duration-200 disabled:hover:shadow-md"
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
      </motion.div>
    </div>
  );
}