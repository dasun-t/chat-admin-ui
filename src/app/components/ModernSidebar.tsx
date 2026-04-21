import React, { useState } from "react";
import { cn } from "./ui/utils";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Bot,
  Code2,
  Radio,
  Users,
  MessageCircle,
  FileText,
  Palette,
  Settings2,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Building,
  Building2,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  User,
  Send,
  Files,
  BarChart3,
  ArrowLeft,
  CreditCard,
  UserCog,
  RefreshCw,
  Wifi,
  WifiOff,
  BrainCircuit,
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
import friesIcon from "figma:asset/210a9ceaebd684f1ef2d7a3791f8db97ae5b6afa.png";
import { SidebarInternalSupport } from "./e2e/SidebarInternalSupport";
import { SidebarDarkModeToggle } from "./SidebarDarkModeToggle";
import { InternalChatPopover } from "./e2e/InternalChatPopover";
import { useInternalConsultation } from "../hooks/useInternalConsultation";
import { useInternalPersonaContext } from "../contexts/InternalPersonaContext";
import type { InternalPersona } from "../types/internal-persona";
import { toast } from "sonner@2.0.3";

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  isActive?: boolean;
}

export type AgentConnectionStatusType = 'PENDING' | 'SUCCESS' | 'ERROR';

// Mobile Sidebar Pull Tab Component with Draggable Position
function MobileSidebarTab({ onClick }: { onClick: () => void }) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(() => {
    // Load saved position from localStorage, default to top-20 (80px)
    const saved = localStorage.getItem('mobileSidebarTabPosition');
    return saved ? parseInt(saved) : 80;
  });
  const [dragStart, setDragStart] = useState({ y: 0, initialTop: 0 });

  const handleDragStart = (clientY: number) => {
    setIsDragging(true);
    setDragStart({ y: clientY, initialTop: position });
  };

  const handleDragMove = (clientY: number) => {
    if (!isDragging) return;
    
    const deltaY = clientY - dragStart.y;
    const newTop = dragStart.initialTop + deltaY;
    
    // Constrain within viewport (with some padding)
    const minTop = 60; // Below top navbar area
    const maxTop = window.innerHeight - 80 - 60; // Above bottom (80px is tab height)
    
    const constrainedTop = Math.max(minTop, Math.min(maxTop, newTop));
    setPosition(constrainedTop);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    // Save position to localStorage
    localStorage.setItem('mobileSidebarTabPosition', position.toString());
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientY);
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleDragMove(e.clientY);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientY);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging) {
      e.preventDefault(); // Prevent scrolling while dragging
      handleDragMove(e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  // Add/remove event listeners
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, dragStart]);

  return (
    <>
      {/* Drag indicator - blue dashed line on left edge when dragging */}
      {isDragging && (
        <div className="fixed left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-brand-primary to-transparent opacity-50 z-[49] pointer-events-none md:hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 border-l-2 border-dashed border-brand-primary animate-pulse" />
        </div>
      )}
      
      <button
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onClick={(e) => {
          // Only trigger onClick if not dragging (prevent click during drag)
          if (!isDragging) {
            onClick();
          }
        }}
        className={cn(
          "fixed left-0 z-50 md:hidden w-10 h-20 bg-card border border-l-0 border-border rounded-r-lg shadow-lg flex items-center justify-center transition-all duration-200",
          isDragging 
            ? "cursor-grabbing scale-110 shadow-2xl border-brand-primary bg-brand-secondary" 
            : "cursor-grab hover:bg-muted active:scale-95"
        )}
        style={{ top: `${position}px` }}
        aria-label="Open sidebar (draggable)"
      >
        {isDragging ? (
          // Show drag indicator (three horizontal lines) when dragging
          <div className="flex flex-col gap-1">
            <div className="w-4 h-0.5 bg-brand-primary rounded" />
            <div className="w-4 h-0.5 bg-brand-primary rounded" />
            <div className="w-4 h-0.5 bg-brand-primary rounded" />
          </div>
        ) : (
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        )}
      </button>
    </>
  );
}

