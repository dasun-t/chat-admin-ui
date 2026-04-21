/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 *
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 */

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import {
  Plus,
  ArrowRight,
  MessageSquarePlus,
  Send,
  Check,
  Sparkles,
  Copy,
  CornerDownRight,
  PlusCircle,
} from "lucide-react";
import { cn } from "./ui/utils";

export default function InternalConsultationMessageButtonShowcase() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-brand-neutral-dark">
            Internal Consultation Message Button Options
          </h1>
          <p className="text-brand-neutral">
            Choose how users should add internal consultation messages to the main chat
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Option 1: Top-Right Corner Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 1: Corner Icon Button</CardTitle>
                <Badge variant="outline">Clean</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Icon button appears in top-right corner on hover
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <MessageBubbleOption1 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Minimal visual clutter</p>
                <p>✅ Appears on hover</p>
                <p>✅ Standard UI pattern</p>
                <p>✅ Doesn't interfere with text</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 2: Bottom Action Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 2: Bottom Action Button</CardTitle>
                <Badge variant="outline">Explicit</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Full button below message text, always visible
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <MessageBubbleOption2 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Very clear action</p>
                <p>✅ Always visible</p>
                <p>✅ Good for discoverability</p>
                <p>⚠️ Takes more space</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 3: Floating Badge Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 3: Floating Badge</CardTitle>
                <Badge variant="outline">Modern</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Circular floating button on right side
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <MessageBubbleOption3 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Eye-catching</p>
                <p>✅ Appears on hover</p>
                <p>✅ Doesn't overlap text</p>
                <p>✅ Modern design</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 4: Icon with Expanding Text */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 4: Expanding Button</CardTitle>
                <Badge variant="outline">Interactive</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Icon expands to show text on hover
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <MessageBubbleOption4 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Compact when idle</p>
                <p>✅ Shows intent on hover</p>
                <p>✅ Smooth transition</p>
                <p>✅ Good UX feedback</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 5: Inline Action Bar */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 5: Inline Action Bar</CardTitle>
                <Badge variant="outline">Versatile</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Action bar appears below message on hover
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <MessageBubbleOption5 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Multiple actions possible</p>
                <p>✅ Clean separation</p>
                <p>✅ Scalable for future features</p>
                <p>✅ Professional look</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 6: Side Icon Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 6: Side Arrow Button</CardTitle>
                <Badge variant="outline">Simple</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Arrow button appears on right side of bubble
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <MessageBubbleOption6 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Clear directional intent</p>
                <p>✅ Compact design</p>
                <p>✅ Appears on hover</p>
                <p>✅ Outside bubble boundary</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Mock message data
const mockMessage = {
  text: "Based on the customer's inquiry about delivery times, I recommend explaining our standard shipping policy: orders placed before 3 PM are processed same-day, and delivery typically takes 2-3 business days.",
  timestamp: new Date(),
  sender: "Legal Expert Persona",
};

