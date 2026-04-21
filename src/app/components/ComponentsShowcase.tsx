import React, { useState } from "react";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Slider } from "./ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { AISearch } from "./AISearch";
import { useNavbar } from "./NavbarContext";
import StatsCards from "./StatsCards";
import AnalyticsChart from "./AnalyticsChart";
import ModernColorPicker from "./ModernColorPicker";
import ModernDatePicker from "./ModernDatePicker";
import ModernFileUpload from "./ModernFileUpload";
import ModernPagination from "./ModernPagination";
import CommandPalette from "./CommandPalette";
import RichTextEditor from "./RichTextEditor";
import AdvancedDataTable from "./AdvancedDataTable";
import { useSnackbar } from "notistack@3.0.2";
import { Copy, CheckCircle, Bot, Settings, MessageCircle, Clock, CheckCircle2, XCircle, Filter, Search, MoreVertical, User, Mail, Phone, Calendar, Hash, Sparkles } from "lucide-react";
import { SnackbarVariantsShowcase } from "./SnackbarIconVariants";
import ConversationQuickActionsShowcase from "./ConversationQuickActionsShowcase";
import AssignAgentPopupShowcase from "./AssignAgentPopupShowcase";
import AgentConnectionStatusShowcase from "./AgentConnectionStatusShowcase";
import ChatSessionSeparatorShowcase from "./ChatSessionSeparatorShowcase";
import WhatsAppMessageActionsShowcase from "./conversations/WhatsAppMessageActionsShowcase";
import ContactSalesAdmin from "./ContactSalesAdmin";
import DocumentPreview from "../layouts/DocumentPreview";
import { InternalConsultationDemo } from "./e2e/InternalConsultationDemo";
import InternalConsultationIconShowcase from "./InternalConsultationIconShowcase";
import InternalChatMessageUIShowcase from "./InternalChatMessageUIShowcase";
import InternalConsultationMessageButtonShowcase from "./InternalConsultationMessageButtonShowcase";
import DeleteConfirmationDialogShowcase from "./DeleteConfirmationDialogShowcase";
import EmptyStateShowcase from "./EmptyStateShowcase";
import InternalPersonaConfigShowcase from "./InternalPersonaConfigShowcase";

// Future Components
const NotificationBell = () => {
  const [hasNotifications, setHasNotifications] = useState(true);
  
  return (
    <div className="relative">
      <Button variant="ghost" size="sm" className="relative">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zm-5-7a5 5 0 110-10 5 5 0 010 10z" />
        </svg>
        {hasNotifications && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        )}
      </Button>
    </div>
  );
};

const StatusIndicator = ({ status }: { status: 'online' | 'offline' | 'away' | 'busy' }) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500'
  };
  
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-2 h-2 rounded-full", statusColors[status])}></div>
      <span className="text-sm capitalize">{status}</span>
    </div>
  );
};

const LoadingSpinner = ({ size = "default" }: { size?: "small" | "default" | "large" }) => {
  const sizeClasses = {
    small: "w-4 h-4",
    default: "w-6 h-6",
    large: "w-8 h-8"
  };
  
  return (
    <div className={cn("animate-spin rounded-full border-2 border-brand-primary border-t-transparent", sizeClasses[size])}></div>
  );
};

const Toast = ({ type, message }: { type: 'success' | 'error' | 'warning' | 'info', message: string }) => {
  const typeStyles = {
    success: 'border-green-200 bg-green-50 text-green-800',
    error: 'border-red-200 bg-red-50 text-red-800',
    warning: 'border-yellow-200 bg-yellow-50 text-yellow-800',
    info: 'border-blue-200 bg-blue-50 text-blue-800'
  };
  
  return (
    <div className={cn("p-4 rounded-lg border", typeStyles[type])}>
      <p>{message}</p>
    </div>
  );
};

const FloatingActionButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button 
      onClick={onClick}
      className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
      size="sm"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    </Button>
  );
};

const SearchWithFilters = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input 
          placeholder="Search..." 
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="flex-1"
        />
        <Select value={selectedFilter} onValueChange={setSelectedFilter}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

const DataVisualizationCard = () => {
  const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
  ];
  
  return (
    <Card className="p-6">
      <h3 className="mb-4">Sample Chart</h3>
      <div className="h-40 flex items-end justify-between gap-2">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-2 flex-1">
            <div 
              className="bg-brand-primary rounded-t w-full transition-all duration-300 hover:bg-brand-primary-dark"
              style={{ height: `${(item.value / 800) * 120}px` }}
            ></div>
            <span className="text-xs">{item.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Snackbars Tab Component
// Tab Design Options Components
const TabDesignOption1 = () => {
  const [activeTab, setActiveTab] = useState("chatbot");
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-6 border-b border-transparent pb-4">
        <button
          onClick={() => setActiveTab("chatbot")}
          className={cn(
            "flex items-center gap-2 px-3 py-2 transition-all duration-200 border-b-2 -mb-4",
            activeTab === "chatbot"
              ? "border-brand-primary text-brand-primary"
              : "border-transparent text-brand-neutral hover:text-brand-primary"
          )}
        >
          <Bot className="w-5 h-5" />
          <span>ChatBot Settings</span>
        </button>
        <button
          onClick={() => setActiveTab("admin")}
          className={cn(
            "flex items-center gap-2 px-3 py-2 transition-all duration-200 border-b-2 -mb-4",
            activeTab === "admin"
              ? "border-brand-primary text-brand-primary"
              : "border-transparent text-brand-neutral hover:text-brand-primary"
          )}
        >
          <Settings className="w-5 h-5" />
          <span>Admin Settings</span>
        </button>
      </div>
      <div className="text-sm text-brand-neutral italic">
        {activeTab === "chatbot" ? "ChatBot Settings content would appear here" : "Admin Settings content would appear here"}
      </div>
    </div>
  );
};

const TabDesignOption2 = () => {
  const [activeTab, setActiveTab] = useState("chatbot");
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <button
          onClick={() => setActiveTab("chatbot")}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200",
            activeTab === "chatbot"
              ? "bg-brand-primary text-white shadow-sm"
              : "text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary"
          )}
        >
          <Bot className="w-5 h-5" />
          <span>ChatBot Settings</span>
        </button>
        <button
          onClick={() => setActiveTab("admin")}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200",
            activeTab === "admin"
              ? "bg-brand-primary text-white shadow-sm"
              : "text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary"
          )}
        >
          <Settings className="w-5 h-5" />
          <span>Admin Settings</span>
        </button>
      </div>
      <div className="text-sm text-brand-neutral italic">
        {activeTab === "chatbot" ? "ChatBot Settings content would appear here" : "Admin Settings content would appear here"}
      </div>
    </div>
  );
};

const TabDesignOption3 = () => {
  const [activeTab, setActiveTab] = useState("chatbot");
  
  return (
    <div className="space-y-4">
      <div className="inline-flex items-center bg-brand-secondary/50 rounded-lg p-1 gap-1">
        <button
          onClick={() => setActiveTab("chatbot")}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-md transition-all duration-200 relative",
            activeTab === "chatbot"
              ? "bg-white dark:bg-slate-800 text-brand-primary shadow-sm"
              : "text-brand-neutral hover:text-brand-primary"
          )}
        >
          <Bot className="w-5 h-5" />
          <span>ChatBot Settings</span>
        </button>
        <button
          onClick={() => setActiveTab("admin")}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-md transition-all duration-200 relative",
            activeTab === "admin"
              ? "bg-white dark:bg-slate-800 text-brand-primary shadow-sm"
              : "text-brand-neutral hover:text-brand-primary"
          )}
        >
          <Settings className="w-5 h-5" />
          <span>Admin Settings</span>
        </button>
      </div>
      <div className="text-sm text-brand-neutral italic">
        {activeTab === "chatbot" ? "ChatBot Settings content would appear here" : "Admin Settings content would appear here"}
      </div>
    </div>
  );
};

const TabDesignOption4 = () => {
  const [activeTab, setActiveTab] = useState("chatbot");
  
  return (
    <div className="space-y-4">
      <div className="border-b border-border">
        <div className="flex items-center gap-2 -mb-px">
          <button
            onClick={() => setActiveTab("chatbot")}
            className={cn(
              "flex items-center gap-2 px-5 py-3 transition-all duration-200 border-b-2",
              activeTab === "chatbot"
                ? "border-brand-primary text-brand-primary bg-brand-secondary/30"
                : "border-transparent text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/50"
            )}
          >
            <Bot className="w-5 h-5" />
            <span>ChatBot Settings</span>
          </button>
          <button
            onClick={() => setActiveTab("admin")}
            className={cn(
              "flex items-center gap-2 px-5 py-3 transition-all duration-200 border-b-2",
              activeTab === "admin"
                ? "border-brand-primary text-brand-primary bg-brand-secondary/30"
                : "border-transparent text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/50"
            )}
          >
            <Settings className="w-5 h-5" />
            <span>Admin Settings</span>
          </button>
        </div>
      </div>
      <div className="text-sm text-brand-neutral italic">
        {activeTab === "chatbot" ? "ChatBot Settings content would appear here" : "Admin Settings content would appear here"}
      </div>
    </div>
  );
};

