import React, { useState, useEffect } from "react";
import { useNavbar } from "../NavbarContext";
import { cn } from "../ui/utils";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Save, Bot, Settings, MessageSquare, Tag, Palette, Eye, FileText, Sparkles } from "lucide-react";
import { ChatbotCustomizationProvider, useChatbotCustomization } from "./ChatbotCustomizationContext";
import { ChatbotPreview } from "./ChatbotPreview";
import ChatBubbleTab from "./ChatBubbleTab";
import ChatWindowTab from "./ChatWindowTab";
import CustomizeFormTab from "./CustomizeFormTab";
import GeneralTab from "./GeneralTab";
import LabelsTab from "./LabelsTab";
import QuickRepliesTab from "./QuickRepliesTab";
import QuickRepliesSimpleTab from "./QuickRepliesSimpleTab";
import QuickRepliesMinimalTab from "./QuickRepliesMinimalTab";
import { QuickReplyManager } from "../quickReply/QuickReplyManager";
import { motion, AnimatePresence } from "motion/react";

type MainTabType = "chatbot" | "admin";
type ChatbotSubTabType = "popup" | "chatView" | "form" | "general";
type AdminSubTabType = "labels" | "quickReplies" | "quickRepliesSimple" | "quickRepliesMinimal";

interface TabConfig {
  chatbot: {
    label: string;
    icon: React.ReactNode;
    description: string;
    subTabs: {
      id: ChatbotSubTabType;
      label: string;
      icon: React.ReactNode;
      component: React.ComponentType;
      previewMode: "chat-bubble" | "chat-window" | "form" | "general";
    }[];
  };
  admin: {
    label: string;
    icon: React.ReactNode;
    description: string;
    subTabs: {
      id: AdminSubTabType;
      label: string;
      icon: React.ReactNode;
      component: React.ComponentType;
    }[];
  };
}

const tabConfig: TabConfig = {
  chatbot: {
    label: "ChatBot Settings",
    icon: <Bot className="w-5 h-5" />,
    description: "Customize your chatbot's appearance and behavior",
    subTabs: [
      {
        id: "popup",
        label: "Chatbot Popup",
        icon: <MessageSquare className="w-4 h-4" />,
        component: ChatBubbleTab,
        previewMode: "chat-bubble",
      },
      {
        id: "chatView",
        label: "Chat View",
        icon: <Eye className="w-4 h-4" />,
        component: ChatWindowTab,
        previewMode: "chat-window",
      },
      {
        id: "form",
        label: "Customize Form",
        icon: <FileText className="w-4 h-4" />,
        component: CustomizeFormTab,
        previewMode: "form",
      },
      {
        id: "general",
        label: "General",
        icon: <Sparkles className="w-4 h-4" />,
        component: GeneralTab,
        previewMode: "general",
      },
    ],
  },
  admin: {
    label: "Admin Settings",
    icon: <Settings className="w-5 h-5" />,
    description: "Manage labels, quick replies, and administrative features",
    subTabs: [
      {
        id: "labels",
        label: "Labels",
        icon: <Tag className="w-4 h-4" />,
        component: LabelsTab,
      },
      {
        id: "quickReplies",
        label: "Quick Replies",
        icon: <MessageSquare className="w-4 h-4" />,
        component: QuickReplyManager as React.ComponentType,
      },
      {
        id: "quickRepliesSimple",
        label: "Quick Replies (Simple)",
        icon: <MessageSquare className="w-4 h-4" />,
        component: QuickRepliesSimpleTab,
      },
      {
        id: "quickRepliesMinimal",
        label: "Quick Replies (Minimal)",
        icon: <MessageSquare className="w-4 h-4" />,
        component: QuickRepliesMinimalTab,
      },
    ],
  },
};