interface ModernSidebarProps {
  activeItem?: string;
  onNavigate?: (itemId: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  currentEnterprise?: string;
  onEnterpriseClick?: () => void;
  showEnterpriseSidebar?: boolean;
  showProfileInSidebar?: boolean;
  onEnterBroadcaster?: () => void;
  broadcasterMode?: boolean;
  onBackToSprout?: () => void;
  organizationMode?: boolean;
  onOrganizationSettings?: () => void;
  onBackFromOrganization?: () => void;
  connectionStatus?: AgentConnectionStatusType;
  agentEmail?: string;
  isReconnecting?: boolean;
  reconnectAttempts?: number;
  maxReconnectAttempts?: number;
  onManualReconnect?: () => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function ModernSidebar({
  activeItem = "dashboard",
  onNavigate,
  isCollapsed = false,
  onToggleCollapse,
  currentEnterprise = "Mamaearth Customer Care",
  onEnterpriseClick,
  showEnterpriseSidebar = false,
  showProfileInSidebar = false,
  onEnterBroadcaster,
  broadcasterMode = false,
  onBackToSprout,
  organizationMode = false,
  onOrganizationSettings,
  onBackFromOrganization,
  connectionStatus = 'SUCCESS',
  agentEmail = 'dasun.t@hsenidmobile.com',
  isReconnecting = false,
  reconnectAttempts = 0,
  maxReconnectAttempts = 5,
  onManualReconnect,
  isMobileOpen = false,
  onMobileClose,
}: ModernSidebarProps) {
  const [userDropdownOpen, setUserDropdownOpen] =
    useState(false);
  const [selectedPersona, setSelectedPersona] = useState<InternalPersona | null>(null);
  
  // Mock unread conversations count
  const [unreadConversations] = useState(5);

  // Use context for persona selection
  const { selectPersona } = useInternalPersonaContext();

  // Internal consultation hook
  const {
    isPopoverOpen,
    messages,
    startConsultation,
    sendMessage: sendConsultationMessage,
    closeConsultation,
  } = useInternalConsultation();

  // Handle internal persona selection
  const handlePersonaSelect = (persona: InternalPersona) => {
    setSelectedPersona(persona);
    // Check if on conversations page
    const isConversationsPage = activeItem === "conversations";
    
    if (isConversationsPage) {
      // Use context to trigger opening in ConversationView
      selectPersona(persona, undefined);
    } else {
      // Open in popover mode directly for other pages
      startConsultation(
        persona,
        "sidebar-quick-consult",
        "current-agent-id", // In real app, get from auth
        undefined,
        false // Popover for non-conversation pages
      );
    }
    toast.success(`Opening consultation with ${persona.name}`);
  };

  const handleCloseConsultation = () => {
    closeConsultation();
    setSelectedPersona(null);
  };

  const handleMessageClick = (messageContent: string) => {
    // Copy to clipboard and notify user
    navigator.clipboard.writeText(messageContent);
    toast.success("Response copied to clipboard!");
  };

  // Navigation items based on mode
  const navItems: NavItem[] = organizationMode
    ? [
        {
          id: "enterprises",
          label: "Enterprises",
          icon: Building2,
        },
        { id: "users", label: "Users", icon: Users },
        { id: "billing", label: "Billing", icon: CreditCard },
        { id: "analytics", label: "Analytics", icon: BarChart3 },
        { id: "usersCopy", label: "Users (copy)", icon: UserCog },
        { id: "billingCopy", label: "Billing (copy)", icon: CreditCard },
      ]
    : broadcasterMode
    ? [
        {
          id: "dashboard",
          label: "Dashboard",
          icon: LayoutDashboard,
        },
        { id: "campaign", label: "Campaign", icon: Send },
        { id: "templates", label: "Templates", icon: Files },
        { id: "reports", label: "Reports", icon: BarChart3 },
        {
          id: "integration",
          label: "Integration",
          icon: Code2,
        },
        { id: "contacts", label: "Contacts", icon: Users },
      ]
    : [
        {
          id: "dashboard",
          label: "Dashboard",
          icon: LayoutDashboard,
        },
        { id: "chatbots", label: "My Chatbots", icon: Bot },
        {
          id: "integration",
          label: "Test & Integration",
          icon: Code2,
        },
        {
          id: "broadcaster",
          label: "Broadcaster",
          icon: Radio,
        },
        {
          id: "contacts",
          label: "Contacts & Leads",
          icon: Users,
        },
        {
          id: "conversations",
          label: "Conversations",
          icon: MessageCircle,
        },
        { id: "inquiries", label: "Inquiries", icon: FileText },
        { id: "aiConsultations", label: "AI Consultations", icon: BrainCircuit },
        { id: "customize", label: "Customize", icon: Palette },
      ];

  // User profile data
  const userProfile = {
    name: "David Miller",
    role: "Agent",
    initials: "D",
  };

  // Connection status helpers
  const getStatusColor = () => {
    if (isReconnecting) {
      return 'ring-orange-400';
    }
    if (connectionStatus === 'ERROR' && reconnectAttempts >= maxReconnectAttempts) {
      return 'ring-destructive';
    }
    switch (connectionStatus) {
      case 'SUCCESS':
        return 'ring-accent';
      case 'PENDING':
        return 'ring-yellow-400';
      case 'ERROR':
        return 'ring-destructive';
      default:
        return 'ring-accent';
    }
  };

  const getStatusText = () => {
    if (isReconnecting) {
      return `Reconnecting... (${reconnectAttempts}/${maxReconnectAttempts})`;
    }
    if (connectionStatus === 'ERROR' && reconnectAttempts >= maxReconnectAttempts) {
      return 'Connection Failed';
    }
    switch (connectionStatus) {
      case 'SUCCESS':
        return 'Connected';
      case 'PENDING':
        return 'Connecting...';
      case 'ERROR':
        return 'Disconnected';
      default:
        return 'Connected';
    }
  };

  const getStatusDotColor = () => {
    if (isReconnecting) {
      return 'bg-orange-400';
    }
    if (connectionStatus === 'ERROR' && reconnectAttempts >= maxReconnectAttempts) {
      return 'bg-destructive';
    }
    switch (connectionStatus) {
      case 'SUCCESS':
        return 'bg-accent';
      case 'PENDING':
        return 'bg-yellow-400';
      case 'ERROR':
        return 'bg-destructive';
      default:
        return 'bg-accent';
    }
  };

  const shouldPulse = connectionStatus === 'PENDING' || isReconnecting;

  const handleItemClick = (itemId: string) => {
    if (itemId === "broadcaster" && !broadcasterMode) {
      onEnterBroadcaster?.();
    } else if (itemId === "backToSprout") {
      onBackToSprout?.();
    } else if (itemId === "backFromOrganization") {
      onBackFromOrganization?.();
    } else if (itemId === "organizationSettings") {
      onOrganizationSettings?.();
    } else {
      onNavigate?.(itemId);
    }
  };

  return (
    <>
    <div
      className={cn(
        "h-screen bg-sidebar shadow-xl flex flex-col transition-all duration-300 ease-in-out",
        
        // Desktop: normal flow with margin
        "md:m-4 md:relative md:translate-x-0",
        showEnterpriseSidebar
          ? "md:border-l md:border-t md:border-b md:border-r-0 md:border-sidebar-border md:rounded-l-2xl md:rounded-r-none md:mr-0"
          : "md:border md:border-sidebar-border md:rounded-2xl",
        isCollapsed ? "md:w-18" : "md:w-64",
        
        // Mobile: fixed, always collapsed (w-18), overlays content
        "fixed left-0 top-0 w-18 border border-sidebar-border rounded-2xl z-50",
        isMobileOpen ? "translate-x-0" : "-translate-x-full",
      )}
      style={{ 
        height: typeof window !== 'undefined' && window.innerWidth >= 768 ? "calc(100vh - 2rem)" : "100vh"
      }}
    >
      {/* Logo Section with Collapse Icon */}
      <div
        className={cn(
          "py-4 flex items-center transition-all duration-300",
          isCollapsed
            ? "px-2 flex-col-reverse gap-4"
            : "px-4 justify-between",
        )}
      >
        <img
          src={isCollapsed ? sproutIcon : sproutLogo}
          alt="Sprout Logo"
          className={cn(
            "object-contain transition-all duration-300",
            isCollapsed ? "h-10 w-10" : "h-11 w-33",
          )}
        />

        {/* Collapse Toggle Icon */}
        <button
          onClick={() => {
            // Desktop: normal toggle
            if (typeof window !== 'undefined' && window.innerWidth >= 768) {
              onToggleCollapse?.();
            } 
            // Mobile: close sidebar
            else {
              onMobileClose?.();
            }
          }}
          className={cn(
            "flex items-center justify-center rounded-lg transition-all duration-200 bg-background text-brand-neutral hover:border-brand-primary hover:bg-brand-secondary relative group",
          )}
          title={
            typeof window !== 'undefined' && window.innerWidth >= 768
              ? (isCollapsed ? "Expand sidebar" : "Collapse sidebar")
              : "Close sidebar"
          }
        >
          {/* Mobile: show left arrow to close, Desktop: show normal toggle */}
          {typeof window !== 'undefined' && window.innerWidth < 768 ? (
            <ChevronLeft className="h-6 w-6" />
          ) : (
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={cn("transition-all duration-200 ")}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="2"
                ry="2"
              />
              <line x1="9" y1="3" x2="9" y2="21" />
            </svg>
          )}

          {/* Tooltip for collapsed state */}
          {isCollapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-border shadow-md hidden md:block">
              {isCollapsed
                ? "Expand sidebar"
                : "Collapse sidebar"}
            </div>
          )}
        </button>
      </div>

      {/* Enterprise Selection Button - Only show in normal mode */}
      {!broadcasterMode && !organizationMode && (
        <div
          className={cn("py-4", isCollapsed ? "px-2" : "px-4")}
        >
          <button
            onClick={onEnterpriseClick}
            className={cn(
              "w-full flex items-center gap-3 rounded-xl transition-all duration-200 text-left relative group",
              "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary",
              "border-2 border-dashed border-sidebar-border hover:border-sidebar-primary",
              showEnterpriseSidebar
                ? "border-sidebar-primary text-sidebar-primary bg-sidebar-accent"
                : "",
              isCollapsed
                ? "justify-center  py-3 px-2"
                : "px-4 py-3",
            )}
            title={
              isCollapsed ? "Select Enterprise" : undefined
            }
          >
            <Building
              size={22}
              className="transition-colors flex-shrink-0 text-muted-foreground"
            />
            {!isCollapsed && (
              <>
                <div className="flex-1 min-w-0">
                  <span className="font-medium truncate block">
                    Enterprises
                  </span>
                  <span className="text-xs text-brand-neutral truncate block">
                    {currentEnterprise}
                  </span>
                </div>
                <ChevronRight
                  size={22}
                  className="text-brand-neutral"
                />
              </>
            )}

            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Select Enterprise
              </div>
            )}
          </button>
        </div>
      )}