const SnackbarsTab = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({ code, id }: { code: string; id: string }) => (
    <div className="relative group">
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
        <code>{code}</code>
      </pre>
      <Button
        size="sm"
        variant="ghost"
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 hover:bg-slate-700 text-white"
        onClick={() => copyCode(code, id)}
      >
        {copiedCode === id ? (
          <>
            <CheckCircle className="w-4 h-4 mr-1" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 mr-1" />
            Copy
          </>
        )}
      </Button>
    </div>
  );

  return (
    <TabsContent value="snackbars" className="space-y-8">
      <div className="bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 dark:from-brand-primary/20 dark:to-brand-accent/20 p-6 rounded-xl border border-brand-primary/20">
        <h2 className="text-2xl font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-2">
          Custom Snackbar System
        </h2>
        <p className="text-brand-neutral dark:text-brand-neutral-light mb-4">
          A comprehensive notification system with 20 variants, actions, progress tracking, and sound effects.
          All notifications use the <code className="px-2 py-1 bg-brand-secondary/50 dark:bg-slate-800 rounded text-sm">notistack@3.0.2</code> library with custom styling.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            20+ Variants
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Action Buttons
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Progress Tracking
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Sound Effects
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Dark Mode
          </Badge>
          <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
            Responsive
          </Badge>
        </div>
      </div>

      {/* Icon Style Variants Showcase - NEW! */}
      <Card className="p-8 border-2 border-dashed border-brand-accent/40 bg-gradient-to-br from-brand-accent/5 via-transparent to-brand-primary/5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-2">
              🎨 Icon Style Design Options
            </h2>
            <p className="text-brand-neutral dark:text-brand-neutral-light">
              Compare 8 different icon styles + your custom request + AI surprise design
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm px-4 py-1.5">
            ✨ NEW - Choose Your Favorite!
          </Badge>
        </div>
        <SnackbarVariantsShowcase />
      </Card>

      {/* 1. Core Variants - Simple */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
          Core Variants - Simple Notifications
        </h3>
        <p className="text-sm text-brand-neutral mb-4">Basic notification variants with auto-hide (5 seconds)</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() => enqueueSnackbar("Operation completed successfully!", { variant: "success" })}
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Success
            </Button>
            <CodeBlock
              id="success-simple"
              code={`enqueueSnackbar("Operation completed successfully!", { 
  variant: "success" 
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() => enqueueSnackbar("Something went wrong!", { variant: "error" })}
              className="w-full bg-red-500 hover:bg-red-600"
            >
              Error
            </Button>
            <CodeBlock
              id="error-simple"
              code={`enqueueSnackbar("Something went wrong!", { 
  variant: "error" 
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() => enqueueSnackbar("Please review this information", { variant: "warning" })}
              className="w-full bg-amber-500 hover:bg-amber-600"
            >
              Warning
            </Button>
            <CodeBlock
              id="warning-simple"
              code={`enqueueSnackbar("Please review this information", { 
  variant: "warning" 
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() => enqueueSnackbar("Here's some useful information", { variant: "info" })}
              className="w-full bg-blue-500 hover:bg-blue-600"
            >
              Info
            </Button>
            <CodeBlock
              id="info-simple"
              code={`enqueueSnackbar("Here's some useful information", { 
  variant: "info" 
});`}
            />
          </div>
        </div>
      </Card>

      {/* 2. Extended Variants */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
          Extended Variants - Special Purpose
        </h3>
        <p className="text-sm text-brand-neutral mb-4">Contextual variants for specific actions and events</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { variant: "achievement", label: "Achievement", message: "🎉 You unlocked a new badge!" },
            { variant: "saved", label: "Saved", message: "Your changes have been saved" },
            { variant: "uploaded", label: "Uploaded", message: "File uploaded successfully" },
            { variant: "deleted", label: "Deleted", message: "Item deleted permanently" },
            { variant: "message", label: "Message", message: "You have a new message" },
            { variant: "user", label: "User", message: "New user registered" },
            { variant: "notification", label: "Notification", message: "You have 3 new notifications" },
            { variant: "system", label: "System", message: "System update available" },
            { variant: "updated", label: "Updated", message: "Data refreshed successfully" },
            { variant: "security", label: "Security", message: "Security settings updated" },
            { variant: "payment", label: "Payment", message: "Payment processed successfully" },
            { variant: "analytics", label: "Analytics", message: "Report generated" },
            { variant: "network", label: "Network", message: "Connected to network" },
            { variant: "pending", label: "Pending", message: "Action is pending" },
            { variant: "alert", label: "Alert", message: "Immediate attention required" },
          ].map((item) => (
            <Button
              key={item.variant}
              onClick={() => enqueueSnackbar(item.message, { variant: item.variant as any })}
              variant="outline"
              className="w-full justify-start"
            >
              {item.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* 3. Short vs Long Messages */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
          Message Length Variations
        </h3>
        <p className="text-sm text-brand-neutral mb-4">Different message lengths to test responsive design</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() => enqueueSnackbar("Done!", { variant: "success" })}
              variant="outline"
              className="w-full"
            >
              Very Short
            </Button>
            <CodeBlock
              id="short-message"
              code={`enqueueSnackbar("Done!", { variant: "success" });`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar(
                  "Your profile has been updated with the latest information including name, email, and preferences",
                  { variant: "info" }
                )
              }
              variant="outline"
              className="w-full"
            >
              Long Message
            </Button>
            <CodeBlock
              id="long-message"
              code={`enqueueSnackbar(
  "Your profile has been updated with the latest information...",
  { variant: "info" }
);`}
            />
          </div>
        </div>
      </Card>

      {/* 4. With Action Buttons */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">4</span>
          Snackbars with Action Buttons
        </h3>
        <p className="text-sm text-brand-neutral mb-4">Interactive notifications with clickable actions</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "success",
                  title: "File Uploaded",
                  message: "Your file has been uploaded successfully",
                  action: {
                    label: "View",
                    onClick: () => alert("View clicked!"),
                  },
                } as any)
              }
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Single Action
            </Button>
            <CodeBlock
              id="single-action"
              code={`enqueueSnackbar("", {
  variant: "success",
  title: "File Uploaded",
  message: "Your file has been uploaded successfully",
  action: {
    label: "View",
    onClick: () => alert("View clicked!")
  }
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "warning",
                  title: "Unsaved Changes",
                  message: "You have unsaved changes. Save before leaving?",
                  action: {
                    label: "Save",
                    onClick: () => alert("Saved!"),
                  },
                  secondaryAction: {
                    label: "Discard",
                    onClick: () => alert("Discarded!"),
                  },
                } as any)
              }
              className="w-full bg-amber-500 hover:bg-amber-600"
            >
              Two Actions
            </Button>
            <CodeBlock
              id="two-actions"
              code={`enqueueSnackbar("", {
  variant: "warning",
  title: "Unsaved Changes",
  message: "You have unsaved changes. Save before leaving?",
  action: {
    label: "Save",
    onClick: () => alert("Saved!")
  },
  secondaryAction: {
    label: "Discard",
    onClick: () => alert("Discarded!")
  }
});`}
            />
          </div>
        </div>
      </Card>

      {/* 5. With Progress Bar */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">5</span>
          Progress Tracking
        </h3>
        <p className="text-sm text-brand-neutral mb-4">Snackbars with progress indicators for ongoing operations</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "loading",
                  title: "Uploading",
                  message: "Please wait...",
                  progress: 25,
                  persist: true,
                } as any)
              }
              variant="outline"
              className="w-full"
            >
              25% Progress
            </Button>
            <CodeBlock
              id="progress-25"
              code={`enqueueSnackbar("", {
  variant: "loading",
  title: "Uploading",
  message: "Please wait...",
  progress: 25,
  persist: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "uploaded",
                  title: "Processing",
                  message: "Almost done...",
                  progress: 75,
                } as any)
              }
              variant="outline"
              className="w-full"
            >
              75% Progress
            </Button>
            <CodeBlock
              id="progress-75"
              code={`enqueueSnackbar("", {
  variant: "uploaded",
  title: "Processing",
  message: "Almost done...",
  progress: 75
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "success",
                  title: "Complete",
                  message: "Operation finished!",
                  progress: 100,
                } as any)
              }
              variant="outline"
              className="w-full"
            >
              100% Complete
            </Button>
            <CodeBlock
              id="progress-100"
              code={`enqueueSnackbar("", {
  variant: "success",
  title: "Complete",
  message: "Operation finished!",
  progress: 100
});`}
            />
          </div>
        </div>
      </Card>

      {/* 6. With Sound Effects */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">6</span>
          With Sound Effects 🔊
        </h3>
        <p className="text-sm text-brand-neutral mb-4">
          Notifications with subtle audio feedback (Web Audio API)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("Payment received!", {
                  variant: "success",
                  withSound: true,
                } as any)
              }
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Success Sound
            </Button>
            <CodeBlock
              id="sound-success"
              code={`enqueueSnackbar("Payment received!", {
  variant: "success",
  withSound: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("Failed to connect!", {
                  variant: "error",
                  withSound: true,
                } as any)
              }
              className="w-full bg-red-500 hover:bg-red-600"
            >
              Error Sound
            </Button>
            <CodeBlock
              id="sound-error"
              code={`enqueueSnackbar("Failed to connect!", {
  variant: "error",
  withSound: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("Storage almost full!", {
                  variant: "warning",
                  withSound: true,
                } as any)
              }
              className="w-full bg-amber-500 hover:bg-amber-600"
            >
              Warning Sound
            </Button>
            <CodeBlock
              id="sound-warning"
              code={`enqueueSnackbar("Storage almost full!", {
  variant: "warning",
  withSound: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("New update available", {
                  variant: "info",
                  withSound: true,
                } as any)
              }
              className="w-full bg-blue-500 hover:bg-blue-600"
            >
              Info Sound
            </Button>
            <CodeBlock
              id="sound-info"
              code={`enqueueSnackbar("New update available", {
  variant: "info",
  withSound: true
});`}
            />
          </div>
        </div>
      </Card>

      {/* 7. Persistent Notifications */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">7</span>
          Persistent Notifications
        </h3>
        <p className="text-sm text-brand-neutral mb-4">
          Notifications that don't auto-hide (must be manually dismissed)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "alert",
                  title: "Critical Alert",
                  message: "This requires immediate attention!",
                  persist: true,
                } as any)
              }
              variant="destructive"
              className="w-full"
            >
              Critical (Persistent)
            </Button>
            <CodeBlock
              id="persistent"
              code={`enqueueSnackbar("", {
  variant: "alert",
  title: "Critical Alert",
  message: "This requires immediate attention!",
  persist: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "loading",
                  title: "Processing",
                  message: "Please don't close this window...",
                  hideCloseButton: true,
                  persist: true,
                } as any)
              }
              variant="outline"
              className="w-full"
            >
              No Close Button
            </Button>
            <CodeBlock
              id="no-close"
              code={`enqueueSnackbar("", {
  variant: "loading",
  title: "Processing",
  message: "Please don't close this window...",
  hideCloseButton: true,
  persist: true
});`}
            />
          </div>
        </div>
      </Card>

      {/* 8. Complex Real-World Examples */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">8</span>
          Real-World Use Cases
        </h3>
        <p className="text-sm text-brand-neutral mb-4">Complex notification scenarios</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "payment",
                  title: "Payment Successful",
                  message: "Your subscription has been renewed for $29.99",
                  action: {
                    label: "Receipt",
                    onClick: () => alert("Download receipt"),
                  },
                  withSound: true,
                } as any)
              }
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Payment Success
            </Button>
            <CodeBlock
              id="payment-example"
              code={`enqueueSnackbar("", {
  variant: "payment",
  title: "Payment Successful",
  message: "Your subscription has been renewed for $29.99",
  action: {
    label: "Receipt",
    onClick: () => alert("Download receipt")
  },
  withSound: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "achievement",
                  title: "Milestone Reached!",
                  message: "You've completed 100 tasks this month. Keep it up! 🎉",
                  action: {
                    label: "Share",
                    onClick: () => alert("Share achievement"),
                  },
                  withSound: true,
                } as any)
              }
              className="w-full bg-purple-500 hover:bg-purple-600"
            >
              Achievement
            </Button>
            <CodeBlock
              id="achievement-example"
              code={`enqueueSnackbar("", {
  variant: "achievement",
  title: "Milestone Reached!",
  message: "You've completed 100 tasks this month. Keep it up! 🎉",
  action: {
    label: "Share",
    onClick: () => alert("Share achievement")
  },
  withSound: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "security",
                  title: "New Login Detected",
                  message: "Someone logged into your account from a new device in San Francisco, CA",
                  action: {
                    label: "Review",
                    onClick: () => alert("Review security"),
                  },
                  secondaryAction: {
                    label: "It was me",
                    onClick: () => alert("Confirmed"),
                  },
                } as any)
              }
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              Security Alert
            </Button>
            <CodeBlock
              id="security-example"
              code={`enqueueSnackbar("", {
  variant: "security",
  title: "New Login Detected",
  message: "Someone logged into your account...",
  action: {
    label: "Review",
    onClick: () => alert("Review security")
  },
  secondaryAction: {
    label: "It was me",
    onClick: () => alert("Confirmed")
  }
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "analytics",
                  title: "Weekly Report Ready",
                  message: "Your analytics report for the week is now available",
                  action: {
                    label: "View Report",
                    onClick: () => alert("Opening report..."),
                  },
                  progress: 100,
                } as any)
              }
              className="w-full bg-violet-500 hover:bg-violet-600"
            >
              Report Generated
            </Button>
            <CodeBlock
              id="report-example"
              code={`enqueueSnackbar("", {
  variant: "analytics",
  title: "Weekly Report Ready",
  message: "Your analytics report for the week is now available",
  action: {
    label: "View Report",
    onClick: () => alert("Opening report...")
  },
  progress: 100
});`}
            />
          </div>
        </div>
      </Card>

      {/* 8. Time Bar Indicator - NEW FEATURE */}
      <Card className="p-6 border-2 border-dashed border-brand-accent/40 bg-gradient-to-br from-brand-accent/5 via-transparent to-brand-primary/5">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-gradient-to-r from-brand-accent to-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">✨</span>
          Time Bar Indicator - NEW! ⏱️
        </h3>
        <p className="text-sm text-brand-neutral mb-4">
          Visual countdown indicator showing remaining time before auto-hide. Reduces from 100% to 0% over 5 seconds.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "success",
                  title: "Upload Complete",
                  message: "Your file has been successfully uploaded!",
                  showTimeBar: true,
                } as any)
              }
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Success with Time Bar
            </Button>
            <CodeBlock
              id="time-bar-success"
              code={`enqueueSnackbar("", {
  variant: "success",
  title: "Upload Complete",
  message: "Your file has been successfully uploaded!",
  showTimeBar: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "error",
                  title: "Connection Failed",
                  message: "Unable to connect to server. Please try again.",
                  showTimeBar: true,
                } as any)
              }
              className="w-full bg-red-500 hover:bg-red-600"
            >
              Error with Time Bar
            </Button>
            <CodeBlock
              id="time-bar-error"
              code={`enqueueSnackbar("", {
  variant: "error",
  title: "Connection Failed",
  message: "Unable to connect to server. Please try again.",
  showTimeBar: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "warning",
                  title: "Storage Warning",
                  message: "You're running low on storage space",
                  showTimeBar: true,
                } as any)
              }
              className="w-full bg-amber-500 hover:bg-amber-600"
            >
              Warning with Time Bar
            </Button>
            <CodeBlock
              id="time-bar-warning"
              code={`enqueueSnackbar("", {
  variant: "warning",
  title: "Storage Warning",
  message: "You're running low on storage space",
  showTimeBar: true
});`}
            />
          </div>
          <div className="space-y-3">
            <Button
              onClick={() =>
                enqueueSnackbar("", {
                  variant: "achievement",
                  title: "Level Up!",
                  message: "🎉 You've reached level 5! Keep going!",
                  showTimeBar: true,
                  withSound: true,
                } as any)
              }
              className="w-full bg-purple-500 hover:bg-purple-600"
            >
              Achievement + Time Bar + Sound
            </Button>
            <CodeBlock
              id="time-bar-full"
              code={`enqueueSnackbar("", {
  variant: "achievement",
  title: "Level Up!",
  message: "🎉 You've reached level 5! Keep going!",
  showTimeBar: true,
  withSound: true
});`}
            />
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">
            ⚡ How it works:
          </h4>
          <ul className="text-xs text-blue-600 dark:text-blue-300 space-y-1">
            <li>• **2px thin line** at the bottom of the notification</li>
            <li>• **Reduces from 100% → 0%** over 5 seconds (matches autoHideDuration)</li>
            <li>• **Color matches variant** (green for success, red for error, etc.)</li>
            <li>• **Pure CSS animation** - no JavaScript timers needed</li>
            <li>• **Only shows when showTimeBar: true** - optional per notification</li>
            <li>• **Doesn't show on persistent notifications** (persist: true)</li>
          </ul>
        </div>
      </Card>

      {/* 9. Stress Test */}
      <Card className="p-6 border-2 border-dashed border-brand-primary/30">
        <h3 className="mb-4 flex items-center gap-2">
          <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">9</span>
          Stress Test (Max 4 Stacked)
        </h3>
        <p className="text-sm text-brand-neutral mb-4">
          Test the stacking behavior - maximum 4 notifications shown at once
        </p>
        <Button
          onClick={() => {
            enqueueSnackbar("First notification", { variant: "info" });
            setTimeout(() => enqueueSnackbar("Second notification", { variant: "success" }), 200);
            setTimeout(() => enqueueSnackbar("Third notification", { variant: "warning" }), 400);
            setTimeout(() => enqueueSnackbar("Fourth notification", { variant: "error" }), 600);
            setTimeout(() => enqueueSnackbar("Fifth notification (will queue)", { variant: "achievement" as any }), 800);
          }}
          className="w-full bg-gradient-to-r from-brand-primary to-brand-accent hover:opacity-90"
        >
          Send 5 Notifications (Rapid Fire)
        </Button>
        <CodeBlock
          id="stress-test"
          code={`// Max 4 will show at once, 5th will wait
enqueueSnackbar("First notification", { variant: "info" });
setTimeout(() => enqueueSnackbar("Second notification", { variant: "success" }), 200);
setTimeout(() => enqueueSnackbar("Third notification", { variant: "warning" }), 400);
setTimeout(() => enqueueSnackbar("Fourth notification", { variant: "error" }), 600);
setTimeout(() => enqueueSnackbar("Fifth notification (will queue)", { variant: "achievement" }), 800);`}
        />
      </Card>

      {/* Installation & Setup */}
      <Card className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 border-2">
        <h3 className="mb-4">📦 Installation & Setup</h3>
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-semibold mb-2 block">1. Install notistack</Label>
            <CodeBlock
              id="install"
              code={`npm install notistack@3.0.2`}
            />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-2 block">2. Wrap your app with SnackbarProvider (App.tsx)</Label>
            <CodeBlock
              id="provider-setup"
              code={`import { SnackbarProvider } from "notistack@3.0.2";
import CustomSnackbar from "./components/CustomSnackbar";

export default function App() {
  return (
    <SnackbarProvider
      maxSnack={4}
      autoHideDuration={5000}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      Components={{
        success: CustomSnackbar,
        error: CustomSnackbar,
        warning: CustomSnackbar,
        info: CustomSnackbar,
        // ... all other variants
      }}
    >
      {/* Your app */}
    </SnackbarProvider>
  );
}`}
            />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-2 block">3. Use in any component</Label>
            <CodeBlock
              id="usage"
              code={`import { useSnackbar } from "notistack@3.0.2";

function MyComponent() {
  const { enqueueSnackbar } = useSnackbar();

  return (
    <button onClick={() => enqueueSnackbar("Success!", { variant: "success" })}>
      Show Notification
    </button>
  );
}`}
            />
          </div>
        </div>
      </Card>
    </TabsContent>
  );
};

// ============================================================================
// CONVERSATIONS LAYOUT DEMOS
// ============================================================================

// Mock chat data
const mockChats = [
  { id: 1, name: "Sarah Johnson", message: "Thanks for your help!", time: "2m ago", status: "active", scope: "mine", avatar: "SJ", channel: "WhatsApp" },
  { id: 2, name: "Mike Chen", message: "Can you send me the details?", time: "5m ago", status: "active", scope: "all", avatar: "MC", channel: "Web" },
  { id: 3, name: "Emily Davis", message: "Looking forward to it", time: "12m ago", status: "pending", scope: "mine", avatar: "ED", channel: "Instagram" },
  { id: 4, name: "James Wilson", message: "Perfect, thank you!", time: "15m ago", status: "active", scope: "all", avatar: "JW", channel: "Messenger" },
  { id: 5, name: "Lisa Anderson", message: "I have a question about...", time: "18m ago", status: "pending", scope: "mine", avatar: "LA", channel: "WhatsApp" },
  { id: 6, name: "Robert Brown", message: "Sounds good to me", time: "25m ago", status: "closed", scope: "all", avatar: "RB", channel: "Web" },
  { id: 7, name: "Jennifer Lee", message: "When can we schedule this?", time: "32m ago", status: "missed", scope: "mine", avatar: "JL", channel: "Instagram" },
  { id: 8, name: "David Martinez", message: "Appreciate your assistance", time: "45m ago", status: "active", scope: "all", avatar: "DM", channel: "WhatsApp" },
];

// Option 1: Primary Tabs + Segmented Control
const ConversationsOption1Demo = () => {
  const [activeStatus, setActiveStatus] = useState<"active" | "pending" | "closed" | "missed">("active");
  const [activeScope, setActiveScope] = useState<"mine" | "all">("mine");

  // Filter chats based on status and scope
  const filteredChats = mockChats.filter(chat => {
    const statusMatch = chat.status === activeStatus;
    const scopeMatch = chat.scope === activeScope;
    return statusMatch && scopeMatch;
  });

  // Status counts
  const statusCounts = {
    active: mockChats.filter(c => c.status === "active").length,
    pending: mockChats.filter(c => c.status === "pending").length,
    closed: mockChats.filter(c => c.status === "closed").length,
    missed: mockChats.filter(c => c.status === "missed").length,
  };

  // Scope counts for current status
  const scopeCounts = {
    mine: mockChats.filter(c => c.status === activeStatus && c.scope === "mine").length,
    all: mockChats.filter(c => c.status === activeStatus).length,
  };

  const showSegmentedControl = activeStatus === "active" || activeStatus === "pending";

  return (
    <div className="border rounded-lg overflow-hidden bg-white dark:bg-slate-900">
      {/* Header */}
      <div className="border-b bg-brand-secondary/10 dark:bg-slate-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-brand-neutral-dark">Conversations</h3>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              New Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Primary Tabs - Status */}
      <div className="border-b bg-white dark:bg-slate-900">
        <div className="flex items-center gap-1 px-6 -mb-px">
          <button
            onClick={() => setActiveStatus("active")}
            className={cn(
              "flex items-center gap-2 px-4 py-3 transition-all duration-200 border-b-2 relative",
              activeStatus === "active"
                ? "border-brand-primary text-brand-primary font-medium"
                : "border-transparent text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/30"
            )}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Active</span>
            <Badge className="ml-1 bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
              {statusCounts.active}
            </Badge>
          </button>
          <button
            onClick={() => setActiveStatus("pending")}
            className={cn(
              "flex items-center gap-2 px-4 py-3 transition-all duration-200 border-b-2",
              activeStatus === "pending"
                ? "border-brand-primary text-brand-primary font-medium"
                : "border-transparent text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/30"
            )}
          >
            <Clock className="w-4 h-4" />
            <span>Pending</span>
            <Badge className="ml-1 bg-orange-100 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400">
              {statusCounts.pending}
            </Badge>
          </button>
          <button
            onClick={() => setActiveStatus("closed")}
            className={cn(
              "flex items-center gap-2 px-4 py-3 transition-all duration-200 border-b-2",
              activeStatus === "closed"
                ? "border-brand-primary text-brand-primary font-medium"
                : "border-transparent text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/30"
            )}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Closed</span>
            <Badge className="ml-1" variant="outline">
              {statusCounts.closed}
            </Badge>
          </button>
          <button
            onClick={() => setActiveStatus("missed")}
            className={cn(
              "flex items-center gap-2 px-4 py-3 transition-all duration-200 border-b-2",
              activeStatus === "missed"
                ? "border-brand-primary text-brand-primary font-medium"
                : "border-transparent text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/30"
            )}
          >
            <XCircle className="w-4 h-4" />
            <span>Missed</span>
            <Badge className="ml-1 bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">
              {statusCounts.missed}
            </Badge>
          </button>
        </div>
      </div>

      {/* Segmented Control - Scope (only for Active & Pending) */}
      {showSegmentedControl && (
        <div className="px-6 py-4 bg-brand-secondary/5 dark:bg-slate-800/50 border-b">
          <div className="inline-flex items-center bg-white dark:bg-slate-800 rounded-lg p-1 gap-1 border shadow-sm">
            <button
              onClick={() => setActiveScope("mine")}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-md transition-all duration-200 text-sm font-medium",
                activeScope === "mine"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/30"
              )}
            >
              <User className="w-4 h-4" />
              My Chats
              <span className={cn(
                "ml-1 px-2 py-0.5 rounded-full text-xs",
                activeScope === "mine" 
                  ? "bg-white/20 text-white" 
                  : "bg-brand-secondary text-brand-neutral"
              )}>
                {scopeCounts.mine}
              </span>
            </button>
            <button
              onClick={() => setActiveScope("all")}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-md transition-all duration-200 text-sm font-medium",
                activeScope === "all"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:text-brand-primary hover:bg-brand-secondary/30"
              )}
            >
              <MessageCircle className="w-4 h-4" />
              All Chats
              <span className={cn(
                "ml-1 px-2 py-0.5 rounded-full text-xs",
                activeScope === "all" 
                  ? "bg-white/20 text-white" 
                  : "bg-brand-secondary text-brand-neutral"
              )}>
                {scopeCounts.all}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Chat List */}
      <div className="divide-y max-h-96 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="p-12 text-center text-brand-neutral">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No {activeStatus} conversations {showSegmentedControl && `in ${activeScope === "mine" ? "My Chats" : "All Chats"}`}</p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <div key={chat.id} className="p-4 hover:bg-brand-secondary/10 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-brand-primary/10 text-brand-primary">
                    {chat.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-brand-neutral-dark truncate">{chat.name}</h4>
                    <span className="text-xs text-brand-neutral">{chat.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-brand-neutral truncate flex-1">{chat.message}</p>
                    <Badge variant="outline" className="text-xs">
                      {chat.channel}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Option 4: Side Filter Panel
const ConversationsOption4Demo = () => {
  const [activeStatus, setActiveStatus] = useState<"active" | "pending" | "closed" | "missed">("active");
  const [activeScope, setActiveScope] = useState<"mine" | "all">("all");

  // Filter chats
  const filteredChats = mockChats.filter(chat => {
    const statusMatch = chat.status === activeStatus;
    const scopeMatch = activeScope === "all" || chat.scope === activeScope;
    return statusMatch && scopeMatch;
  });

  // Counts
  const statusCounts = {
    active: mockChats.filter(c => c.status === "active").length,
    pending: mockChats.filter(c => c.status === "pending").length,
    closed: mockChats.filter(c => c.status === "closed").length,
    missed: mockChats.filter(c => c.status === "missed").length,
  };

  const scopeCounts = {
    all: mockChats.length,
    mine: mockChats.filter(c => c.scope === "mine").length,
  };

  return (
    <div className="border rounded-lg overflow-hidden bg-white dark:bg-slate-900 flex" style={{ height: "500px" }}>
      {/* Sidebar */}
      <div className="w-56 border-r bg-brand-secondary/5 dark:bg-slate-800/50 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b">
          <h3 className="font-semibold text-brand-neutral-dark text-sm uppercase tracking-wide">
            Filters
          </h3>
        </div>

        {/* Status Filters */}
        <div className="p-4 border-b">
          <h4 className="text-xs font-semibold text-brand-neutral uppercase tracking-wide mb-3">
            Status
          </h4>
          <div className="space-y-1">
            <button
              onClick={() => setActiveStatus("active")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm",
                activeStatus === "active"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:bg-white dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>Active</span>
              </div>
              <Badge 
                className={cn(
                  "text-xs",
                  activeStatus === "active"
                    ? "bg-white/20 text-white hover:bg-white/20"
                    : "bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400"
                )}
              >
                {statusCounts.active}
              </Badge>
            </button>
            <button
              onClick={() => setActiveStatus("pending")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm",
                activeStatus === "pending"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:bg-white dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Pending</span>
              </div>
              <Badge 
                className={cn(
                  "text-xs",
                  activeStatus === "pending"
                    ? "bg-white/20 text-white hover:bg-white/20"
                    : "bg-orange-100 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400"
                )}
              >
                {statusCounts.pending}
              </Badge>
            </button>
            <button
              onClick={() => setActiveStatus("closed")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm",
                activeStatus === "closed"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:bg-white dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Closed</span>
              </div>
              <Badge 
                variant={activeStatus === "closed" ? "secondary" : "outline"}
                className={cn(
                  "text-xs",
                  activeStatus === "closed" && "bg-white/20 text-white hover:bg-white/20"
                )}
              >
                {statusCounts.closed}
              </Badge>
            </button>
            <button
              onClick={() => setActiveStatus("missed")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm",
                activeStatus === "missed"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:bg-white dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                <span>Missed</span>
              </div>
              <Badge 
                className={cn(
                  "text-xs",
                  activeStatus === "missed"
                    ? "bg-white/20 text-white hover:bg-white/20"
                    : "bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400"
                )}
              >
                {statusCounts.missed}
              </Badge>
            </button>
          </div>
        </div>

        {/* Scope Filters */}
        <div className="p-4">
          <h4 className="text-xs font-semibold text-brand-neutral uppercase tracking-wide mb-3">
            Scope
          </h4>
          <div className="space-y-1">
            <button
              onClick={() => setActiveScope("all")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm",
                activeScope === "all"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:bg-white dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>All Chats</span>
              </div>
              <Badge 
                variant={activeScope === "all" ? "secondary" : "outline"}
                className={cn(
                  "text-xs",
                  activeScope === "all" && "bg-white/20 text-white hover:bg-white/20"
                )}
              >
                {scopeCounts.all}
              </Badge>
            </button>
            <button
              onClick={() => setActiveScope("mine")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm",
                activeScope === "mine"
                  ? "bg-brand-primary text-white shadow-sm"
                  : "text-brand-neutral hover:bg-white dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>My Chats</span>
              </div>
              <Badge 
                variant={activeScope === "mine" ? "secondary" : "outline"}
                className={cn(
                  "text-xs",
                  activeScope === "mine" && "bg-white/20 text-white hover:bg-white/20"
                )}
              >
                {scopeCounts.mine}
              </Badge>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b bg-white dark:bg-slate-900 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-brand-neutral-dark capitalize">
                {activeStatus} Conversations
              </h3>
              <p className="text-sm text-brand-neutral">
                Showing {activeScope === "all" ? "all" : "my"} chats • {filteredChats.length} total
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4" />
              </Button>
              <Button size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                New Chat
              </Button>
            </div>
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto divide-y">
          {filteredChats.length === 0 ? (
            <div className="p-12 text-center text-brand-neutral">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No {activeStatus} conversations</p>
            </div>
          ) : (
            filteredChats.map((chat) => (
              <div key={chat.id} className="p-4 hover:bg-brand-secondary/10 cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-brand-primary/10 text-brand-primary">
                      {chat.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-brand-neutral-dark truncate">{chat.name}</h4>
                      <span className="text-xs text-brand-neutral">{chat.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-brand-neutral truncate flex-1">{chat.message}</p>
                      <Badge variant="outline" className="text-xs">
                        {chat.channel}
                      </Badge>
                      {chat.scope === "mine" && (
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          Mine
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default function ComponentsShowcase() {
  const { hideNavbar, setHideNavbar } = useNavbar();
  const [selectedTab, setSelectedTab] = useState("basic");
  const [colorValue, setColorValue] = useState("#006489");
  const [sliderValue, setSliderValue] = useState([50]);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [richTextValue, setRichTextValue] = useState("");
  const [showInternalDemo, setShowInternalDemo] = useState(false);
  const [showIconShowcase, setShowIconShowcase] = useState(false);
  const [showInternalChatUI, setShowInternalChatUI] = useState(false);
  const [showMessageButtonUI, setShowMessageButtonUI] = useState(false);

  // Show Internal Consultation Message Button Showcase
  if (showMessageButtonUI) {
    return (
      <div className="flex-1">
        <div className="p-4">
          <Button
            variant="ghost"
            onClick={() => setShowMessageButtonUI(false)}
            className="mb-4"
          >
            ← Back to Showcase
          </Button>
        </div>
        <InternalConsultationMessageButtonShowcase />
      </div>
    );
  }

  // Show Internal Chat Message UI Showcase
  if (showInternalChatUI) {
    return (
      <div className="flex-1">
        <div className="p-4">
          <Button
            variant="ghost"
            onClick={() => setShowInternalChatUI(false)}
            className="mb-4"
          >
            ← Back to Showcase
          </Button>
        </div>
        <InternalChatMessageUIShowcase />
      </div>
    );
  }

  // Show Icon Showcase
  if (showIconShowcase) {
    return (
      <div className="flex-1">
        <div className="p-4">
          <Button
            variant="ghost"
            onClick={() => setShowIconShowcase(false)}
            className="mb-4"
          >
            ← Back to Showcase
          </Button>
        </div>
        <InternalConsultationIconShowcase />
      </div>
    );
  }

  // Show Internal Consultation Demo
  if (showInternalDemo) {
    return (
      <div className="flex-1">
        <div className="p-4">
          <Button
            variant="ghost"
            onClick={() => setShowInternalDemo(false)}
            className="mb-4"
          >
            ← Back to Showcase
          </Button>
        </div>
        <InternalConsultationDemo />
      </div>
    );
  }

  return (
    <div className="flex-1 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-brand-neutral-dark mb-2">
                Component Showcase
              </h1>
              <p className="text-brand-neutral">
                Complete collection of reusable components following our design system
              </p>
            </div>
            
            {/* Navbar Toggle & Internal Demo Button */}
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setShowMessageButtonUI(true)}
                variant="outline"
                className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Message Button UI
              </Button>
              <Button
                onClick={() => setShowInternalChatUI(true)}
                variant="outline"
                className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Internal Chat UI
              </Button>
              <Button
                onClick={() => setShowIconShowcase(true)}
                variant="outline"
                className="border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Icon Showcase
              </Button>
              <Button
                onClick={() => setShowInternalDemo(true)}
                variant="outline"
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Internal Consultation Demo
              </Button>
              <div className="flex items-center gap-3">
                <Label htmlFor="navbar-toggle" className="text-sm font-medium">
                  Hide Top Navbar
                </Label>
                <Switch
                  id="navbar-toggle"
                  checked={hideNavbar}
                  onCheckedChange={setHideNavbar}
                />
              </div>
            </div>
          </div>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid grid-cols-12 w-full">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
            <TabsTrigger value="navigation">Navigation</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="tab-designs">Tab Designs</TabsTrigger>
            <TabsTrigger value="snackbars">Snackbars</TabsTrigger>
            <TabsTrigger value="conversation-ui">Conversation UI</TabsTrigger>
            <TabsTrigger value="conversations">Conversations</TabsTrigger>
            <TabsTrigger value="chat-components">Chat</TabsTrigger>
            <TabsTrigger value="whatsapp-actions">WhatsApp</TabsTrigger>
            <TabsTrigger value="popups">Popups</TabsTrigger>
            <TabsTrigger value="internal">Internal</TabsTrigger>
            <TabsTrigger value="empty-states">Empty States</TabsTrigger>
            <TabsTrigger value="future">Future</TabsTrigger>
          </TabsList>

          {/* Basic Components */}
          <TabsContent value="basic" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Buttons */}
              <Card className="p-6">
                <h3 className="mb-4">Buttons</h3>
                <div className="space-y-3">
                  <Button className="w-full">Primary Button</Button>
                  <Button variant="secondary" className="w-full">Secondary Button</Button>
                  <Button variant="outline" className="w-full">Outline Button</Button>
                  <Button variant="ghost" className="w-full">Ghost Button</Button>
                  <Button variant="destructive" className="w-full">Destructive Button</Button>
                  <Button disabled className="w-full">Disabled Button</Button>
                </div>
              </Card>

              {/* Badges */}
              <Card className="p-6">
                <h3 className="mb-4">Badges</h3>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Success</Badge>
                    <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Warning</Badge>
                    <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Info</Badge>
                  </div>
                </div>
              </Card>

              {/* Avatar */}
              <Card className="p-6">
                <h3 className="mb-4">Avatars</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>AB</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-12 h-12">
                      <AvatarFallback>CD</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">John Doe</p>
                      <p className="text-xs text-brand-neutral">Administrator</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Progress */}
              <Card className="p-6">
                <h3 className="mb-4">Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Loading...</span>
                      <span>45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Upload Progress</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} className="h-3" />
                  </div>
                </div>
              </Card>

              {/* Separator */}
              <Card className="p-6">
                <h3 className="mb-4">Separators</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm">Content above</p>
                    <Separator className="my-3" />
                    <p className="text-sm">Content below</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-sm">Left</p>
                    <Separator orientation="vertical" className="h-6" />
                    <p className="text-sm">Right</p>
                  </div>
                </div>
              </Card>

              {/* Tooltips */}
              <Card className="p-6">
                <h3 className="mb-4">Tooltips</h3>
                <div className="space-y-4">
                  <TooltipProvider>
                    <div className="flex gap-4">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline">Hover me</Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>This is a tooltip</p>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Get help</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Form Components */}
          <TabsContent value="forms" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Input Fields */}
              <Card className="p-6">
                <h3 className="mb-4">Input Fields</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="default-input">Default Input</Label>
                    <Input id="default-input" placeholder="Enter text..." />
                  </div>
                  <div>
                    <Label htmlFor="password-input">Password</Label>
                    <Input id="password-input" type="password" placeholder="Password" />
                  </div>
                  <div>
                    <Label htmlFor="disabled-input">Disabled</Label>
                    <Input id="disabled-input" disabled placeholder="Disabled input" />
                  </div>
                </div>
              </Card>

              {/* Textarea */}
              <Card className="p-6">
                <h3 className="mb-4">Textarea</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="textarea">Message</Label>
                    <Textarea id="textarea" placeholder="Type your message here..." />
                  </div>
                  <div>
                    <Label htmlFor="textarea-disabled">Disabled Textarea</Label>
                    <Textarea id="textarea-disabled" disabled placeholder="This is disabled" />
                  </div>
                </div>
              </Card>

              {/* Checkboxes & Radio */}
              <Card className="p-6">
                <h3 className="mb-4">Checkboxes & Radio</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Checkboxes</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="check1" />
                        <Label htmlFor="check1">Option 1</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="check2" defaultChecked />
                        <Label htmlFor="check2">Option 2</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="check3" disabled />
                        <Label htmlFor="check3">Disabled</Label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Radio Group</Label>
                    <RadioGroup defaultValue="option1">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option1" id="radio1" />
                        <Label htmlFor="radio1">Option 1</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option2" id="radio2" />
                        <Label htmlFor="radio2">Option 2</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </Card>

              {/* Select */}
              <Card className="p-6">
                <h3 className="mb-4">Select Dropdown</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Default Select</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>With Default Value</Label>
                    <Select defaultValue="option2">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>

              {/* Switch */}
              <Card className="p-6">
                <h3 className="mb-4">Switches</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="switch1" />
                    <Label htmlFor="switch1">Enable notifications</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="switch2" defaultChecked />
                    <Label htmlFor="switch2">Auto-save</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="switch3" disabled />
                    <Label htmlFor="switch3">Disabled switch</Label>
                  </div>
                </div>
              </Card>

              {/* Slider */}
              <Card className="p-6">
                <h3 className="mb-4">Slider</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Volume: {sliderValue[0]}%</Label>
                    <Slider
                      value={sliderValue}
                      onValueChange={setSliderValue}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>Range Slider</Label>
                    <Slider
                      defaultValue={[20, 80]}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Data Components */}
          <TabsContent value="data" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Stats Cards */}
              <div className="lg:col-span-2">
                <Card className="p-6">
                  <h3 className="mb-4">Stats Cards</h3>
                  <StatsCards />
                </Card>
              </div>

              {/* Analytics Chart */}
              <Card className="p-6">
                <h3 className="mb-4">Analytics Chart</h3>
                <AnalyticsChart />
              </Card>

              {/* Data Visualization */}
              <DataVisualizationCard />

              {/* Modern Pagination */}
              <Card className="p-6">
                <h3 className="mb-4">Pagination</h3>
                <ModernPagination 
                  currentPage={1}
                  totalPages={10}
                  pageSize={25}
                  totalItems={250}
                  onPageChange={() => {}}
                  onPageSizeChange={() => {}}
                />
              </Card>

              {/* Modern Color Picker */}
              <Card className="p-6">
                <h3 className="mb-4">Color Picker</h3>
                <ModernColorPicker 
                  color={colorValue}
                  onChange={setColorValue}
                  onClose={() => {}}
                />
              </Card>
            </div>
          </TabsContent>

          {/* Navigation Components */}
          <TabsContent value="navigation" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* AI Search */}
              <Card className="p-6">
                <h3 className="mb-4">AI Search</h3>
                <AISearch />
              </Card>

              {/* Tabs Demo */}
              <Card className="p-6">
                <h3 className="mb-4">Tab Navigation</h3>
                <Tabs defaultValue="tab1" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1" className="mt-4">
                    <p className="text-sm text-brand-neutral">Content for tab 1</p>
                  </TabsContent>
                  <TabsContent value="tab2" className="mt-4">
                    <p className="text-sm text-brand-neutral">Content for tab 2</p>
                  </TabsContent>
                  <TabsContent value="tab3" className="mt-4">
                    <p className="text-sm text-brand-neutral">Content for tab 3</p>
                  </TabsContent>
                </Tabs>
              </Card>

              {/* Search with Filters */}
              <Card className="p-6">
                <h3 className="mb-4">Search with Filters</h3>
                <SearchWithFilters />
              </Card>

              {/* Date Picker */}
              <Card className="p-6">
                <h3 className="mb-4">Date Picker</h3>
                <ModernDatePicker onChange={() => {}} />
              </Card>
            </div>
          </TabsContent>

          {/* Feedback Components */}
          <TabsContent value="feedback" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Alerts */}
              <Card className="p-6">
                <h3 className="mb-4">Alerts</h3>
                <div className="space-y-4">
                  <Alert>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <AlertTitle>Info</AlertTitle>
                    <AlertDescription>
                      This is an informational alert message.
                    </AlertDescription>
                  </Alert>
                  
                  <Alert variant="destructive">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                      Something went wrong. Please try again.
                    </AlertDescription>
                  </Alert>
                </div>
              </Card>

              {/* Toast Examples */}
              <Card className="p-6">
                <h3 className="mb-4">Toast Messages</h3>
                <div className="space-y-3">
                  <Toast type="success" message="Operation completed successfully!" />
                  <Toast type="error" message="An error occurred while processing." />
                  <Toast type="warning" message="Please review your settings." />
                  <Toast type="info" message="New update available." />
                </div>
              </Card>

              {/* Loading States */}
              <Card className="p-6">
                <h3 className="mb-4">Loading States</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <LoadingSpinner size="small" />
                    <span className="text-sm">Small spinner</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <LoadingSpinner size="default" />
                    <span className="text-sm">Default spinner</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <LoadingSpinner size="large" />
                    <span className="text-sm">Large spinner</span>
                  </div>
                </div>
              </Card>

              {/* File Upload */}
              <Card className="p-6">
                <h3 className="mb-4">File Upload</h3>
                <ModernFileUpload onFileSelect={() => {}} />
              </Card>
            </div>
          </TabsContent>

          {/* Future Components */}
          <TabsContent value="future" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Onboarding Flow Button */}
              <Card className="p-6">
                <h3 className="mb-4">Onboarding Flow</h3>
                <div className="space-y-4">
                  <p className="text-sm text-brand-neutral">
                    Access the complete login and registration flow
                  </p>
                  <Button 
                    onClick={() => window.location.reload()}
                    className="w-full bg-brand-primary hover:bg-brand-primary-dark"
                  >
                    Go to Login Page
                  </Button>
                </div>
              </Card>

              {/* Notification Bell */}
              <Card className="p-6">
                <h3 className="mb-4">Notification Bell</h3>
                <div className="flex items-center gap-4">
                  <NotificationBell />
                  <span className="text-sm">Interactive notification indicator</span>
                </div>
              </Card>

              {/* Status Indicators */}
              <Card className="p-6">
                <h3 className="mb-4">Status Indicators</h3>
                <div className="space-y-3">
                  <StatusIndicator status="online" />
                  <StatusIndicator status="offline" />
                  <StatusIndicator status="away" />
                  <StatusIndicator status="busy" />
                </div>
              </Card>

              {/* Floating Action Button */}
              <Card className="p-6">
                <h3 className="mb-4">Floating Action Button</h3>
                <div className="flex items-center gap-4">
                  <FloatingActionButton onClick={() => {}} />
                  <span className="text-sm">Floating action button</span>
                </div>
              </Card>

              {/* Command Palette */}
              <Card className="p-6">
                <h3 className="mb-4">Command Palette</h3>
                <div className="space-y-4">
                  <Button 
                    onClick={() => setShowCommandPalette(true)}
                    variant="outline"
                    className="w-full"
                  >
                    Open Command Palette
                  </Button>
                  {showCommandPalette && (
                    <CommandPalette 
                      isOpen={showCommandPalette} 
                      onClose={() => setShowCommandPalette(false)} 
                    />
                  )}
                </div>
              </Card>

              {/* Rich Text Editor */}
              <Card className="p-6 lg:col-span-2">
                <h3 className="mb-4">Rich Text Editor</h3>
                <RichTextEditor 
                  value={richTextValue}
                  onChange={setRichTextValue}
                />
              </Card>

              {/* Advanced Data Table */}
              <Card className="p-6 lg:col-span-2">
                <h3 className="mb-4">Advanced Data Table</h3>
                <AdvancedDataTable />
              </Card>
            </div>
          </TabsContent>

          {/* Tab Design Options */}
          <TabsContent value="tab-designs" className="space-y-8">
            <div className="bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 dark:from-brand-primary/20 dark:to-brand-accent/20 p-6 rounded-xl border border-brand-primary/20">
              <h2 className="text-2xl font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-2">
                Top-Level Tab Design Options
              </h2>
              <p className="text-brand-neutral dark:text-brand-neutral-light mb-4">
                Four different design patterns for top-level navigation tabs. Choose the style that best fits your interface needs.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
                  4 Designs
                </Badge>
                <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
                  Responsive
                </Badge>
                <Badge variant="outline" className="bg-white/50 dark:bg-slate-900/50">
                  Customizable
                </Badge>
              </div>
            </div>

            {/* Option 1: Simple Bottom Border */}
            <Card className="p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
                Simple Bottom Border (Minimal)
              </h3>
              <p className="text-sm text-brand-neutral mb-6">
                Clean and minimal design with just a bottom border indicator. Perfect for modern, uncluttered interfaces.
              </p>
              
              <Card className="border-2 border-dashed p-8 bg-background">
                <TabDesignOption1 />
              </Card>
              
              <div className="mt-4 p-4 bg-brand-secondary/30 rounded-lg">
                <p className="text-xs text-brand-neutral mb-2"><strong>Best for:</strong> Minimal designs, modern apps like GitHub, Linear</p>
                <p className="text-xs text-brand-neutral"><strong>Pros:</strong> Cleanest look, doesn't compete with content • <strong>Cons:</strong> Might be too subtle</p>
              </div>
            </Card>

            {/* Option 2: Rounded Pill Style */}
            <Card className="p-6 border-2 border-brand-primary/30 bg-gradient-to-br from-brand-primary/5 to-transparent">
              <div className="flex items-center justify-between mb-4">
                <h3 className="flex items-center gap-2">
                  <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
                  Rounded Pill Style (Recommended) ⭐
                </h3>
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                  ✨ Currently Used
                </Badge>
              </div>
              <p className="text-sm text-brand-neutral mb-6">
                Balanced design with rounded corners and clear active state. Currently implemented in CustomizePage.
              </p>
              
              <Card className="border-2 border-dashed p-8 bg-background">
                <TabDesignOption2 />
              </Card>
              
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-xs text-green-700 dark:text-green-300 mb-2"><strong>Best for:</strong> Professional dashboards, balanced interfaces</p>
                <p className="text-xs text-green-700 dark:text-green-300"><strong>Pros:</strong> Clear but not heavy, modern aesthetic, good visual hierarchy • <strong>Cons:</strong> None significant</p>
              </div>
            </Card>

            {/* Option 3: Segmented Control */}
            <Card className="p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
                Segmented Control (iOS-style)
              </h3>
              <p className="text-sm text-brand-neutral mb-6">
                Contained button group with sliding active indicator. Premium, polished look.
              </p>
              
              <Card className="border-2 border-dashed p-8 bg-background">
                <TabDesignOption3 />
              </Card>
              
              <div className="mt-4 p-4 bg-brand-secondary/30 rounded-lg">
                <p className="text-xs text-brand-neutral mb-2"><strong>Best for:</strong> Premium applications, mobile-first designs</p>
                <p className="text-xs text-brand-neutral"><strong>Pros:</strong> Polished, clear selection • <strong>Cons:</strong> Takes more space, might feel "app-like"</p>
              </div>
            </Card>

            {/* Option 4: Tab Bar with Border */}
            <Card className="p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <span className="bg-brand-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">4</span>
                Tab Bar with Border Separator
              </h3>
              <p className="text-sm text-brand-neutral mb-6">
                Traditional tab design with full-width border separator. Clear hierarchy and professional appearance.
              </p>
              
              <Card className="border-2 border-dashed p-8 bg-background">
                <TabDesignOption4 />
              </Card>
              
              <div className="mt-4 p-4 bg-brand-secondary/30 rounded-lg">
                <p className="text-xs text-brand-neutral mb-2"><strong>Best for:</strong> Enterprise applications, traditional dashboards</p>
                <p className="text-xs text-brand-neutral"><strong>Pros:</strong> Professional, familiar pattern, clear sections • <strong>Cons:</strong> Takes vertical space</p>
              </div>
            </Card>

            {/* Comparison */}
            <Card className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 border-2">
              <h3 className="mb-4">📊 Quick Comparison</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-5 gap-4 text-sm">
                  <div className="font-semibold">Design</div>
                  <div className="font-semibold text-center">Visual Weight</div>
                  <div className="font-semibold text-center">Clarity</div>
                  <div className="font-semibold text-center">Modern</div>
                  <div className="font-semibold text-center">Space Used</div>
                </div>
                <Separator />
                <div className="grid grid-cols-5 gap-4 text-sm items-center">
                  <div>Bottom Border</div>
                  <div className="text-center">⭐</div>
                  <div className="text-center">⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐⭐</div>
                </div>
                <div className="grid grid-cols-5 gap-4 text-sm items-center bg-green-100 dark:bg-green-950/30 p-2 rounded">
                  <div className="font-semibold">Rounded Pill ⭐</div>
                  <div className="text-center">⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐</div>
                </div>
                <div className="grid grid-cols-5 gap-4 text-sm items-center">
                  <div>Segmented Control</div>
                  <div className="text-center">⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐</div>
                </div>
                <div className="grid grid-cols-5 gap-4 text-sm items-center">
                  <div>Tab Bar + Border</div>
                  <div className="text-center">⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐</div>
                  <div className="text-center">⭐⭐⭐</div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Snackbars / Notifications Tab */}
          <SnackbarsTab />

          {/* Conversation UI / Quick Actions Tab */}
          <TabsContent value="conversation-ui" className="space-y-8">
            <ConversationQuickActionsShowcase />
          </TabsContent>

          {/* Conversations Tab - Layout Demos */}
          <TabsContent value="conversations" className="space-y-8">
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
                Conversations Page Layout Options
              </h2>
              <p className="text-brand-neutral">
                Comparing two modern approaches for organizing Active, Pending, Closed, and Missed tabs with My Chats/All Chats filtering
              </p>
            </div>

            {/* Option 1: Primary Tabs + Segmented Control */}
            <Card className="p-6 border-2 border-brand-primary/20">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-brand-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Option 1
                  </span>
                  <h3 className="text-xl font-semibold text-brand-neutral-dark">
                    Primary Tabs + Segmented Control ⭐
                  </h3>
                </div>
                <p className="text-sm text-brand-neutral">
                  Clean hierarchy: Status (primary) → Ownership (secondary). Segmented control appears for Active & Pending tabs.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    ✓ Most Intuitive
                  </Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    ✓ Mobile Friendly
                  </Badge>
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    ✓ Clean & Modern
                  </Badge>
                </div>
              </div>
              <ConversationsOption1Demo />
            </Card>

            {/* Option 4: Side Filter Panel */}
            <Card className="p-6 border-2 border-purple-200 dark:border-purple-800">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Option 4
                  </span>
                  <h3 className="text-xl font-semibold text-brand-neutral-dark">
                    Side Filter Panel
                  </h3>
                </div>
                <p className="text-sm text-brand-neutral">
                  Modern approach with sidebar filters (like Slack/Discord). Unlimited room for future filters.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    ✓ Professional
                  </Badge>
                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                    ✓ Scalable
                  </Badge>
                  <Badge variant="outline" className="bg-cyan-50 text-cyan-700 border-cyan-200">
                    ✓ Trending
                  </Badge>
                </div>
              </div>
              <ConversationsOption4Demo />
            </Card>

            {/* Comparison Table */}
            <Card className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950">
              <h3 className="text-lg font-semibold text-brand-neutral-dark mb-4">
                📊 Feature Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-brand-primary/20">
                      <th className="text-left py-3 px-4 font-semibold text-brand-neutral-dark">Feature</th>
                      <th className="text-center py-3 px-4 font-semibold text-brand-neutral-dark">Option 1</th>
                      <th className="text-center py-3 px-4 font-semibold text-brand-neutral-dark">Option 4</th>
                    </tr>
                  </thead>
                  <tbody className="text-brand-neutral">
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Visual Hierarchy</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Mobile Experience</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Desktop Experience</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Space Efficiency</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Scalability (Future Filters)</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Ease of Understanding</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4">Modern Aesthetic</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                    </tr>
                    <tr className="bg-brand-secondary/20">
                      <td className="py-3 px-4 font-semibold">Overall Score</td>
                      <td className="text-center py-3 px-4 font-semibold text-green-600">30/35</td>
                      <td className="text-center py-3 px-4 font-semibold text-purple-600">29/35</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-4 bg-white dark:bg-slate-800 rounded-lg border border-brand-primary/20">
                <p className="text-sm text-brand-neutral">
                  <strong className="text-brand-neutral-dark">💡 Recommendation:</strong> Option 1 is slightly better for your use case 
                  because users frequently switch between My/All chats, making the always-visible segmented control more efficient. 
                  However, Option 4 would be better if you plan to add many more filters in the future.
                </p>
              </div>
            </Card>
          </TabsContent>

          {/* Chat Components Tab */}
          <TabsContent value="chat-components" className="space-y-8">
            <ChatSessionSeparatorShowcase />
            
            <div className="my-8 border-t border-border" />
            
            {/* Document Preview Showcase */}
            <Card className="p-8">
              <div className="mb-6">
                <h2 className="text-2xl mb-2">Document Preview</h2>
                <p className="text-muted-foreground">
                  Document attachment preview components for chat messages with file type detection, icons, and download actions.
                </p>
              </div>

              <div className="space-y-8">
                {/* Chat Variant */}
                <div>
                  <h3 className="mb-4">Chat Variant (Compact)</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Compact design optimized for chat message bubbles
                  </p>
                  <div className="space-y-3 max-w-md">
                    <DocumentPreview 
                      src="#"
                      docName="Project_Proposal_2024.pdf"
                      fileSize="2.4 MB"
                      variant="chat"
                    />
                    <DocumentPreview 
                      src="#"
                      docName="Annual_Report.xlsx"
                      fileSize="1.8 MB"
                      variant="chat"
                    />
                    <DocumentPreview 
                      src="#"
                      docName="Meeting_Notes.docx"
                      fileSize="856 KB"
                      variant="chat"
                    />
                    <DocumentPreview 
                      src="#"
                      docName="presentation_slides.pptx"
                      fileSize="5.2 MB"
                      variant="chat"
                    />
                  </div>
                </div>

                <Separator />

                {/* Showcase Variant */}
                <div>
                  <h3 className="mb-4">Showcase Variant (Detailed)</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Detailed design with separate open and download actions
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <DocumentPreview 
                      src="#"
                      docName="Technical_Documentation.pdf"
                      fileSize="3.2 MB"
                      variant="showcase"
                    />
                    <DocumentPreview 
                      src="#"
                      docName="Financial_Data_Q4.xlsx"
                      fileSize="1.5 MB"
                      variant="showcase"
                    />
                    <DocumentPreview 
                      src="#"
                      docName="Contract_Agreement.docx"
                      fileSize="425 KB"
                      variant="showcase"
                    />
                    <DocumentPreview 
                      src="#"
                      docName="design_mockups.zip"
                      fileSize="12.8 MB"
                      variant="showcase"
                    />
                  </div>
                </div>

                <Separator />

                {/* Different File Types */}
                <div>
                  <h3 className="mb-4">Supported File Types</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Color-coded icons for different file types
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <DocumentPreview src="#" docName="document.pdf" fileSize="2.1 MB" variant="chat" />
                    <DocumentPreview src="#" docName="spreadsheet.xlsx" fileSize="1.3 MB" variant="chat" />
                    <DocumentPreview src="#" docName="presentation.pptx" fileSize="4.5 MB" variant="chat" />
                    <DocumentPreview src="#" docName="image.png" fileSize="856 KB" variant="chat" />
                    <DocumentPreview src="#" docName="archive.zip" fileSize="8.2 MB" variant="chat" />
                    <DocumentPreview src="#" docName="code.tsx" fileSize="12 KB" variant="chat" />
                    <DocumentPreview src="#" docName="audio.mp3" fileSize="3.7 MB" variant="chat" />
                    <DocumentPreview src="#" docName="video.mp4" fileSize="24.5 MB" variant="chat" />
                    <DocumentPreview src="#" docName="readme.txt" fileSize="4 KB" variant="chat" />
                  </div>
                </div>

                <Separator />

                {/* In Chat Context */}
                <div>
                  <h3 className="mb-4">In Chat Message Context</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Document previews as they appear in actual chat messages
                  </p>
                  <div className="space-y-4 bg-muted/30 rounded-xl p-6">
                    {/* Received message with document */}
                    <div className="flex gap-3">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col gap-2 max-w-md">
                        <div className="bg-card border border-border rounded-lg p-3">
                          <p className="text-sm mb-3">Here are the documents you requested:</p>
                          <DocumentPreview 
                            src="#"
                            docName="Q4_Financial_Report.pdf"
                            fileSize="2.4 MB"
                            variant="chat"
                          />
                        </div>
                        <span className="text-xs text-muted-foreground px-2">10:30 AM</span>
                      </div>
                    </div>

                    {/* Sent message with document */}
                    <div className="flex gap-3 justify-end">
                      <div className="flex flex-col gap-2 items-end max-w-md">
                        <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-lg p-3">
                          <p className="text-sm mb-3">Thanks! Here{`'`}s the updated version:</p>
                          <DocumentPreview 
                            src="#"
                            docName="Updated_Budget_Proposal.xlsx"
                            fileSize="1.8 MB"
                            variant="chat"
                          />
                        </div>
                        <span className="text-xs text-muted-foreground px-2">10:32 AM</span>
                      </div>
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback>ME</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Usage Example */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="text-sm mb-3">Usage Example</h4>
                  <pre className="text-xs bg-card border border-border rounded p-3 overflow-x-auto">
{`import DocumentPreview from "../layouts/DocumentPreview";

// Chat variant (compact)
<DocumentPreview 
  src="/files/document.pdf"
  docName="Project_Proposal.pdf"
  fileSize="2.4 MB"
  variant="chat"
/>

// Showcase variant (detailed)
<DocumentPreview 
  src="/files/document.pdf"
  docName="Project_Proposal.pdf"
  fileSize="2.4 MB"
  variant="showcase"
/>`}
                  </pre>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* WhatsApp Tab */}
          <TabsContent value="whatsapp-actions" className="space-y-8">
            <WhatsAppMessageActionsShowcase />
          </TabsContent>

          {/* Popups Tab */}
          <TabsContent value="popups" className="space-y-8">
            <DeleteConfirmationDialogShowcase />
            
            <div className="my-8 border-t border-border" />
            
            <AssignAgentPopupShowcase />
            
            <div className="my-8 border-t border-border" />
            
            <AgentConnectionStatusShowcase />
            
            <div className="my-8 border-t border-border" />
            
            {/* Contact Sales Admin */}
            <Card className="p-8">
              <div className="mb-6">
                <h2 className="mb-2">Contact Sales Admin Component</h2>
                <p className="text-muted-foreground">
                  Clean, centered component for integration setup that requires sales team assistance. 
                  Uses semantic design tokens and lucide-react icons for a modern, easy-to-understand interface.
                </p>
              </div>
              
              <div className="space-y-8">
                {/* Example 1 */}
                <div>
                  <div className="mb-3 pb-2 border-b border-border">
                    <h4 className="text-primary">WhatsApp Integration</h4>
                  </div>
                  <ContactSalesAdmin integration_name="WhatsApp" />
                </div>
                
                {/* Example 2 */}
                <div>
                  <div className="mb-3 pb-2 border-b border-border">
                    <h4 className="text-primary">Salesforce CRM Integration</h4>
                  </div>
                  <ContactSalesAdmin integration_name="Salesforce CRM" />
                </div>
                
                {/* Example 3 */}
                <div>
                  <div className="mb-3 pb-2 border-b border-border">
                    <h4 className="text-primary">Slack Integration</h4>
                  </div>
                  <ContactSalesAdmin integration_name="Slack" />
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Internal Tab */}
          <TabsContent value="internal" className="space-y-8">
            <Tabs defaultValue="persona" className="space-y-6">
              <TabsList>
                <TabsTrigger value="persona">Persona Configuration</TabsTrigger>
              </TabsList>
              
              <TabsContent value="persona">
                <InternalPersonaConfigShowcase />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* Empty States Tab */}
          <TabsContent value="empty-states" className="space-y-8">
            <EmptyStateShowcase />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}