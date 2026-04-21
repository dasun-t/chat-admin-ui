import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Play, MessageCircle, Bot, Users, BarChart3, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

interface OnboardingFlowProps {
  onClose: () => void;
}

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function OnboardingFlow({ onClose }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps: OnboardingStep[] = [
    {
      id: 1,
      title: "Welcome to Sprout AI",
      description: "Your intelligent chatbot platform for exceptional customer experiences",
      icon: <Sparkles className="w-8 h-8" />,
      content: (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-12 h-12 text-brand-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Welcome to Sprout AI
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
              Build, deploy, and manage intelligent chatbots that provide exceptional customer experiences across all your channels. Let's get you started with a quick tour!
            </p>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Create Your First Chatbot",
      description: "Build powerful AI agents with different creation methods",
      icon: <Bot className="w-8 h-8" />,
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="w-10 h-10 text-brand-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Create Your First Chatbot
            </h2>
            <p className="text-muted-foreground mb-6">
              Choose from multiple ways to create your perfect AI assistant
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-brand-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-6 h-6 text-brand-accent" />
              </div>
              <h3 className="font-medium text-foreground mb-1">Manual Setup</h3>
              <p className="text-sm text-muted-foreground">Configure responses manually</p>
            </div>
            
            <div className="bg-muted/50 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Play className="w-6 h-6 text-brand-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-1">Website Scraping</h3>
              <p className="text-sm text-muted-foreground">Import from your website</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Manage Conversations",
      description: "Handle customer interactions seamlessly",
      icon: <MessageCircle className="w-8 h-8" />,
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-10 h-10 text-brand-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Manage Conversations
            </h2>
            <p className="text-muted-foreground mb-6">
              Monitor and manage all customer interactions in real-time
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-xl p-6">
            <div className="flex items-start space-x-3 mb-4">
              <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-medium">AI</span>
              </div>
              <div className="flex-1">
                <div className="bg-brand-primary/10 rounded-lg p-3 mb-2">
                  <p className="text-sm text-foreground">Hello! How can I help you today?</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 flex-row-reverse">
              <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 text-right">
                <div className="bg-brand-accent/10 rounded-lg p-3 inline-block">
                  <p className="text-sm text-foreground">I need help with my order</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Analytics & Insights",
      description: "Track performance and improve your chatbots",
      icon: <BarChart3 className="w-8 h-8" />,
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-10 h-10 text-brand-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Analytics & Insights
            </h2>
            <p className="text-muted-foreground mb-6">
              Monitor performance and optimize your chatbot interactions
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-brand-primary/10 to-brand-primary/5 rounded-xl p-4 text-center">
              <div className="text-2xl font-semibold text-brand-primary mb-1">1.2k</div>
              <div className="text-xs text-muted-foreground">Total Chats</div>
            </div>
            
            <div className="bg-gradient-to-br from-brand-accent/10 to-brand-accent/5 rounded-xl p-4 text-center">
              <div className="text-2xl font-semibold text-brand-accent mb-1">94%</div>
              <div className="text-xs text-muted-foreground">Satisfaction</div>
            </div>
            
            <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-xl p-4 text-center">
              <div className="text-2xl font-semibold text-amber-600 mb-1">2.4s</div>
              <div className="text-xs text-muted-foreground">Avg Response</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "You're All Set!",
      description: "Start building amazing customer experiences",
      icon: <Sparkles className="w-8 h-8" />,
      content: (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              You're All Set!
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto leading-relaxed mb-6">
              You're ready to create intelligent chatbots that will transform your customer experience. Let's get started!
            </p>
            
            <div className="space-y-3">
              <Button className="w-full bg-brand-primary hover:bg-brand-primary-dark text-primary-foreground">
                Create Your First Chatbot
              </Button>
              <Button variant="outline" className="w-full border-border hover:bg-muted" onClick={onClose}>
                Explore Dashboard
              </Button>
            </div>
          </div>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-2xl bg-background border border-border rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-muted">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-primary to-brand-accent"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Content */}
        <div className="p-8 pt-12 min-h-[500px] flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex items-center justify-center"
            >
              {steps[currentStep].content}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToStep(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentStep
                      ? "bg-brand-primary w-6"
                      : index < currentStep
                      ? "bg-brand-primary/50"
                      : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center space-x-3">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="flex items-center space-x-2 border-border hover:bg-muted"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </Button>
              )}

              {currentStep < steps.length - 1 ? (
                <Button
                  onClick={nextStep}
                  className="flex items-center space-x-2 bg-brand-primary hover:bg-brand-primary-dark text-primary-foreground"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={onClose}
                  className="bg-gradient-to-r from-brand-primary to-brand-accent hover:from-brand-primary-dark hover:to-brand-accent text-white"
                >
                  Get Started
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}