      {/* Internal Support - Only show when profile is in sidebar */}
      {showProfileInSidebar && (
        <div
          className={cn(
            "py-4 relative z-50",
            isCollapsed ? "px-2" : "px-4",
          )}
        >
          <SidebarInternalSupport 
            isCollapsed={isCollapsed}
            onSelectPersona={handlePersonaSelect}
          />
        </div>
      )}

      {/* Navigation Items */}
      <div
        className={cn(
          "flex-1 pt-6 pb-2 space-y-2",
          isCollapsed ? "px-2" : "px-4",
        )}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          const showBadge = item.id === "conversations" && unreadConversations > 0;

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={cn(
                "w-full flex items-center gap-3 rounded-xl transition-all duration-200 text-left relative group",
                isActive && item.id !== "broadcaster"
                  ? "bg-sidebar-accent text-sidebar-primary border-2 border-sidebar-primary shadow-sm "
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary border border-transparent",
                isCollapsed
                  ? "justify-center py-3 px-2"
                  : "px-4 py-3",
              )}
              //title={isCollapsed ? item.label : undefined}
            >
              <Icon
                size={22}
                className={cn(
                  "transition-colors flex-shrink-0",
                  isActive && item.id !== "broadcaster"
                    ? "text-sidebar-primary font-medium"
                    : "text-muted-foreground",
                )}
              />
              
