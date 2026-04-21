/*
 * (C) Copyright 2010-2025 year hSenid Mobile Solutions (Pvt) Limited.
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
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import PermissionNotAvailable from "./PermissionNotAvailable";
import ChatHistoryNotEnabled from "./ChatHistoryNotEnabled";
import { Badge } from "./ui/badge";
import { ShieldAlert, MessageCircle, Code, Eye } from "lucide-react";

export default function EmptyStateShowcase() {
  const [activeView, setActiveView] = useState<"permission" | "chat-history">("permission");

  const codeExamples = {
    permission: `import PermissionNotAvailable from "./components/PermissionNotAvailable";

// Basic usage
<PermissionNotAvailable />

// With custom props
<PermissionNotAvailable
  feature="Conversation Analytics"
  onBack={() => navigate("/dashboard")}
  onContactSupport={() => openSupportDialog()}
/>`,
    chatHistory: `import ChatHistoryNotEnabled from "./components/ChatHistoryNotEnabled";

// Basic usage
<ChatHistoryNotEnabled />

// With custom props
<ChatHistoryNotEnabled
  salesAdminEmail="sales@company.com"
  onContactSales={() => openContactDialog()}
/>`
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-semibold text-foreground">
              Empty State Components
            </h1>
            <Badge className="bg-brand-primary text-white">
              Redesigned
            </Badge>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Modern, elegant empty state components for permission restrictions and feature unavailability. 
            Built with Motion animations, responsive design, and full dark mode support.
          </p>
        </div>

        {/* Component Selector */}
        <Card className="p-6">
          <div className="flex flex-wrap gap-3 mb-6">
            <Button
              onClick={() => setActiveView("permission")}
              variant={activeView === "permission" ? "default" : "outline"}
              className={activeView === "permission" ? "bg-brand-primary hover:bg-brand-primary-dark" : ""}
            >
              <ShieldAlert className="w-4 h-4 mr-2" />
              Permission Not Available
            </Button>
            <Button
              onClick={() => setActiveView("chat-history")}
              variant={activeView === "chat-history" ? "default" : "outline"}
              className={activeView === "chat-history" ? "bg-brand-primary hover:bg-brand-primary-dark" : ""}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat History Not Enabled
            </Button>
          </div>

          {/* Tabs for Preview and Code */}
          <Tabs defaultValue="preview" className="w-full">
            <TabsList className="w-full justify-start mb-4">
              <TabsTrigger value="preview" className="gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </TabsTrigger>
              <TabsTrigger value="code" className="gap-2">
                <Code className="w-4 h-4" />
                Usage
              </TabsTrigger>
            </TabsList>

            <TabsContent value="preview" className="mt-0">
              <div className="border border-border rounded-lg overflow-hidden bg-muted/20">
                {activeView === "permission" ? (
                  <PermissionNotAvailable
                    feature="Advanced Analytics Dashboard"
                    onBack={() => alert("Back clicked")}
                    onContactSupport={() => alert("Contact support clicked")}
                  />
                ) : (
                  <ChatHistoryNotEnabled
                    salesAdminEmail="sales@hellosprout.ai"
                    onContactSales={() => alert("Contact sales clicked")}
                  />
                )}
              </div>
            </TabsContent>

            <TabsContent value="code" className="mt-0">
              <div className="bg-slate-900 dark:bg-slate-950 rounded-lg p-6 overflow-x-auto">
                <pre className="text-slate-100 text-sm">
                  <code>{codeExamples[activeView]}</code>
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6 border-brand-primary/20 hover:border-brand-primary/40 transition-all">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground">Motion Animations</h3>
              <p className="text-sm text-muted-foreground">
                Smooth, spring-based animations for delightful UX
              </p>
            </div>
          </Card>

          <Card className="p-6 border-brand-primary/20 hover:border-brand-primary/40 transition-all">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground">Fully Customizable</h3>
              <p className="text-sm text-muted-foreground">
                Props for feature names, callbacks, and email addresses
              </p>
            </div>
          </Card>

          <Card className="p-6 border-brand-primary/20 hover:border-brand-primary/40 transition-all">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground">Dark Mode Ready</h3>
              <p className="text-sm text-muted-foreground">
                Uses CSS variables for seamless theme switching
              </p>
            </div>
          </Card>

          <Card className="p-6 border-brand-primary/20 hover:border-brand-primary/40 transition-all">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground">Responsive Design</h3>
              <p className="text-sm text-muted-foreground">
                Adapts beautifully from mobile to desktop
              </p>
            </div>
          </Card>
        </div>

        {/* Design Details */}
        <Card className="p-8 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-accent/5 border-brand-primary/20">
          <h2 className="text-xl font-semibold text-foreground mb-4">Design Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Permission Not Available</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Clear visual hierarchy with animated shield icon</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Destructive color scheme indicates restriction</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Contextual help section explains the situation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Dual CTAs: Go Back and Contact Support</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Chat History Not Enabled</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Page header maintains navigation context</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Feature benefits grid shows value proposition</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Prominent CTA drives conversion to sales</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-primary mt-1">•</span>
                  <span>Response time indicator sets expectations</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
