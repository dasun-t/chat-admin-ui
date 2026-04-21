/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 */
"use client";

import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ChatSessionSeparator } from "./ChatSessionSeparator";
import { ChatSessionSeparatorOptionB } from "./ChatSessionSeparatorOptionB";
import { ChatSessionSeparatorOptionC } from "./ChatSessionSeparatorOptionC";
import { ChatMessageSession } from "../layouts/Conversations";
import { MessageCircle, User, Bot, Calendar } from "lucide-react";

// Mock data for different scenarios
const createMockSession = (
  personaName: string,
  agentId?: string,
  date?: Date
): ChatMessageSession[] => {
  return [
    {
      id: Math.random().toString(),
      message: "Hello!",
      created_on: date || new Date(),
      persona_name: personaName,
      sender_type: "bot",
    },
    {
      id: Math.random().toString(),
      message: "How can I help?",
      created_on: date || new Date(),
      persona_name: personaName,
      sender_type: "bot",
    },
  ];
};

export default function ChatSessionSeparatorShowcase() {
  const [selectedDesign, setSelectedDesign] = useState<"current" | "b" | "c">("b");

  // Mock sessions for different time periods
  const todaySession = createMockSession("Sales Assistant", "John Doe");
  const yesterdaySession = createMockSession(
    "Support Bot",
    "Jane Smith",
    new Date(Date.now() - 86400000)
  );
  const lastWeekSession = createMockSession(
    "Customer Care",
    undefined,
    new Date(Date.now() - 5 * 86400000)
  );
  const oldSession = createMockSession(
    "Product Guide",
    "Alex Johnson",
    new Date(Date.now() - 30 * 86400000)
  );

  const currentSessionMock = { current_agent_id: "John Doe" };

  const renderSeparator = (
    session: ChatMessageSession[],
    index: number,
    currentSession?: any
  ) => {
    switch (selectedDesign) {
      case "current":
        return (
          <ChatSessionSeparator
            index={index}
            chatMessageSession={session}
            currentSession={currentSession}
          />
        );
      case "b":
        return (
          <ChatSessionSeparatorOptionB
            index={index}
            chatMessageSession={session}
            currentSession={currentSession}
          />
        );
      case "c":
        return (
          <ChatSessionSeparatorOptionC
            index={index}
            chatMessageSession={session}
            currentSession={currentSession}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl text-foreground">Chat Session Separator Redesign</h1>
        <p className="text-muted-foreground">
          Compare different design options for chat session separators
        </p>
      </div>

      {/* Design Selector */}
      <Card className="p-6 space-y-4">
        <h2 className="text-xl text-card-foreground">Select Design Option</h2>
        <div className="flex flex-wrap gap-3">
          <Button
            variant={selectedDesign === "current" ? "default" : "outline"}
            onClick={() => setSelectedDesign("current")}
          >
            Current Design
          </Button>
          <Button
            variant={selectedDesign === "b" ? "default" : "outline"}
            onClick={() => setSelectedDesign("b")}
          >
            Option B: Modern Divider
          </Button>
          <Button
            variant={selectedDesign === "c" ? "default" : "outline"}
            onClick={() => setSelectedDesign("c")}
          >
            Option C: Timeline Style
          </Button>
        </div>
      </Card>

      {/* Design Info */}
      <Card className="p-6 space-y-4">
        <h2 className="text-xl text-card-foreground">
          {selectedDesign === "current"
            ? "Current Design"
            : selectedDesign === "b"
            ? "Option B: Modern Divider Style"
            : "Option C: Timeline Style"}
        </h2>
        
        {selectedDesign === "current" && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              The current design uses a card-based approach with all information contained in a single box.
            </p>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-foreground">Issues:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Heavy visual weight with full-width background</li>
                <li>Uses gray colors instead of semantic tokens</li>
                <li>Thick borders (2px) that feel dated</li>
                <li>All info stacked vertically takes up more space</li>
              </ul>
            </div>
          </div>
        )}

        {selectedDesign === "b" && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              A cleaner, more subtle approach with horizontal dividers and centered information.
            </p>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-foreground">Features:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Thin 1px divider lines using semantic <code className="bg-muted px-1 py-0.5 rounded">border-border</code></li>
                <li>Date badge with subtle background</li>
                <li>Icons for better visual communication (Calendar, Bot, User)</li>
                <li>Centered layout with proper spacing</li>
                <li>More breathing room, less visual weight</li>
                <li>Uses bullet separator (•) for inline info</li>
              </ul>
            </div>
          </div>
        )}

        {selectedDesign === "c" && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Timeline-inspired design that shows conversation flow like events in a timeline.
            </p>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-foreground">Features:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Vertical timeline with animated dot on the left</li>
                <li>Card-based design with hover effects</li>
                <li>Two-tone dot (outer ring + inner circle) for emphasis</li>
                <li>Vertical line connecting sessions</li>
                <li>"Session started" label for clarity</li>
                <li>Compact card with all info inside</li>
                <li>Great for showing conversation history flow</li>
              </ul>
            </div>
          </div>
        )}
      </Card>

      {/* Live Preview */}
      <Card className="p-6 space-y-4">
        <h2 className="text-xl text-card-foreground">Live Preview</h2>
        <p className="text-sm text-muted-foreground">
          See how the separator looks in different scenarios:
        </p>
        
        <div className="bg-muted/30 rounded-lg p-4 space-y-2">
          {/* Mock Chat Messages */}
          <div className="bg-card rounded-lg p-3 max-w-md">
            <div className="flex items-start gap-2">
              <Bot className="w-4 h-4 text-brand-primary mt-1" />
              <div>
                <p className="text-sm text-foreground">Welcome! How can I help you today?</p>
                <span className="text-xs text-muted-foreground">10:30 AM</span>
              </div>
            </div>
          </div>

          {/* Separator - Today with Agent */}
          {renderSeparator(todaySession, 0, currentSessionMock)}

          <div className="bg-card rounded-lg p-3 max-w-md ml-auto">
            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-accent mt-1" />
              <div>
                <p className="text-sm text-foreground">I need help with my order</p>
                <span className="text-xs text-muted-foreground">10:31 AM</span>
              </div>
            </div>
          </div>

          {/* Separator - Yesterday */}
          {renderSeparator(yesterdaySession, 1, { current_agent_id: "Jane Smith" })}

          <div className="bg-card rounded-lg p-3 max-w-md">
            <div className="flex items-start gap-2">
              <Bot className="w-4 h-4 text-brand-primary mt-1" />
              <div>
                <p className="text-sm text-foreground">I can help you track your order</p>
                <span className="text-xs text-muted-foreground">Yesterday</span>
              </div>
            </div>
          </div>

          {/* Separator - Last Week (No Agent) */}
          {renderSeparator(lastWeekSession, 2)}

          <div className="bg-card rounded-lg p-3 max-w-md ml-auto">
            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-accent mt-1" />
              <div>
                <p className="text-sm text-foreground">What are your business hours?</p>
                <span className="text-xs text-muted-foreground">5 days ago</span>
              </div>
            </div>
          </div>

          {/* Separator - Old Session */}
          {renderSeparator(oldSession, 3, { current_agent_id: "Alex Johnson" })}

          <div className="bg-card rounded-lg p-3 max-w-md">
            <div className="flex items-start gap-2">
              <Bot className="w-4 h-4 text-brand-primary mt-1" />
              <div>
                <p className="text-sm text-foreground">We're open Monday-Friday, 9 AM to 6 PM</p>
                <span className="text-xs text-muted-foreground">30 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Comparison Table */}
      <Card className="p-6 space-y-4">
        <h2 className="text-xl text-card-foreground">Design Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-foreground">Feature</th>
                <th className="text-left py-2 px-3 text-foreground">Current</th>
                <th className="text-left py-2 px-3 text-foreground">Option B</th>
                <th className="text-left py-2 px-3 text-foreground">Option C</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-3 text-muted-foreground">Visual Weight</td>
                <td className="py-3 px-3 text-destructive">Heavy</td>
                <td className="py-3 px-3 text-accent">Light</td>
                <td className="py-3 px-3 text-foreground">Medium</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-3 text-muted-foreground">Space Efficiency</td>
                <td className="py-3 px-3 text-foreground">Medium</td>
                <td className="py-3 px-3 text-accent">Good</td>
                <td className="py-3 px-3 text-foreground">Good</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-3 text-muted-foreground">Semantic Tokens</td>
                <td className="py-3 px-3 text-destructive">No</td>
                <td className="py-3 px-3 text-accent">Yes</td>
                <td className="py-3 px-3 text-accent">Yes</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-3 text-muted-foreground">Modern Look</td>
                <td className="py-3 px-3 text-foreground">★★☆☆☆</td>
                <td className="py-3 px-3 text-accent">★★★★★</td>
                <td className="py-3 px-3 text-accent">★★★★☆</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-3 text-muted-foreground">Timeline Feel</td>
                <td className="py-3 px-3 text-destructive">No</td>
                <td className="py-3 px-3 text-foreground">Subtle</td>
                <td className="py-3 px-3 text-accent">Strong</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-3 text-muted-foreground">Readability</td>
                <td className="py-3 px-3 text-accent">Good</td>
                <td className="py-3 px-3 text-accent">Excellent</td>
                <td className="py-3 px-3 text-accent">Good</td>
              </tr>
              <tr>
                <td className="py-3 px-3 text-muted-foreground">Animation</td>
                <td className="py-3 px-3 text-foreground">Fade + Slide</td>
                <td className="py-3 px-3 text-foreground">Fade + Slide</td>
                <td className="py-3 px-3 text-accent">Fade + Slide + Dot</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recommendation */}
      <Card className="p-6 space-y-4 bg-brand-secondary/30 border-brand-primary/20">
        <h2 className="text-xl text-card-foreground">Recommendation</h2>
        <div className="space-y-3">
          <p className="text-sm text-foreground">
            <strong>Option B (Modern Divider)</strong> is recommended for most use cases because:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
            <li>Cleanest, most modern appearance</li>
            <li>Uses semantic design tokens throughout</li>
            <li>Excellent readability with proper spacing</li>
            <li>Subtle and doesn't compete with chat messages</li>
            <li>Works well in both light and dark modes</li>
          </ul>
          
          <p className="text-sm text-foreground mt-4">
            <strong>Option C (Timeline)</strong> is great if you want to:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
            <li>Emphasize the flow of conversation history</li>
            <li>Create a more structured, event-based feel</li>
            <li>Add visual interest with the timeline dots</li>
            <li>Show clear session boundaries</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
