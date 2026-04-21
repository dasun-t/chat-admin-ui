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
 */

"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  MessageSquare,
  Send,
  Lock,
  Eye,
  EyeOff,
  StickyNote,
  MessageCircle,
  ShieldCheck,
  Users,
  Pencil,
  ChevronDown,
  Sparkles,
  FileText,
  UserCircle,
  Command,
} from "lucide-react";
import { cn } from "./ui/utils";

export default function InternalChatMessageUIShowcase() {
  const [activeOption, setActiveOption] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-brand-neutral-dark">
            Internal Chat Message UI Options
          </h1>
          <p className="text-brand-neutral">
            Choose your preferred UI pattern for adding internal notes/messages
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Option 1: Icon Button Next to Send */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 1: Adjacent Icon Button</CardTitle>
                <Badge variant="outline">Simple</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Icon button placed next to the send button
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChatInputMockup1 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Always visible</p>
                <p>✅ One-click access</p>
                <p>✅ Clear separation from send</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 2: Toggle Mode Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 2: Toggle Mode</CardTitle>
                <Badge variant="outline">Popular</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Toggle between normal and internal message mode
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChatInputMockup2 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Clear visual state</p>
                <p>✅ Changes input styling</p>
                <p>✅ Prevents accidental sends</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 3: Dropdown Menu */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 3: Message Type Selector</CardTitle>
                <Badge variant="outline">Scalable</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Dropdown to select message type before sending
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChatInputMockup3 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Supports multiple types</p>
                <p>✅ Clean interface</p>
                <p>✅ Good for future features</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 4: Floating Action Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 4: Floating Button</CardTitle>
                <Badge variant="outline">Modern</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Small FAB that opens internal note input
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChatInputMockup4 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Minimal UI clutter</p>
                <p>✅ Separate workflow</p>
                <p>✅ Can have dedicated input</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 5: Keyboard Shortcut Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 5: Shortcut Indicator</CardTitle>
                <Badge variant="outline">Power User</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Button with visible keyboard shortcut hint
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChatInputMockup5 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Encourages keyboard use</p>
                <p>✅ Efficient for frequent use</p>
                <p>✅ Tooltips show shortcut</p>
              </div>
            </CardContent>
          </Card>

          {/* Option 6: Split Send Button */}
          <Card className="border-2 hover:border-brand-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Option 6: Split Button</CardTitle>
                <Badge variant="outline">Compact</Badge>
              </div>
              <p className="text-sm text-brand-neutral">
                Send button with dropdown for internal option
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChatInputMockup6 />
              <div className="text-xs text-brand-neutral space-y-1">
                <p>✅ Space efficient</p>
                <p>✅ Familiar pattern</p>
                <p>✅ Grouped functionality</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Option 1: Icon Button Next to Send
function ChatInputMockup1() {
  const [message, setMessage] = useState("");
  
  return (
    <div className="space-y-2">
      <div className="flex items-end gap-2 p-4 bg-muted/30 rounded-lg border border-border">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="min-h-[60px] resize-none"
        />
        <div className="flex gap-2 pb-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="outline"
                  className="shrink-0 border-amber-300 text-amber-600 hover:bg-amber-50 hover:border-amber-400"
                >
                  <Lock className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Add Internal Note</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <Button size="icon" className="shrink-0 bg-brand-primary hover:bg-brand-primary-dark">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// Option 2: Toggle Mode
function ChatInputMockup2() {
  const [message, setMessage] = useState("");
  const [isInternal, setIsInternal] = useState(false);
  
  return (
    <div className="space-y-2">
      <div className={cn(
        "p-4 rounded-lg border-2 transition-all",
        isInternal 
          ? "bg-amber-50/50 border-amber-300" 
          : "bg-muted/30 border-border"
      )}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {isInternal && (
              <Badge className="bg-amber-100 text-amber-700 border-amber-300">
                <Lock className="w-3 h-3 mr-1" />
                Internal Note
              </Badge>
            )}
          </div>
          <Button
            size="sm"
            variant={isInternal ? "default" : "outline"}
            onClick={() => setIsInternal(!isInternal)}
            className={cn(
              "transition-all",
              isInternal && "bg-amber-500 hover:bg-amber-600"
            )}
          >
            {isInternal ? <EyeOff className="w-4 h-4 mr-1" /> : <Eye className="w-4 h-4 mr-1" />}
            {isInternal ? "Internal" : "Public"}
          </Button>
        </div>
        <div className="flex items-end gap-2">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={isInternal ? "Type an internal note..." : "Type a message..."}
            className={cn(
              "min-h-[60px] resize-none",
              isInternal && "bg-white border-amber-200"
            )}
          />
          <Button size="icon" className="shrink-0 bg-brand-primary hover:bg-brand-primary-dark">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// Option 3: Dropdown Selector
function ChatInputMockup3() {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"public" | "internal">("public");
  
  return (
    <div className="space-y-2">
      <div className="flex items-end gap-2 p-4 bg-muted/30 rounded-lg border border-border">
        <div className="flex-1 space-y-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  {messageType === "internal" ? (
                    <>
                      <Lock className="w-4 h-4 text-amber-600" />
                      <span className="text-amber-700">Internal Note</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4 text-brand-primary" />
                      <span>Public Message</span>
                    </>
                  )}
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuItem onClick={() => setMessageType("public")}>
                <MessageCircle className="w-4 h-4 mr-2 text-brand-primary" />
                <div>
                  <div className="font-medium">Public Message</div>
                  <div className="text-xs text-brand-neutral">Visible to customer</div>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setMessageType("internal")}>
                <Lock className="w-4 h-4 mr-2 text-amber-600" />
                <div>
                  <div className="font-medium">Internal Note</div>
                  <div className="text-xs text-brand-neutral">Only for team</div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={messageType === "internal" ? "Type an internal note..." : "Type a message..."}
            className="min-h-[60px] resize-none"
          />
        </div>
        <Button size="icon" className="shrink-0 bg-brand-primary hover:bg-brand-primary-dark mb-[1px]">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

// Option 4: Floating Action Button
function ChatInputMockup4() {
  const [message, setMessage] = useState("");
  const [showInternalInput, setShowInternalInput] = useState(false);
  
  return (
    <div className="space-y-2 relative">
      {/* Main Input */}
      <div className="flex items-end gap-2 p-4 bg-muted/30 rounded-lg border border-border">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="min-h-[60px] resize-none"
        />
        <Button size="icon" className="shrink-0 bg-brand-primary hover:bg-brand-primary-dark">
          <Send className="w-4 h-4" />
        </Button>
      </div>
      
      {/* Floating Internal Note Button */}
      <div className="absolute -right-2 -bottom-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                className="h-12 w-12 rounded-full shadow-lg bg-amber-500 hover:bg-amber-600 border-2 border-white"
                onClick={() => setShowInternalInput(!showInternalInput)}
              >
                <StickyNote className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Add Internal Note</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Internal Note Popup */}
      {showInternalInput && (
        <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-300 animate-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between mb-2">
            <Badge className="bg-amber-500 text-white">
              <Lock className="w-3 h-3 mr-1" />
              Internal Note
            </Badge>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowInternalInput(false)}
            >
              ✕
            </Button>
          </div>
          <Textarea
            placeholder="Type an internal note..."
            className="min-h-[60px] resize-none bg-white border-amber-200"
          />
          <Button size="sm" className="mt-2 w-full bg-amber-500 hover:bg-amber-600">
            <Send className="w-4 h-4 mr-2" />
            Send Internal Note
          </Button>
        </div>
      )}
    </div>
  );
}

// Option 5: Keyboard Shortcut
function ChatInputMockup5() {
  const [message, setMessage] = useState("");
  
  return (
    <div className="space-y-2">
      <div className="flex items-end gap-2 p-4 bg-muted/30 rounded-lg border border-border">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message... (Ctrl+I for internal note)"
          className="min-h-[60px] resize-none"
        />
        <div className="flex gap-2 pb-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="outline"
                  className="shrink-0 border-amber-300 text-amber-600 hover:bg-amber-50 hover:border-amber-400 relative group"
                >
                  <Lock className="w-4 h-4" />
                  <kbd className="absolute -top-1 -right-1 px-1 py-0.5 text-[10px] bg-amber-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ⌘I
                  </kbd>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <div className="space-y-1">
                  <p>Add Internal Note</p>
                  <p className="text-xs text-brand-neutral">Ctrl/⌘ + I</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <Button size="icon" className="shrink-0 bg-brand-primary hover:bg-brand-primary-dark">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// Option 6: Split Button
function ChatInputMockup6() {
  const [message, setMessage] = useState("");
  
  return (
    <div className="space-y-2">
      <div className="flex items-end gap-2 p-4 bg-muted/30 rounded-lg border border-border">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="min-h-[60px] resize-none"
        />
        <div className="flex shrink-0 pb-2">
          <Button
            size="icon"
            className="rounded-r-none bg-brand-primary hover:bg-brand-primary-dark"
          >
            <Send className="w-4 h-4" />
          </Button>
          <DropdownMenu>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="icon"
                      className="rounded-l-none border-l border-white/20 w-8 bg-brand-primary hover:bg-brand-primary-dark"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent>
                  <p>More send options</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Lock className="w-4 h-4 mr-2 text-amber-600" />
                Send as Internal Note
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
