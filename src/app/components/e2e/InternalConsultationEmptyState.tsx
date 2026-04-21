/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";
import React from 'react';
import { BrainCircuit, Sparkles, MessageSquare, Bot, ChevronRight } from 'lucide-react';
import { Card } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { motion } from 'motion/react';
import { cn } from '../ui/utils';

interface Persona {
  _id: string;
  name: string;
  type?: string;
  subType?: string;
  description?: string;
}

interface InternalConsultationEmptyStateProps {
  personas?: Persona[];
  onPersonaSelect?: (persona: Persona) => void;
  selectedPersonaId?: string;
}

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const getPersonaSubTypeConfig = (subType?: string) => {
  const configs: Record<string, { icon: any; label: string; className: string }> = {
    legal: { icon: Bot, label: 'Legal', className: 'text-blue-600 border-blue-600/30' },
    technical: { icon: Bot, label: 'Technical', className: 'text-purple-600 border-purple-600/30' },
    hr: { icon: Bot, label: 'HR', className: 'text-green-600 border-green-600/30' },
    marketing: { icon: Bot, label: 'Marketing', className: 'text-orange-600 border-orange-600/30' },
    default: { icon: Bot, label: 'AI Assistant', className: 'text-brand-primary border-brand-primary/30' },
  };
  return configs[subType || 'default'] || configs.default;
};

export const InternalConsultationEmptyState: React.FC<InternalConsultationEmptyStateProps> = ({
  personas = [],
  onPersonaSelect,
  selectedPersonaId,
}) => {
  const hasPersonas = personas.length > 0;

  return (
    <div className="flex items-center justify-center h-full p-8 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          {/* Animated AI Icon with Glow Effect */}
          <div className="relative inline-block mb-6">
            <motion.div
              className="absolute inset-0 rounded-full bg-brand-primary/20 blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-brand-primary/10 via-brand-primary/5 to-transparent border border-brand-primary/20"
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <BrainCircuit className="w-12 h-12 text-brand-primary" strokeWidth={1.5} />
            </motion.div>
          </div>

          {/* Title & Description */}
          <h2 className="text-3xl font-semibold text-foreground mb-3">
            AI Consultation Assistant
          </h2>
          <p className="text-lg text-brand-neutral max-w-2xl mx-auto">
            {hasPersonas 
              ? "Select an AI persona to start a consultation session"
              : "Get AI-powered assistance for your customer conversations"
            }
          </p>
        </motion.div>

        {/* Personas Grid */}
        {hasPersonas ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
              {personas.map((persona, index) => {
                const config = getPersonaSubTypeConfig(persona.subType);
                const Icon = config.icon;
                const isSelected = selectedPersonaId === persona._id;

                return (
                  <motion.div
                    key={persona._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -4 }}
                  >
                    <Card
                      className={cn(
                        "group relative overflow-hidden cursor-pointer transition-all duration-300 h-full",
                        "hover:shadow-lg hover:shadow-brand-primary/10",
                        isSelected
                          ? "bg-brand-primary/5 border-brand-primary shadow-md shadow-brand-primary/20"
                          : "bg-card border-border hover:border-brand-primary/50"
                      )}
                      onClick={() => onPersonaSelect?.(persona)}
                    >
                      {/* Gradient Background Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/0 via-brand-primary/0 to-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Selected Indicator */}
                      {isSelected && (
                        <div className="absolute top-3 right-3">
                          <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                        </div>
                      )}

                      <div className="relative p-6">
                        {/* Avatar */}
                        <div className="flex items-start gap-4 mb-4">
                          <Avatar className="h-14 w-14 border-2 border-brand-primary/20 shadow-sm">
                            <AvatarFallback className="bg-gradient-to-br from-brand-primary/10 to-brand-primary/5 text-brand-primary font-semibold text-lg">
                              {getInitials(persona.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-base text-foreground mb-1 truncate">
                              {persona.name}
                            </h3>
                            <Badge
                              variant="outline"
                              className={cn("text-xs font-medium border", config.className)}
                            >
                              <Icon className="w-3 h-3 mr-1" />
                              {config.label}
                            </Badge>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-brand-neutral leading-relaxed mb-4 line-clamp-2 min-h-[2.5rem]">
                          {persona.description || "Get AI-powered assistance tailored to your needs"}
                        </p>

                        {/* Action Hint */}
                        <div className="flex items-center justify-between text-xs text-brand-neutral group-hover:text-brand-primary transition-colors">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5" />
                            Start conversation
                          </span>
                          <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          // Fallback Feature Cards when no personas
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto"
          >
            <Card className="p-6 border-brand-primary/20 hover:border-brand-primary/40 transition-all hover:shadow-md group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-primary/5 group-hover:from-brand-primary/20 group-hover:to-brand-primary/10 transition-colors">
                  <Sparkles className="w-5 h-5 text-brand-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-base text-foreground mb-2">
                    Smart Suggestions
                  </h4>
                  <p className="text-sm text-brand-neutral leading-relaxed">
                    Get AI-generated response suggestions for customer queries
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-brand-primary/20 hover:border-brand-primary/40 transition-all hover:shadow-md group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-primary/5 group-hover:from-brand-primary/20 group-hover:to-brand-primary/10 transition-colors">
                  <MessageSquare className="w-5 h-5 text-brand-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-base text-foreground mb-2">
                    Context-Aware Responses
                  </h4>
                  <p className="text-sm text-brand-neutral leading-relaxed">
                    Receive responses tailored to your conversation context
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};