              {!isCollapsed && (
                <span className="font-medium truncate">
                  {item.label}
                </span>
              )}

              {/* Notification Badge - positioned relative to button */}
              {showBadge && (
                <span 
                  className={cn(
                    "absolute z-10 pointer-events-none inline-flex items-center justify-center rounded-full bg-brand-accent text-white text-[11px] font-semibold px-1.5 min-w-[20px] h-[20px] shadow-md ring-2 ring-background",
                    isCollapsed ? "-top-1 -right-1" : "top-2 right-2"
                  )}
                >
                  {unreadConversations > 99 ? '99+' : unreadConversations}
                </span>
              )}

              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-border shadow-md">
                  {item.label}
                  {showBadge && ` (${unreadConversations})`}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Back to Sprout Button - Only show in broadcaster mode */}
      {broadcasterMode && (
        <div
          className={cn("pb-4", isCollapsed ? "px-2" : "px-4")}
        >
          <button
            onClick={() => handleItemClick("backToSprout")}
            className={cn(
              "w-full flex items-center gap-3 rounded-xl transition-all duration-200 text-left relative group",
              "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary border border-transparent",
              isCollapsed
                ? "justify-center py-3 px-2"
                : "px-4 py-3",
            )}
            title={isCollapsed ? "Back to Sprout" : undefined}
          >
            <ArrowLeft
              size={22}
              className="transition-colors flex-shrink-0 text-muted-foreground"
            />
            {!isCollapsed && (
              <span className="font-medium truncate">
                Back to Sprout
              </span>
            )}

            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Back to Sprout
              </div>
            )}
          </button>
        </div>
      )}

      {/* Back from Organization Button - Only show in organization mode */}
      {organizationMode && (
        <div
          className={cn("pb-4", isCollapsed ? "px-2" : "px-4")}
        >
          <button
            onClick={() => handleItemClick("backFromOrganization")}
            className={cn(
              "w-full flex items-center gap-3 rounded-xl transition-all duration-200 text-left relative group",
              "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary border border-transparent",
              isCollapsed
                ? "justify-center py-3 px-2"
                : "px-4 py-3",
            )}
            title={isCollapsed ? "Back" : undefined}
          >
            <ArrowLeft
              size={22}
              className="transition-colors flex-shrink-0 text-muted-foreground"
            />
            {!isCollapsed && (
              <span className="font-medium truncate">
                Back
              </span>
            )}

            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Back
              </div>
            )}
          </button>
        </div>
      )}

      {/* Dark Mode Toggle - Only show when profile is in sidebar (conversations page) */}
      {showProfileInSidebar && (
        <SidebarDarkModeToggle isCollapsed={isCollapsed} />
      )}

      {/* Divider */}
      <div className={cn(isCollapsed ? "px-2" : "px-4")}>
        <div className="h-px bg-border" />
      </div>

      {/* Profile Section - Show when profile should be in sidebar */}
      {showProfileInSidebar ? (
        <div
          className={cn(
            "pb-6 pt-4",
            isCollapsed ? "px-2" : "px-4",
          )}
        >
          <DropdownMenu
            open={userDropdownOpen}
            onOpenChange={setUserDropdownOpen}
          >
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "w-full flex items-center gap-3 rounded-full transition-all duration-200 text-left relative group",
                  userDropdownOpen
                    ? "bg-sidebar-accent text-sidebar-primary shadow-sm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary border border-transparent",
                  isCollapsed ? "justify-center" : "px-4 py-3",
                )}
                title={
                  isCollapsed
                    ? `${userProfile.name} (${userProfile.role})`
                    : undefined
                }
              >
                {/* Avatar with Status Ring */}
                <div className="relative">
                  {/* Status Ring */}
                  <div
                    className={cn(
                      "absolute inset-0 rounded-full ring-2 ring-offset-2 ring-offset-sidebar transition-all duration-300",
                      getStatusColor(),
                      shouldPulse && "animate-pulse"
                    )}
                  />
                  
                  {/* Avatar */}
                  <div
                    className={cn(
                      "relative rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200",
                      "bg-gradient-to-br from-brand-accent to-emerald-600 text-white border-2 border-white shadow-md",
                      isCollapsed ? "w-12 h-12" : "w-10 h-10",
                    )}
                  >
                    <span className="text-white font-semibold">
                      {userProfile.initials}
                    </span>
                  </div>
                </div>

                {!isCollapsed && (
                  <>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">
                        {userProfile.name}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div
                          className={cn(
                            "text-sm truncate transition-colors",
                            userDropdownOpen
                              ? "text-brand-primary"
                              : "text-brand-neutral",
                          )}
                        >
                          {userProfile.role}
                        </div>
                        {/* Status Dot */}
                        <div
                          className={cn(
                            "w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300",
                            getStatusDotColor(),
                            shouldPulse && "animate-pulse"
                          )}
                          title={getStatusText()}
                        />
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={cn(
                        "transition-all duration-200 flex-shrink-0",
                        userDropdownOpen
                          ? "text-brand-primary rotate-180"
                          : "text-brand-neutral",
                      )}
                    />
                  </>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
                    <div className="font-medium">
                      {userProfile.name}
                    </div>
                    <div className="text-xs text-brand-accent">
                      {userProfile.role}
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-700">
                      <div className="flex items-center gap-2 text-xs">
                        <div className={cn("w-2 h-2 rounded-full", getStatusDotColor(), shouldPulse && "animate-pulse")} />
                        <span>{getStatusText()}</span>
                      </div>
                      {connectionStatus === 'ERROR' && onManualReconnect && (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            onManualReconnect();
                          }}
                          size="sm"
                          variant="outline"
                          className="w-full mt-2 h-7 text-xs bg-white text-gray-900 hover:bg-gray-100"
                        >
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Reconnect
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-64 z-50 bg-background border border-border shadow-xl rounded-xl p-2"
              align={isCollapsed ? "start" : "end"}
              side={isCollapsed ? "right" : "top"}
              sideOffset={isCollapsed ? 8 : 8}
            >
              <DropdownMenuLabel className="px-3 py-3 font-normal border-b border-border mb-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-emerald-600 text-white flex items-center justify-center flex-shrink-0 border-2 border-white shadow-md">
                    <span className="font-semibold">
                      {userProfile.initials}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium leading-none text-brand-neutral-dark truncate">
                      {userProfile.name}
                    </p>
                    <p className="text-sm leading-none text-brand-neutral mt-1">
                      {agentEmail}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>

              {/* Connection Status Section */}
              <div className="px-3 py-3 border-b border-border mb-1">
                <div className="text-xs text-muted-foreground mb-2">Connection Status</div>
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", getStatusDotColor(), shouldPulse && "animate-pulse")} />
                  <span className="text-sm text-foreground">{getStatusText()}</span>
                </div>
                {isReconnecting && (
                  <div className="text-xs text-muted-foreground mt-1">
                    Attempt {reconnectAttempts} of {maxReconnectAttempts}
                  </div>
                )}
                {connectionStatus === 'ERROR' && onManualReconnect && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      onManualReconnect();
                      setUserDropdownOpen(false);
                    }}
                    size="sm"
                    variant="outline"
                    className="w-full mt-2 h-8 text-xs gap-1.5 hover:bg-brand-secondary hover:text-brand-primary hover:border-brand-primary"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reconnect
                  </Button>
                )}
              </div>

              <div className="space-y-1 mt-2">
                <DropdownMenuItem
                  onClick={() => {
                    handleItemClick("organizationSettings");
                    setUserDropdownOpen(false);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-3 flex items-center gap-3 text-brand-neutral-dark hover:bg-brand-secondary hover:text-brand-primary transition-all duration-200 font-medium"
                >
                  <Settings2
                    size={18}
                    className="text-brand-neutral"
                  />
                  <span>Organization Settings</span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => {
                    handleItemClick("logout");
                    setUserDropdownOpen(false);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-3 flex items-center gap-3 text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 font-medium"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : organizationMode ? (
        // Show only logout when in organization mode
        <div
          className={cn(
            "pb-6 pt-4",
            isCollapsed ? "px-2" : "px-4",
          )}
        >
          <DropdownMenu
            open={userDropdownOpen}
            onOpenChange={setUserDropdownOpen}
          >
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "w-full flex items-center gap-3 rounded-full transition-all duration-200 text-left relative group",
                  userDropdownOpen
                    ? "bg-sidebar-accent text-sidebar-primary shadow-sm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary border border-transparent",
                  isCollapsed ? "justify-center" : "px-4 py-3",
                )}
                title={
                  isCollapsed
                    ? `${userProfile.name} (${userProfile.role})`
                    : undefined
                }
              >
                <div
                  className={cn(
                    "relative rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200",
                    "bg-gradient-to-br from-brand-accent to-emerald-600 text-white border-2 border-white shadow-md",
                    isCollapsed ? "w-12 h-12" : "w-10 h-10",
                  )}
                >
                  <span className="text-white font-semibold">
                    {userProfile.initials}
                  </span>
                </div>

                {!isCollapsed && (
                  <>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">
                        {userProfile.name}
                      </div>
                      <div
                        className={cn(
                          "text-sm truncate transition-colors",
                          userDropdownOpen
                            ? "text-brand-primary"
                            : "text-brand-neutral",
                        )}
                      >
                        {userProfile.role}
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={cn(
                        "transition-all duration-200 flex-shrink-0",
                        userDropdownOpen
                          ? "text-brand-primary rotate-180"
                          : "text-brand-neutral",
                      )}
                    />
                  </>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    <div className="font-medium">
                      {userProfile.name}
                    </div>
                    <div className="text-xs text-brand-accent">
                      {userProfile.role}
                    </div>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-64 z-50 bg-background border border-border shadow-xl rounded-xl p-2"
              align={isCollapsed ? "start" : "end"}
              side={isCollapsed ? "right" : "top"}
              sideOffset={isCollapsed ? 8 : 8}
            >
              <DropdownMenuLabel className="px-3 py-3 font-normal border-b border-border mb-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-emerald-600 text-white flex items-center justify-center flex-shrink-0 border-2 border-white shadow-md">
                    <span className="font-semibold">
                      {userProfile.initials}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium leading-none text-brand-neutral-dark truncate">
                      {userProfile.name}
                    </p>
                    <p className="text-sm leading-none text-brand-neutral mt-1">
                      dasun.t@hsenidmobile.com
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>

              <div className="space-y-1 mt-2">
                <DropdownMenuItem
                  onClick={() => {
                    handleItemClick("logout");
                    setUserDropdownOpen(false);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-3 flex items-center gap-3 text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 font-medium"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : (
        // Show only logout when profile is in top navbar
        <div
          className={cn(
            "pb-6 pt-4",
            isCollapsed ? "px-2" : "px-4",
          )}
        >
          <button
            onClick={() => handleItemClick("logout")}
            className={cn(
              "w-full flex items-center gap-3 rounded-xl transition-all duration-200 text-left relative group",
              "text-red-600 hover:bg-red-50 hover:text-red-700",
              isCollapsed
                ? "justify-center py-3 px-2"
                : "px-4 py-3",
            )}
            title={isCollapsed ? "Logout" : undefined}
          >
            <LogOut
              size={22}
              className="transition-colors flex-shrink-0"
            />
            {!isCollapsed && (
              <span className="font-medium truncate">
                Logout
              </span>
            )}

            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Logout
              </div>
            )}
          </button>
        </div>
      )}
    </div>
      {/* Internal Chat Popover - Portal rendered outside sidebar */}
      <InternalChatPopover
        isOpen={isPopoverOpen}
        persona={selectedPersona}
        messages={messages}
        onClose={handleCloseConsultation}
        onSendMessage={sendConsultationMessage}
        onMessageClick={handleMessageClick}
      />
    </>
  );
}

export { MobileSidebarTab };