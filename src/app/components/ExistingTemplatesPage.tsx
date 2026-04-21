import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import {
  Search,
  Grid3X3,
  List,
  Eye,
  Edit3,
  Trash2,
  RefreshCw,
  Filter,
  FileText,
  Image,
  Video,
  Phone,
  ExternalLink,
  Calendar,
  Globe,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  MoreHorizontal,
  MessageSquare,
  CheckCircle,
  Timer,
  Ban,
  TrendingUp,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { toast } from "sonner@2.0.3";

interface TemplateButton {
  id: string;
  type: "QUICK_REPLY" | "PHONE_NUMBER" | "URL";
  text: string;
  phoneNumber?: string;
  url?: string;
}

interface Template {
  id: string;
  name: string;
  status: "APPROVED" | "PENDING" | "REJECTED";
  category: string;
  language: string;
  createdAt: string;
  lastModified: string;
  headerType?: "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT";
  headerText?: string;
  body: string;
  footer?: string;
  buttons: TemplateButton[];
  templateId?: string;
}

const LANGUAGES = [
  { value: "en_US", label: "English (US)" },
  { value: "en_GB", label: "English (UK)" },
  { value: "es_ES", label: "Spanish (Spain)" },
  { value: "es_MX", label: "Spanish (Mexico)" },
  { value: "fr_FR", label: "French" },
  { value: "de_DE", label: "German" },
  { value: "it_IT", label: "Italian" },
  { value: "pt_BR", label: "Portuguese (Brazil)" },
  { value: "ru_RU", label: "Russian" },
  { value: "ja_JP", label: "Japanese" },
  { value: "ko_KR", label: "Korean" },
  { value: "zh_CN", label: "Chinese (Simplified)" },
  { value: "ar_AR", label: "Arabic" },
  { value: "hi_IN", label: "Hindi" },
];

// Mock data - Enhanced with more realistic examples
const mockTemplates: Template[] = [
  {
    id: "1",
    name: "welcome_message",
    status: "APPROVED",
    category: "UTILITY",
    language: "en_US",
    createdAt: "2024-01-15T10:30:00Z",
    lastModified: "2024-01-15T10:30:00Z",
    headerType: "TEXT",
    headerText: "Welcome to {{company_name}}! 🎉",
    body: "Hi {{customer_name}}, thank you for choosing us. We're excited to serve you and provide the best experience possible!",
    footer: "Best regards, Support Team",
    buttons: [
      { id: "1", type: "QUICK_REPLY", text: "Get Started" },
      {
        id: "2",
        type: "PHONE_NUMBER",
        text: "Call Support",
        phoneNumber: "+1234567890",
      },
    ],
    templateId: "TPL_001",
  },
  {
    id: "2",
    name: "appointment_reminder",
    status: "PENDING",
    category: "UTILITY",
    language: "en_US",
    createdAt: "2024-01-20T14:15:00Z",
    lastModified: "2024-01-22T09:45:00Z",
    body: "Hi {{customer_name}}, this is a friendly reminder for your appointment on {{appointment_date}} at {{appointment_time}}. We look forward to seeing you!",
    footer: "Reply CONFIRM to confirm your appointment",
    buttons: [
      { id: "1", type: "QUICK_REPLY", text: "Confirm" },
      { id: "2", type: "QUICK_REPLY", text: "Reschedule" },
      { id: "3", type: "QUICK_REPLY", text: "Cancel" },
    ],
    templateId: "TPL_002",
  },
  {
    id: "3",
    name: "promotional_offer",
    status: "REJECTED",
    category: "MARKETING",
    language: "en_US",
    createdAt: "2024-01-10T16:20:00Z",
    lastModified: "2024-01-12T11:30:00Z",
    headerType: "IMAGE",
    body: "🎊 Special offer! Get {{discount_percentage}}% off on all items. Limited time only - don't miss out on these amazing deals!",
    footer: "Terms and conditions apply",
    buttons: [
      {
        id: "1",
        type: "URL",
        text: "Shop Now",
        url: "https://example.com/shop",
      },
    ],
    templateId: "TPL_003",
  },
  {
    id: "4",
    name: "order_confirmation",
    status: "APPROVED",
    category: "UTILITY",
    language: "en_US",
    createdAt: "2024-01-25T12:00:00Z",
    lastModified: "2024-01-25T12:00:00Z",
    headerType: "TEXT",
    headerText: "Order Confirmed! 📦",
    body: "Thank you {{customer_name}}! Your order #{{order_number}} has been confirmed and will be delivered by {{delivery_date}}.",
    footer: "Track your order anytime",
    buttons: [
      {
        id: "1",
        type: "URL",
        text: "Track Order",
        url: "https://example.com/track",
      },
      { id: "2", type: "QUICK_REPLY", text: "Contact Support" },
    ],
    templateId: "TPL_004",
  },
  {
    id: "5",
    name: "payment_reminder",
    status: "PENDING",
    category: "UTILITY",
    language: "en_US",
    createdAt: "2024-01-28T08:45:00Z",
    lastModified: "2024-01-28T08:45:00Z",
    body: "Hi {{customer_name}}, your payment of ${{amount}} is due on {{due_date}}. Please make your payment to avoid any late fees.",
    footer: "Questions? We're here to help!",
    buttons: [
      {
        id: "1",
        type: "URL",
        text: "Pay Now",
        url: "https://example.com/pay",
      },
      {
        id: "2",
        type: "PHONE_NUMBER",
        text: "Call Us",
        phoneNumber: "+1234567890",
      },
    ],
    templateId: "TPL_005",
  },
  {
    id: "6",
    name: "survey_feedback",
    status: "APPROVED",
    category: "MARKETING",
    language: "en_US",
    createdAt: "2024-02-01T15:30:00Z",
    lastModified: "2024-02-01T15:30:00Z",
    headerType: "TEXT",
    headerText: "We value your feedback! 💭",
    body: "Hi {{customer_name}}, how was your recent experience with us? Your feedback helps us improve our services.",
    buttons: [
      {
        id: "1",
        type: "URL",
        text: "Take Survey",
        url: "https://example.com/survey",
      },
      { id: "2", type: "QUICK_REPLY", text: "Not now" },
    ],
    templateId: "TPL_006",
  },
];

interface ExistingTemplatesPageProps {
  onNavigateToIntegration?: () => void;
}

export default function ExistingTemplatesPage({
  onNavigateToIntegration,
}: ExistingTemplatesPageProps) {
  const [templates, setTemplates] =
    useState<Template[]>(mockTemplates);
  const [viewMode, setViewMode] = useState<"grid" | "list">(
    "grid",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<string>("all");
  const [categoryFilter, setCategoryFilter] =
    useState<string>("all");
  const [selectedTemplate, setSelectedTemplate] =
    useState<Template | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isWhatsAppIntegrated, setIsWhatsAppIntegrated] =
    useState(false); // Mock integration status
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      template.body
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      template.templateId
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      template.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" ||
      template.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Template statistics
  const templateStats = {
    total: templates.length,
    approved: templates.filter((t) => t.status === "APPROVED")
      .length,
    pending: templates.filter((t) => t.status === "PENDING")
      .length,
    rejected: templates.filter((t) => t.status === "REJECTED")
      .length,
    thisMonth: templates.filter((t) => {
      const templateDate = new Date(t.createdAt);
      const now = new Date();
      return (
        templateDate.getMonth() === now.getMonth() &&
        templateDate.getFullYear() === now.getFullYear()
      );
    }).length,
  };

  // Template stats cards configuration
  const statsCards = [
    {
      id: "total",
      title: "Total Templates",
      value: templateStats.total.toString(),
      icon: MessageSquare,
      bgColor: "bg-gradient-to-br from-[#006489] to-[#004d6b]",
      color: "text-[#006489]",
      glowStyle:
        "0px 4px 16px 0px rgba(0,100,137,0.15), 0px 1px 4px 0px rgba(0,100,137,0.08)",
    },
    {
      id: "approved",
      title: "Approved",
      value: templateStats.approved.toString(),
      icon: CheckCircle,
      bgColor: "bg-gradient-to-br from-[#10b981] to-[#059669]",
      color: "text-[#10b981]",
      glowStyle:
        "0px 4px 16px 0px rgba(16,185,129,0.15), 0px 1px 4px 0px rgba(16,185,129,0.08)",
    },
    {
      id: "pending",
      title: "Pending Review",
      value: templateStats.pending.toString(),
      icon: Timer,
      bgColor: "bg-gradient-to-br from-[#f59e0b] to-[#d97706]",
      color: "text-[#f59e0b]",
      glowStyle:
        "0px 4px 16px 0px rgba(245,158,11,0.15), 0px 1px 4px 0px rgba(245,158,11,0.08)",
    },
    {
      id: "rejected",
      title: "Rejected",
      value: templateStats.rejected.toString(),
      icon: Ban,
      bgColor: "bg-gradient-to-br from-[#ef4444] to-[#dc2626]",
      color: "text-[#ef4444]",
      glowStyle:
        "0px 4px 16px 0px rgba(239,68,68,0.15), 0px 1px 4px 0px rgba(239,68,68,0.08)",
    },
    {
      id: "thisMonth",
      title: "Created This Month",
      value: templateStats.thisMonth.toString(),
      icon: TrendingUp,
      bgColor: "bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed]",
      color: "text-[#8b5cf6]",
      glowStyle:
        "0px 4px 16px 0px rgba(139,92,246,0.15), 0px 1px 4px 0px rgba(139,92,246,0.08)",
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "APPROVED":
        return {
          color: "bg-green-50 text-green-700 border-green-200",
          icon: CheckCircle2,
          label: "Approved",
        };
      case "PENDING":
        return {
          color: "bg-blue-50 text-blue-700 border-blue-200",
          icon: Clock,
          label: "In Review",
        };
      case "REJECTED":
        return {
          color: "bg-red-50 text-red-700 border-red-200",
          icon: XCircle,
          label: "Rejected",
        };
      default:
        return {
          color: "bg-gray-50 text-gray-700 border-gray-200",
          icon: AlertCircle,
          label: status,
        };
    }
  };

  const getHeaderIcon = (headerType?: string) => {
    switch (headerType) {
      case "IMAGE":
        return Image;
      case "VIDEO":
        return Video;
      case "DOCUMENT":
        return FileText;
      default:
        return FileText;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleView = (template: Template) => {
    setSelectedTemplate(template);
    setShowPreview(true);
  };

  const handleEdit = (template: Template) => {
    if (template.status !== "APPROVED") {
      toast.error("Only approved templates can be edited");
      return;
    }
    toast.info(`Editing template: ${template.name}`);
  };

  const handleDelete = async (template: Template) => {
    try {
      setTemplates((prev) =>
        prev.filter((t) => t.id !== template.id),
      );
      toast.success(
        `Template "${template.name}" deleted successfully`,
      );
    } catch (error) {
      toast.error("Failed to delete template");
    }
  };

  const handleRefresh = async () => {
    if (!isWhatsAppIntegrated) {
      toast.error(
        "WhatsApp integration required. Please integrate WhatsApp first in the Integration page.",
      );
      return;
    }

    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Templates refreshed successfully");
    }, 2000);
  };

  const handleSetupWhatsAppIntegration = () => {
    if (onNavigateToIntegration) {
      onNavigateToIntegration();
      toast.success(
        "Navigating to WhatsApp Integration setup...",
      );
    }
  };

  const renderGridView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {filteredTemplates.map((template) => {
        const statusConfig = getStatusConfig(template.status);
        const StatusIcon = statusConfig.icon;
        const HeaderIcon = getHeaderIcon(template.headerType);

        return (
          <Card
            key={template.id}
            className="group hover:shadow-lg transition-all duration-200 border-0 shadow-md"
          >
            <div className="p-4">
              {/* Template Name and Status - Same Line */}
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-1">
                  {template.headerType && (
                    <div className="flex-shrink-0">
                      <HeaderIcon className="w-4 h-4 text-brand-neutral" />
                    </div>
                  )}
                  <h3 className="font-medium text-brand-neutral-dark">
                    {template.name}
                  </h3>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium ${statusConfig.color}`}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  {statusConfig.label}
                </div>
              </div>

              {/* Category and Language */}
              <div className="flex items-center gap-2 mb-3 text-sm">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    template.category === "UTILITY"
                      ? "bg-blue-50 text-blue-700"
                      : template.category === "MARKETING"
                        ? "bg-purple-50 text-purple-700"
                        : "bg-gray-50 text-gray-700"
                  }`}
                >
                  {template.category}
                </span>
                <span className="text-brand-neutral-light">
                  •
                </span>
                <span className="text-brand-neutral">
                  {
                    LANGUAGES.find(
                      (l) => l.value === template.language,
                    )?.label
                  }
                </span>
              </div>

              {/* Body Text - Single Line */}
              <div className="text-sm text-brand-neutral mb-4 line-clamp-1">
                {template.body}
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <Button
                    onClick={() => handleView(template)}
                    variant="ghost"
                    size="sm"
                    className="p-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </Button>
                  <Button
                    onClick={() => handleEdit(template)}
                    variant="ghost"
                    size="sm"
                    className=" p-1 text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                    disabled={template.status !== "APPROVED"}
                  >
                    <Edit3
                      className={`w-4 h-4 ${template.status !== "APPROVED" ? "text-gray-400" : ""}`}
                    />
                    Edit
                  </Button>
                </div>
                <div>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className=" p-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Delete Template
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "
                          {template.name}"? This action cannot
                          be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(template)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );

  // Template stats cards component
  const TemplateStatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {statsCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="relative bg-background rounded-2xl border border-border hover:shadow-xl transition-all duration-300 p-6 group"
            style={{
              boxShadow: stat.glowStyle,
            }}
          >
            {/* Small Icon with 5% opacity background and gradient color */}
            <div className="absolute top-6 right-6 w-15 h-15 rounded-2xl flex items-center justify-center overflow-hidden">
              {/* 5% opacity gradient background */}
              <div
                className={`absolute inset-0 ${stat.bgColor} opacity-10`}
              />
              {/* Icon with gradient color */}
              <div className="rounded p-1 flex items-center justify-center">
                <Icon
                  size={30}
                  className={`${stat.color} w-full h-full`}
                />
              </div>
            </div>
            {/* Header */}
            <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-3">
              {stat.title}
            </h3>
            {/* Primary Value - Focus Point */}
            <div className="mb-2">
              <div className="text-5xl font-bold text-brand-neutral-dark leading-none mb-1 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderListView = () => (
    <div className="space-y-3">
      {filteredTemplates.map((template) => {
        const statusConfig = getStatusConfig(template.status);
        const StatusIcon = statusConfig.icon;
        const HeaderIcon = getHeaderIcon(template.headerType);

        return (
          <Card
            key={template.id}
            className="group hover:shadow-md transition-all duration-200 border-0 shadow-sm"
          >
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {/* Template Name and Status */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-brand-neutral-dark truncate">
                        {template.name}
                      </h3>
                      {template.headerType && (
                        <HeaderIcon className="w-4 h-4 text-brand-neutral flex-shrink-0" />
                      )}
                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${statusConfig.color}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig.label}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-brand-neutral">
                      <span>
                        {
                          LANGUAGES.find(
                            (l) =>
                              l.value === template.language,
                          )?.label
                        }
                      </span>
                      <span className="text-brand-neutral-light">
                        •
                      </span>
                      <span className="px-2 py-0.5 bg-brand-secondary rounded text-xs font-medium text-brand-neutral-dark">
                        {template.category}
                      </span>
                      <span className="text-brand-neutral-light">
                        •
                      </span>
                      <span className="text-xs">
                        Modified{" "}
                        {formatDate(template.lastModified)}
                      </span>
                    </div>
                  </div>

                  {/* Template Preview */}
                  <div className="hidden lg:block flex-1 max-w-md">
                    <div className="text-sm text-brand-neutral line-clamp-1">
                      {template.body}
                    </div>
                    {template.buttons.length > 0 && (
                      <div className="flex items-center gap-1 mt-1">
                        {template.buttons
                          .slice(0, 3)
                          .map((button) => (
                            <div
                              key={button.id}
                              className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded-sm text-xs text-gray-600"
                            >
                              {button.type ===
                                "PHONE_NUMBER" && (
                                <Phone className="w-3 h-3" />
                              )}
                              {button.type === "URL" && (
                                <ExternalLink className="w-3 h-3" />
                              )}
                              {button.text}
                            </div>
                          ))}
                        {template.buttons.length > 3 && (
                          <span className="text-xs text-brand-neutral">
                            +{template.buttons.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <Button
                      onClick={() => handleView(template)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleEdit(template)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      disabled={template.status !== "APPROVED"}
                    >
                      <Edit3
                        className={`w-4 h-4 ${template.status !== "APPROVED" ? "text-gray-400" : ""}`}
                      />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Delete Template
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "
                            {template.name}"? This action cannot
                            be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() =>
                              handleDelete(template)
                            }
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-brand-neutral-dark">
            Existing Templates
          </h2>
          <p className="text-brand-neutral mt-1">
            Manage your created templates
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={`${
              !isWhatsAppIntegrated
                ? "opacity-50 cursor-not-allowed"
                : ""
            } bg-brand-primary hover:bg-brand-primary-dark`}
          >
            <RefreshCw
              className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh Status
          </Button>
        </div>
      </div>

      {/* Template Statistics */}
      <TemplateStatsCards />

      {/* Integration Warning */}
      {!isWhatsAppIntegrated && (
        <Card className="p-6 shadow-lg border-0 bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-l-orange-400">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-orange-800 mb-2">
                    WhatsApp Integration Required
                  </h3>
                  <p className="text-orange-700 text-sm leading-relaxed">
                    To manage and sync your WhatsApp templates,
                    you need to set up WhatsApp integration
                    first. This will allow you to refresh
                    template statuses and sync with Meta's
                    systems.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Button
                    onClick={handleSetupWhatsAppIntegration}
                    className="bg-orange-600 hover:bg-orange-700 text-white shadow-sm"
                  >
                    Setup WhatsApp Integration
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Search and Filters */}
      <Card className="p-6 shadow-lg border-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 ">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-neutral w-4 h-4" />
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Select
              value={statusFilter}
              onValueChange={setStatusFilter}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="APPROVED">
                  Approved
                </SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="REJECTED">
                  Rejected
                </SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={categoryFilter}
              onValueChange={setCategoryFilter}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  All Categories
                </SelectItem>
                <SelectItem value="UTILITY">Utility</SelectItem>
                <SelectItem value="MARKETING">
                  Marketing
                </SelectItem>
                <SelectItem value="AUTHENTICATION">
                  Authentication
                </SelectItem>
              </SelectContent>
            </Select>

            <div className="flex rounded-lg border border-border overflow-hidden">
              <Button
                variant={
                  viewMode === "grid" ? "default" : "ghost"
                }
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-none"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={
                  viewMode === "list" ? "default" : "ghost"
                }
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Templates Display */}
      <Card className="border-0 bg-transparent">
        <div className="">
          {filteredTemplates.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 text-brand-neutral mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                No templates found
              </h3>
              <p className="text-brand-neutral">
                {searchQuery ||
                statusFilter !== "all" ||
                categoryFilter !== "all"
                  ? "Try adjusting your search or filter criteria."
                  : "Create your first WhatsApp template to get started."}
              </p>
            </div>
          ) : (
            <>
              {viewMode === "grid"
                ? renderGridView()
                : renderListView()}
            </>
          )}
        </div>
      </Card>

      {/* Template Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Template Preview</DialogTitle>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="bg-green-50 rounded-lg p-4 max-w-xs mx-auto">
                {selectedTemplate.headerType &&
                  selectedTemplate.headerText && (
                    <div className="font-semibold text-sm mb-2 text-green-800">
                      {selectedTemplate.headerText}
                    </div>
                  )}
                <div className="text-sm text-green-700 mb-2">
                  {selectedTemplate.body}
                </div>
                {selectedTemplate.footer && (
                  <div className="text-xs text-green-600 opacity-80">
                    {selectedTemplate.footer}
                  </div>
                )}
                {selectedTemplate.buttons.length > 0 && (
                  <div className="mt-3 space-y-1">
                    {selectedTemplate.buttons.map((button) => (
                      <div
                        key={button.id}
                        className="bg-white border border-green-200 rounded px-3 py-1 text-center text-sm text-green-700 cursor-pointer hover:bg-green-50"
                      >
                        {button.type === "PHONE_NUMBER" &&
                          "📞 "}
                        {button.type === "URL" && "🔗 "}
                        {button.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}