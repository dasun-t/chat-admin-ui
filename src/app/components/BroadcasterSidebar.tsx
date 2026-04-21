import React, { useState } from "react";
import { cn } from "./ui/utils";
import { motion } from "motion/react";
import {
  BarChart3,
  Send,
  Users,
  FileText,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronLeft,
  Radio,
  Target,
  Calendar,
  Database,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import sproutLogo from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";
import sproutIcon from "figma:asset/ea13b30d62ea2caed32a26beaef6d452585902e9.png";

interface BroadcasterSidebarProps {
  activeItem: string;
  onNavigate: (itemId: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onBackToSprout: () => void;
}

const broadcasterNavItems = [
  {
    id: "dashboard",
    icon: BarChart3,
    label: "Dashboard",
  },
  {
    id: "campaigns",
    icon: Send,
    label: "Campaigns",
  },
  {
    id: "templates",
    icon: FileText,
    label: "Templates", 
  },
  {
    id: "reports",
    icon: BarChart3,
    label: "Reports",
  },
  {
    id: "integration",
    icon: Radio,
    label: "Integration",
  },
  {
    id: "contacts",
    icon: Users,
    label: "Contacts",
  },
  {
    id: "scheduler",
    icon: Calendar,
    label: "Scheduler",
  },
  {
    id: "audience",
    icon: Target,
    label: "Audience",
  },
  {
    id: "database",
    icon: Database,
    label: "Database",
  },
];

export default function BroadcasterSidebar({
  activeItem,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
  onBackToSprout,
}: BroadcasterSidebarProps) {
  return (
    <motion.div
      className={cn(
        "fixed left-4 top-4 bottom-4 bg-white rounded-2xl shadow-2xl border border-border z-50 transition-all duration-300 ease-in-out flex flex-col",
        isCollapsed ? "w-16" : "w-64"
      )}
      initial={false}
      animate={{
        width: isCollapsed ? 64 : 256,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header */}
      <div className={cn("p-4 border-b border-border", isCollapsed && "px-2")}>
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3"
            >
              <img
                src={sproutLogo}
                alt="Sprout"
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-brand-neutral-dark">
                  Broadcaster
                </span>
                <span className="text-xs text-brand-neutral">
                  Campaign Center
                </span>
              </div>
            </motion.div>
          )}
          
          {isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center w-full"
            >
              <img
                src={sproutIcon}
                alt="Sprout"
                className="h-8 w-8 object-contain"
              />
            </motion.div>
          )}
          
          {!isCollapsed && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              className="h-8 w-8 p-0 text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/5"
            >
              <PanelLeftClose className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        {isCollapsed && (
          <div className="mt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              className="h-8 w-8 p-0 text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/5 mx-auto flex"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Back to Sprout Button */}
      <div className={cn("px-4 py-2", isCollapsed && "px-2")}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onBackToSprout}
          className={cn(
            "w-full justify-start gap-3 text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/5",
            isCollapsed && "justify-center p-2"
          )}
        >
          <ChevronLeft className="h-4 w-4" />
          {!isCollapsed && (
            <span className="text-sm">Back to Sprout</span>
          )}
        </Button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {broadcasterNavItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.id;

          return (
            <motion.div key={item.id} layout>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "w-full justify-start gap-3 transition-all duration-200",
                  isCollapsed ? "justify-center p-2" : "px-3 py-2",
                  isActive
                    ? "bg-brand-primary text-white hover:bg-brand-primary-dark hover:text-white"
                    : "text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/5"
                )}
              >
                <IconComponent className="h-5 w-5 flex-shrink-0" />
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-sm truncate"
                  >
                    {item.label}
                  </motion.span>
                )}
              </Button>
            </motion.div>
          );
        })}
      </nav>

      {/* Profile Section */}
      <div className={cn("p-4 border-t border-border", isCollapsed && "px-2")}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "w-full justify-start gap-3 hover:bg-brand-primary/5",
                isCollapsed && "justify-center p-2"
              )}
            >
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarFallback className="bg-brand-primary text-white text-sm">
                  AD
                </AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-col items-start min-w-0"
                >
                  <span className="text-sm font-medium text-brand-neutral-dark truncate">
                    Admin User
                  </span>
                  <span className="text-xs text-brand-neutral truncate">
                    Broadcaster
                  </span>
                </motion.div>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-red-600">
              <LogOut className="h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
}