import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  ChevronDown,
  Building2,
  User,
} from "lucide-react";
import { AISearch } from "./AISearch";
import { DarkModeToggle } from "./DarkModeToggle";

interface TopNavbarProps {
  currentEnterprise?: string;
  onEnterpriseChange?: (enterprise: string) => void;
  isSidebarCollapsed?: boolean;
}

export default function TopNavbar({
  currentEnterprise = "Mamaearth Customer Care",
  onEnterpriseChange,
  isSidebarCollapsed = false,
}: TopNavbarProps) {
  const [selectedEnterprise, setSelectedEnterprise] = useState(
    currentEnterprise,
  );

  const enterprises = [
    "Mamaearth Customer Care",
    "TechCorp Solutions",
    "HealthFirst Medical",
    "EduTech Academy",
    "FinanceMax Services",
    "RetailPlus Commerce",
    "GreenEnergy Solutions",
  ];

  const handleEnterpriseSelect = (enterprise: string) => {
    setSelectedEnterprise(enterprise);
    onEnterpriseChange?.(enterprise);
  };

  return (
    <div className="w-full sticky mt-4 z-50 rounded-xl">
      <div className="h-full flex items-center justify-between px-6">
        {/* Left Section - Empty space for balance */}
        {/* <div className="flex items-center"> */}
        {/* This space is now used for potential breadcrumbs or page title if needed */}
        {/* </div> */}

        {/* Right Section - AI Chat, Dark Mode Toggle & User Profile */}

        {/* AI Chat Bar */}
        <AISearch />

        <div className="flex items-center gap-20">
          {/* Dark Mode Toggle */}
          <DarkModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="p-0 h-auto rounded-full hover:ring-2 hover:ring-brand-primary/20 transition-all"
              >
                <Avatar className="w-12 h-12 bg-gradient-to-br from-brand-accent to-emerald-600">
                  <AvatarFallback className="bg-transparent text-white font-semibold">
                    D
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-64 bg-card border border-border shadow-lg rounded-xl"
            >
              <div className="p-4 border-b border-border">
                <h4 className="font-semibold text-card-foreground">
                  Hi, Dasun Tharanga!
                </h4>
                <p className="text-sm text-muted-foreground">
                  dasun.t@hsenidmobile.com
                </p>
              </div>

              <div className="p-2">
                {/* Profile settings can be added here if needed */}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}