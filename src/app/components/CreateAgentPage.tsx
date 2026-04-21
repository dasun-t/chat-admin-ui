import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  User, 
  Menu, 
  Globe, 
  BookOpen,
  ArrowRight,
  Sparkles,
  Lock
} from "lucide-react";

interface CreateAgentPageProps {
  onBack: () => void;
  onSelectAgentType: (type: string) => void;
}

export default function CreateAgentPage({ onBack, onSelectAgentType }: CreateAgentPageProps) {
  const agentTypes = [
    {
      id: "manual",
      title: "Create Manual Agent",
      description: "Build a custom agent with your own data and company context for personalized customer interactions",
      icon: User,
      color: "#3b82f6", // Blue
      colorDark: "#60a5fa" // Blue light for dark mode
    },
    {
      id: "menu",
      title: "Create Menu Based Persona", 
      description: "Design your Menu Persona as per your Requirement with structured conversation flows",
      icon: Menu,
      color: "#7c3aed", // Purple
      colorDark: "#c084fc" // Purple light for dark mode
    },
    {
      id: "websiteScraping",
      title: "Create Website Scraping Agent",
      description: "Automatically data extraction from websites for Agent creation with real-time information",
      icon: Globe,
      color: "#15803d", // Green
      colorDark: "#4ade80" // Green light for dark mode
    },
    {
      id: "knowledge",
      title: "Create Knowledge Base Agent",
      description: "Automate data extraction from documents for Agent creation with comprehensive knowledge",
      icon: BookOpen,
      color: "#ea580c", // Orange
      colorDark: "#fb923c" // Orange light for dark mode
    },
    {
      id: "internal",
      title: "Create Internal Persona",
      description: "Set up internal expert personas for head office consultation available to child enterprises",
      icon: Lock,
      color: "#006489", // Brand primary
      colorDark: "#0095CC" // Brand primary light for dark mode
    }
  ];

  return (
    <div className="flex-1 w-full h-full relative flex flex-col">
      <div className="w-full relative z-10 flex-1 flex flex-col">
        <div className="p-4 pb-0 sm:p-6 lg:p-8 flex-1 flex flex-col">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="flex items-center gap-2 text-brand-neutral hover:text-brand-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </div>
            
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                Create Agent
              </h1>
              <p className="text-brand-neutral">
                Select the Agent type you want to create.
              </p>
            </div>
          </div>

          {/* Main content area with justify-between */}
          <div className="flex-1 flex flex-col justify-between">
            {/* Agent Type Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {agentTypes.map((agent, index) => {
                const IconComponent = agent.icon;
                
                return (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: index * 0.1,
                      ease: "easeOut"
                    }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Card 
                        className="border border-border hover:border-brand-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer group aspect-square overflow-hidden relative"
                        style={{
                          '--agent-color': agent.color,
                        } as React.CSSProperties}
                        onClick={() => onSelectAgentType(agent.id)}
                      >
                      <CardContent className="p-6 h-full flex flex-col justify-between relative">
                        <div className="flex flex-col items-center text-center flex-1">
                          {/* Icon */}
                          <motion.div 
                            className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                            style={{
                              backgroundColor: `${agent.color}10`,
                            }}
                            whileHover={{ 
                              y: -4,
                              backgroundColor: `${agent.color}15`,
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                              <IconComponent 
                                className="w-7 h-7" 
                                style={{ color: agent.color }}
                              />
                            </motion.div>
                          </motion.div>
                          
                          {/* Title */}
                          <motion.h3 
                            className="text-lg font-semibold text-brand-neutral-dark transition-all duration-300 leading-tight mb-3 group-hover:translate-y-[-2px]"
                            style={{
                              '--hover-color': agent.color,
                            } as React.CSSProperties}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = agent.color;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = '';
                            }}
                          >
                            {agent.title}
                          </motion.h3>
                          
                          {/* Description */}
                          <p className="text-brand-neutral leading-relaxed text-sm mb-4 flex-1">
                            {agent.description}
                          </p>
                        </div>
                        
                        {/* Action indicator */}
                        <div className="flex items-center justify-center text-brand-primary transition-all duration-300 mt-auto">
                          <span className="font-medium text-sm">Create Agent</span>
                          <ArrowRight className="w-4 h-4 ml-2 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                        </div>
                      </CardContent>
                    </Card>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom info section */}
            <div className="mt-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card className="border-2 border-dashed border-brand-primary/20 hover:border-brand-primary/30 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <motion.div 
                        className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <Sparkles className="w-5 h-5 text-brand-primary" />
                      </motion.div>
                      <h3 className="font-semibold text-brand-neutral-dark mb-2">
                        Smart Agents, Your Way
                      </h3>
                      <p className="text-brand-neutral text-sm leading-relaxed max-w-2xl mx-auto">
                        Create AI-powered agents that learn from interactions (Manual, Website Scraping, Knowledge Base) 
                        or configure menu-driven agents with custom logic paths for structured conversations.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}