// Option 1: Top-Right Corner Button
function MessageBubbleOption1() {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="bg-muted/30 p-6 rounded-lg">
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-brand-primary text-white text-xs">
            LE
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-brand-neutral-dark">
              Legal Expert Persona
            </span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Internal
            </Badge>
          </div>
          <div
            className="relative group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="rounded-2xl px-4 py-2.5 internal-chat-message-persona border border-brand-primary/30 hover:border-brand-primary/50 shadow-md hover:shadow-lg transition-all">
              <p className="text-sm whitespace-pre-wrap break-words">
                {mockMessage.text}
              </p>
              <p className="text-xs mt-1 text-brand-neutral">
                {mockMessage.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              {/* Corner Button */}
              <AnimatePresence>
                {isHovered && !isAdded && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute -top-2 -right-2"
                  >
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="icon"
                            className="h-7 w-7 rounded-full bg-brand-primary hover:bg-brand-primary-dark shadow-lg"
                            onClick={() => setIsAdded(true)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Add to chat</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Success Indicator */}
              {isAdded && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1 shadow-lg"
                >
                  <Check className="h-4 w-4" />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Option 2: Bottom Action Button
function MessageBubbleOption2() {
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="bg-muted/30 p-6 rounded-lg">
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-brand-primary text-white text-xs">
            LE
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-brand-neutral-dark">
              Legal Expert Persona
            </span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Internal
            </Badge>
          </div>
          <div className="rounded-2xl px-4 py-2.5 internal-chat-message-persona border border-brand-primary/30 shadow-md transition-all space-y-3">
            <div>
              <p className="text-sm whitespace-pre-wrap break-words">
                {mockMessage.text}
              </p>
              <p className="text-xs mt-1 text-brand-neutral">
                {mockMessage.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {/* Bottom Button */}
            {!isAdded ? (
              <Button
                size="sm"
                className="w-full bg-brand-primary hover:bg-brand-primary-dark"
                onClick={() => setIsAdded(true)}
              >
                <MessageSquarePlus className="h-4 w-4 mr-2" />
                Add to Main Chat
              </Button>
            ) : (
              <div className="flex items-center justify-center gap-2 py-2 text-sm text-green-600">
                <Check className="h-4 w-4" />
                Added to chat
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Option 3: Floating Badge Button
function MessageBubbleOption3() {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="bg-muted/30 p-6 rounded-lg">
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-brand-primary text-white text-xs">
            LE
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-brand-neutral-dark">
              Legal Expert Persona
            </span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Internal
            </Badge>
          </div>
          <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="rounded-2xl px-4 py-2.5 internal-chat-message-persona border border-brand-primary/30 hover:border-brand-primary/50 shadow-md hover:shadow-lg transition-all">
              <p className="text-sm whitespace-pre-wrap break-words pr-8">
                {mockMessage.text}
              </p>
              <p className="text-xs mt-1 text-brand-neutral">
                {mockMessage.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {/* Floating Badge */}
            <AnimatePresence>
              {isHovered && !isAdded && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="absolute top-1/2 -translate-y-1/2 -right-3"
                >
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="icon"
                          className="h-10 w-10 rounded-full bg-brand-primary hover:bg-brand-primary-dark shadow-xl"
                          onClick={() => setIsAdded(true)}
                        >
                          <ArrowRight className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Add to chat</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success Badge */}
            {isAdded && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute top-1/2 -translate-y-1/2 -right-3"
              >
                <div className="h-10 w-10 rounded-full bg-green-500 shadow-xl flex items-center justify-center">
                  <Check className="h-5 w-5 text-white" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Option 4: Expanding Button
function MessageBubbleOption4() {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="bg-muted/30 p-6 rounded-lg">
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-brand-primary text-white text-xs">
            LE
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-brand-neutral-dark">
              Legal Expert Persona
            </span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Internal
            </Badge>
          </div>
          <div
            className="relative group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="rounded-2xl px-4 py-2.5 internal-chat-message-persona border border-brand-primary/30 hover:border-brand-primary/50 shadow-md hover:shadow-lg transition-all">
              <p className="text-sm whitespace-pre-wrap break-words">
                {mockMessage.text}
              </p>
              <p className="text-xs mt-1 text-brand-neutral">
                {mockMessage.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              {/* Expanding Button */}
              <AnimatePresence>
                {isHovered && !isAdded && (
                  <motion.div
                    initial={{ width: 32, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 32, opacity: 0 }}
                    className="absolute -top-2 -right-2"
                  >
                    <Button
                      size="sm"
                      className="h-8 bg-brand-primary hover:bg-brand-primary-dark shadow-lg whitespace-nowrap"
                      onClick={() => setIsAdded(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        Add to Chat
                      </motion.span>
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Success Indicator */}
              {isAdded && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full px-3 py-1 shadow-lg flex items-center gap-1"
                >
                  <Check className="h-4 w-4" />
                  <span className="text-xs font-medium">Added</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Option 5: Inline Action Bar
function MessageBubbleOption5() {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="bg-muted/30 p-6 rounded-lg">
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-brand-primary text-white text-xs">
            LE
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-brand-neutral-dark">
              Legal Expert Persona
            </span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Internal
            </Badge>
          </div>
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="rounded-2xl px-4 py-2.5 internal-chat-message-persona border border-brand-primary/30 hover:border-brand-primary/50 shadow-md hover:shadow-lg transition-all">
              <p className="text-sm whitespace-pre-wrap break-words">
                {mockMessage.text}
              </p>
              <p className="text-xs mt-1 text-brand-neutral">
                {mockMessage.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {/* Action Bar */}
            <AnimatePresence>
              {isHovered && !isAdded && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center gap-2 mt-2 px-2"
                >
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                    onClick={() => setIsAdded(true)}
                  >
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Add to Chat
                  </Button>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Copy message</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success Message */}
            {isAdded && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 mt-2 py-2 px-3 bg-green-50 border border-green-200 rounded-lg"
              >
                <Check className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-700 font-medium">
                  Added to chat
                </span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Option 6: Side Arrow Button
function MessageBubbleOption6() {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="bg-muted/30 p-6 rounded-lg">
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-brand-primary text-white text-xs">
            LE
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-brand-neutral-dark">
              Legal Expert Persona
            </span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Internal
            </Badge>
          </div>
          <div
            className="flex items-center gap-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="flex-1 rounded-2xl px-4 py-2.5 internal-chat-message-persona border border-brand-primary/30 hover:border-brand-primary/50 shadow-md hover:shadow-lg transition-all">
              <p className="text-sm whitespace-pre-wrap break-words">
                {mockMessage.text}
              </p>
              <p className="text-xs mt-1 text-brand-neutral">
                {mockMessage.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {/* Side Arrow Button */}
            <AnimatePresence>
              {isHovered && !isAdded && (
                <motion.div
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -5 }}
                >
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 shrink-0 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                          onClick={() => setIsAdded(true)}
                        >
                          <CornerDownRight className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Add to chat</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success Icon */}
            {isAdded && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="shrink-0"
              >
                <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