function CustomizePageContent() {
  const { hideNavbar } = useNavbar();
  const { saveAllSettings, hasUnsavedChanges } = useChatbotCustomization();
  
  // Get initial state from URL
  const getInitialState = (): { mainTab: MainTabType; chatbotSubTab: ChatbotSubTabType; adminSubTab: AdminSubTabType } => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const section = params.get("section") as MainTabType | null;
      const tab = params.get("tab");
      
      const mainTab = section === "admin" ? "admin" : "chatbot";
      
      if (mainTab === "chatbot") {
        const chatbotSubTab = (tab as ChatbotSubTabType) || "popup";
        return { mainTab, chatbotSubTab, adminSubTab: "labels" };
      } else {
        const adminSubTab = (tab as AdminSubTabType) || "labels";
        return { mainTab, chatbotSubTab: "popup", adminSubTab };
      }
    }
    return { mainTab: "chatbot", chatbotSubTab: "popup", adminSubTab: "labels" };
  };

  const [activeMainTab, setActiveMainTab] = useState<MainTabType>(getInitialState().mainTab);
  const [activeChatbotSubTab, setActiveChatbotSubTab] = useState<ChatbotSubTabType>(getInitialState().chatbotSubTab);
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<AdminSubTabType>(getInitialState().adminSubTab);

  // Update URL when tabs change
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("section", activeMainTab);
      
      if (activeMainTab === "chatbot") {
        params.set("tab", activeChatbotSubTab);
      } else {
        params.set("tab", activeAdminSubTab);
      }
      
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, "", newUrl);
    }
  }, [activeMainTab, activeChatbotSubTab, activeAdminSubTab]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle if not in input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      const currentConfig = tabConfig[activeMainTab];
      const currentSubTabs = currentConfig.subTabs;
      const activeSubTab = activeMainTab === "chatbot" ? activeChatbotSubTab : activeAdminSubTab;
      const currentIndex = currentSubTabs.findIndex((tab) => tab.id === activeSubTab);

      // Arrow keys for sub-tab navigation
      if (e.key === "ArrowRight" && currentIndex < currentSubTabs.length - 1) {
        e.preventDefault();
        const nextTab = currentSubTabs[currentIndex + 1];
        if (activeMainTab === "chatbot") {
          setActiveChatbotSubTab(nextTab.id as ChatbotSubTabType);
        } else {
          setActiveAdminSubTab(nextTab.id as AdminSubTabType);
        }
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        e.preventDefault();
        const prevTab = currentSubTabs[currentIndex - 1];
        if (activeMainTab === "chatbot") {
          setActiveChatbotSubTab(prevTab.id as ChatbotSubTabType);
        } else {
          setActiveAdminSubTab(prevTab.id as AdminSubTabType);
        }
      }
      
      // Tab key for main tab switching (Ctrl/Cmd + Tab)
      if (e.key === "Tab" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setActiveMainTab(activeMainTab === "chatbot" ? "admin" : "chatbot");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMainTab, activeChatbotSubTab, activeAdminSubTab]);

  const handleSaveChanges = () => {
    saveAllSettings();
  };

  const handleMainTabChange = (tab: MainTabType) => {
    setActiveMainTab(tab);
  };

  const handleSubTabChange = (subTab: ChatbotSubTabType | AdminSubTabType) => {
    if (activeMainTab === "chatbot") {
      setActiveChatbotSubTab(subTab as ChatbotSubTabType);
    } else {
      setActiveAdminSubTab(subTab as AdminSubTabType);
    }
  };

  const currentMainConfig = tabConfig[activeMainTab];
  const activeSubTab = activeMainTab === "chatbot" ? activeChatbotSubTab : activeAdminSubTab;
  const currentSubTabConfig = currentMainConfig.subTabs.find((tab) => tab.id === activeSubTab);
  const CurrentComponent = currentSubTabConfig?.component;

  // Get preview mode for chatbot tabs
  const getPreviewMode = () => {
    if (activeMainTab === "chatbot") {
      const chatbotTab = tabConfig.chatbot.subTabs.find((tab) => tab.id === activeChatbotSubTab);
      return chatbotTab?.previewMode || "chat-window";
    }
    return "chat-window";
  };

  return (
    <div className="flex-1 w-full overflow-auto">
      <div className={cn("w-full space-y-6 p-4 sm:p-6 lg:p-8", hideNavbar && "pt-0")}>
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-brand-neutral-dark mb-2">
              Customization
            </h1>
            <p className="text-brand-neutral">
              Customize your chatbot's appearance and manage administrative settings
            </p>
          </div>
          <div className="flex items-center gap-3">
            {hasUnsavedChanges && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-lg">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </div>
                <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  Unsaved changes
                </span>
              </div>
            )}
            <Button
              onClick={handleSaveChanges}
              className="flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
              disabled={!hasUnsavedChanges}
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Save All Changes</span>
              <span className="sm:hidden">Save</span>
            </Button>
          </div>
        </div>

        {/* Main Section Tabs */}
        <Card className="border-border/70 shadow-sm">
          <CardContent className="p-6">
            {/* Top-level Tabs - Underline Style (Option 1) */}
            <div className="flex items-center gap-6 border-b border-transparent pb-4 mb-6">
              {(Object.keys(tabConfig) as MainTabType[]).map((tabKey) => {
                const tab = tabConfig[tabKey];
                const isActive = activeMainTab === tabKey;
                
                return (
                  <button
                    key={tabKey}
                    onClick={() => handleMainTabChange(tabKey)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 transition-all duration-200 border-b-2 -mb-4",
                      isActive
                        ? "border-brand-primary text-brand-primary"
                        : "border-transparent text-brand-neutral hover:text-brand-primary"
                    )}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sub Tabs - Using shadcn Tabs */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMainTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeMainTab === "chatbot" ? (
                  /* ChatBot Settings Sub-Tabs */
                  <Tabs 
                    value={activeChatbotSubTab} 
                    onValueChange={(value) => setActiveChatbotSubTab(value as ChatbotSubTabType)}
                  >
                    <TabsList>
                      {tabConfig.chatbot.subTabs.map((subTab) => (
                        <TabsTrigger key={subTab.id} value={subTab.id} className="flex items-center gap-2">
                          {subTab.icon}
                          <span>{subTab.label}</span>
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {tabConfig.chatbot.subTabs.map((subTab) => {
                      const Component = subTab.component;
                      return (
                        <TabsContent key={subTab.id} value={subTab.id}>
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Settings Content - Takes 2 columns */}
                            <div className="lg:col-span-2">
                              <Card className="border-border/70 shadow-sm">
                                <CardContent className="p-6">
                                  <Component />
                                </CardContent>
                              </Card>
                            </div>

                            {/* Preview Column */}
                            <div className="lg:col-span-1">
                              <Card className="border-border/70 shadow-sm h-fit sticky top-6">
                                <CardContent className="p-4">
                                  <div className="mb-3">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Palette className="w-4 h-4 text-brand-primary" />
                                      <h3 className="text-brand-neutral-dark">Live Preview</h3>
                                    </div>
                                    <p className="text-xs text-brand-neutral">
                                      See changes in real-time
                                    </p>
                                  </div>
                                  <div className="min-h-[400px] bg-background rounded-lg border border-border/50 overflow-hidden">
                                    <ChatbotPreview viewMode={subTab.previewMode} />
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        </TabsContent>
                      );
                    })}
                  </Tabs>
                ) : (
                  /* Admin Settings Sub-Tabs */
                  <Tabs 
                    value={activeAdminSubTab} 
                    onValueChange={(value) => setActiveAdminSubTab(value as AdminSubTabType)}
                  >
                    <TabsList>
                      {tabConfig.admin.subTabs.map((subTab) => (
                        <TabsTrigger key={subTab.id} value={subTab.id} className="flex items-center gap-2">
                          {subTab.icon}
                          <span>{subTab.label}</span>
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {tabConfig.admin.subTabs.map((subTab) => {
                      const Component = subTab.component;
                      return (
                        <TabsContent key={subTab.id} value={subTab.id}>
                          <Card className="border-border/70 shadow-sm">
                            <CardContent className="p-6">
                              <Component />
                            </CardContent>
                          </Card>
                        </TabsContent>
                      );
                    })}
                  </Tabs>
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Keyboard Shortcuts Help */}
        <div className="text-xs text-brand-neutral text-center py-4 space-y-1">
          <p>
            <kbd className="px-2 py-1 bg-brand-secondary rounded text-brand-neutral-dark">←</kbd>
            {" "}
            <kbd className="px-2 py-1 bg-brand-secondary rounded text-brand-neutral-dark">→</kbd>
            {" "}
            Navigate sub-tabs
            {" · "}
            <kbd className="px-2 py-1 bg-brand-secondary rounded text-brand-neutral-dark">Ctrl/Cmd</kbd>
            {" + "}
            <kbd className="px-2 py-1 bg-brand-secondary rounded text-brand-neutral-dark">Tab</kbd>
            {" "}
            Switch main tabs
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CustomizePage() {
  return (
    <ChatbotCustomizationProvider>
      <CustomizePageContent />
    </ChatbotCustomizationProvider>
  );
}