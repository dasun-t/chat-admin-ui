import React, { useState, useRef } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import {
  Plus,
  Trash2,
  Upload,
  FileText,
  Image,
  Video,
  Phone,
  ExternalLink,
  Eye,
  EyeOff,
  Sun,
  Moon,
  CheckCircle,
  Copy,
  Lightbulb,
  BookOpen,
  FolderPlus,
  Folder,
  ChevronDown,
  ChevronRight,
  Info,
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import ExistingTemplatesPage from "./ExistingTemplatesPage";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";

interface TemplateButton {
  id: string;
  type: "QUICK_REPLY" | "PHONE_NUMBER" | "URL";
  text: string;
  phoneNumber?: string;
  url?: string;
}

interface TemplateFolder {
  id: string;
  name: string;
  color: string;
  description?: string;
}

interface ExampleTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  headerType?: "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT";
  headerText?: string;
  body: string;
  footer?: string;
  buttons: TemplateButton[];
  useCase: string;
  industry: string;
}

const CATEGORIES = [
  { value: "MARKETING", label: "Marketing" },
  { value: "UTILITY", label: "Utility" },
  { value: "AUTHENTICATION", label: "Authentication" },
];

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

const HEADER_TYPES = [
  { value: "TEXT", label: "Text", icon: FileText },
  { value: "IMAGE", label: "Image", icon: Image },
  { value: "VIDEO", label: "Video", icon: Video },
  { value: "DOCUMENT", label: "Document", icon: FileText },
];

const DEFAULT_FOLDERS: TemplateFolder[] = [
  { id: "1", name: "Marketing", color: "bg-purple-100 text-purple-700", description: "Promotional and marketing templates" },
  { id: "2", name: "Customer Support", color: "bg-blue-100 text-blue-700", description: "Support and help templates" },
  { id: "3", name: "Notifications", color: "bg-green-100 text-green-700", description: "System and automated notifications" },
  { id: "4", name: "Transactions", color: "bg-yellow-100 text-yellow-700", description: "Payment and order related templates" },
];

const EXAMPLE_TEMPLATES: ExampleTemplate[] = [
  {
    id: "1",
    name: "welcome_new_customer",
    category: "UTILITY",
    description: "Welcome message for new customers with quick action buttons",
    headerType: "TEXT",
    headerText: "Welcome to {{company_name}}! 🎉",
    body: "Hi {{customer_name}}, thank you for joining us! We're excited to help you get started. Your account is now active and ready to use.",
    footer: "Need help? We're here for you!",
    buttons: [
      { id: "1", type: "QUICK_REPLY", text: "Get Started" },
      { id: "2", type: "URL", text: "View Guide", url: "https://help.example.com" },
    ],
    useCase: "Customer onboarding",
    industry: "General"
  },
  {
    id: "2",
    name: "appointment_reminder",
    category: "UTILITY",
    description: "Appointment reminder with confirmation options",
    body: "Hi {{customer_name}}, this is a reminder for your {{service_type}} appointment on {{date}} at {{time}}. Please confirm or reschedule if needed.",
    footer: "See you soon!",
    buttons: [
      { id: "1", type: "QUICK_REPLY", text: "Confirm" },
      { id: "2", type: "QUICK_REPLY", text: "Reschedule" },
      { id: "3", type: "PHONE_NUMBER", text: "Call Us", phoneNumber: "+1234567890" },
    ],
    useCase: "Appointment management",
    industry: "Healthcare, Beauty, Services"
  },
  {
    id: "3",
    name: "order_shipped",
    category: "UTILITY",
    description: "Order shipment notification with tracking",
    headerType: "TEXT",
    headerText: "Your order is on the way! 📦",
    body: "Great news {{customer_name}}! Your order #{{order_number}} has been shipped and will arrive by {{delivery_date}}. Track your package anytime.",
    footer: "Happy shopping!",
    buttons: [
      { id: "1", type: "URL", text: "Track Package", url: "https://tracking.example.com" },
      { id: "2", type: "QUICK_REPLY", text: "Contact Support" },
    ],
    useCase: "Order updates",
    industry: "E-commerce, Retail"
  },
  {
    id: "4",
    name: "promotional_discount",
    category: "MARKETING",
    description: "Limited time promotional offer",
    headerType: "IMAGE",
    body: "🎊 Special {{discount_percent}}% OFF for {{customer_name}}! Don't miss our {{event_name}} sale. Valid until {{expiry_date}}. Use code: {{promo_code}}",
    footer: "Terms and conditions apply",
    buttons: [
      { id: "1", type: "URL", text: "Shop Now", url: "https://shop.example.com" },
    ],
    useCase: "Sales promotion",
    industry: "E-commerce, Retail"
  },
  {
    id: "5",
    name: "payment_reminder",
    category: "UTILITY",
    description: "Friendly payment reminder with options",
    body: "Hi {{customer_name}}, your payment of {{currency}}{{amount}} for invoice #{{invoice_number}} is due on {{due_date}}. Pay easily using the link below.",
    footer: "Questions? Contact our billing team.",
    buttons: [
      { id: "1", type: "URL", text: "Pay Now", url: "https://pay.example.com" },
      { id: "2", type: "QUICK_REPLY", text: "Payment Issues" },
    ],
    useCase: "Payment collection",
    industry: "SaaS, Services, Utilities"
  },
  {
    id: "6",
    name: "feedback_request",
    category: "MARKETING",
    description: "Customer feedback and review request",
    headerType: "TEXT",
    headerText: "How was your experience? ⭐",
    body: "Hi {{customer_name}}, we hope you enjoyed your {{product_service}}! Your feedback helps us improve. Would you mind sharing a quick review?",
    buttons: [
      { id: "1", type: "URL", text: "Leave Review", url: "https://reviews.example.com" },
      { id: "2", type: "QUICK_REPLY", text: "Not Now" },
    ],
    useCase: "Feedback collection",
    industry: "General"
  }
];

const TEMPLATE_TIPS = [
  {
    category: "Content",
    tips: [
      "Keep messages concise and clear - users scan quickly",
      "Use {{parameter}} syntax for personalization",
      "Include a clear call-to-action",
      "Avoid ALL CAPS unless necessary for emphasis"
    ]
  },
  {
    category: "Structure",
    tips: [
      "Header: Use for branding or key information (60 chars max)",
      "Body: Main message content (1024 chars max)",
      "Footer: Additional context or disclaimers (60 chars max)",
      "Buttons: Max 3 quick replies or 2 action buttons"
    ]
  },
  {
    category: "Best Practices",
    tips: [
      "Test templates with real data before submitting",
      "Use consistent tone and branding",
      "Include opt-out options when required",
      "Follow WhatsApp Business Policy guidelines"
    ]
  },
  {
    category: "Common Mistakes",
    tips: [
      "Don't use special characters in template names",
      "Avoid creating templates that look like spam",
      "Don't include dynamic URLs in button links",
      "Ensure parameters match the content context"
    ]
  }
];

interface TemplatesPageProps {
  onNavigateToIntegration?: () => void;
}

export default function TemplatesPage({ onNavigateToIntegration }: TemplatesPageProps) {
  const [activeTab, setActiveTab] = useState("existing");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Create Template Form State
  const [templateName, setTemplateName] = useState("");
  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("");
  const [includeHeader, setIncludeHeader] = useState(false);
  const [headerType, setHeaderType] = useState<
    "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT"
  >("TEXT");
  const [headerText, setHeaderText] = useState("");
  const [headerFile, setHeaderFile] = useState<File | null>(null);
  const [body, setBody] = useState("");
  const [includeFooter, setIncludeFooter] = useState(false);
  const [footer, setFooter] = useState("");
  const [buttons, setButtons] = useState<TemplateButton[]>([]);
  const [previewMode, setPreviewMode] = useState(true);
  const [isDarkPreview, setIsDarkPreview] = useState(true);

  // New features state
  const [folders, setFolders] = useState<TemplateFolder[]>(DEFAULT_FOLDERS);
  const [showTips, setShowTips] = useState(false);
  const [selectedExampleTemplate, setSelectedExampleTemplate] = useState<ExampleTemplate | null>(null);

  const addButton = () => {
    if (buttons.length >= 3) {
      toast.error("Maximum 3 buttons allowed");
      return;
    }

    const newButton: TemplateButton = {
      id: Date.now().toString(),
      type: "QUICK_REPLY",
      text: "",
    };
    setButtons([...buttons, newButton]);
  };

  const updateButton = (
    id: string,
    updates: Partial<TemplateButton>,
  ) => {
    setButtons(
      buttons.map((btn) =>
        btn.id === id ? { ...btn, ...updates } : btn,
      ),
    );
  };

  const removeButton = (id: string) => {
    setButtons(buttons.filter((btn) => btn.id !== id));
  };

  const extractParameters = (text: string): string[] => {
    const matches = text.match(/\{\{([^}]+)\}\}/g);
    return matches
      ? matches.map((match) => match.slice(2, -2))
      : [];
  };

  const getAllParameters = (): string[] => {
    const allText = [headerText, body, footer].join(" ");
    return [...new Set(extractParameters(allText))];
  };

  const replaceParametersForPreview = (text: string): string => {
    if (!text) return "";
    return text.replace(
      /\{\{([^}]+)\}\}/g,
      (match, paramName) => {
        return paramName || match;
      },
    );
  };

  const validateTemplate = (): {
    isValid: boolean;
    errors: string[];
  } => {
    const errors: string[] = [];

    if (!templateName.trim())
      errors.push("Template name is required");
    if (!/^[a-z0-9_]+$/.test(templateName)) {
      errors.push(
        "Template name must be lowercase with underscores only",
      );
    }
    if (!category) errors.push("Category is required");
    if (!language) errors.push("Language is required");
    if (!body.trim()) errors.push("Body is required");
    if (body.length > 1024)
      errors.push("Body must be less than 1024 characters");
    if (
      includeHeader &&
      headerType === "TEXT" &&
      !headerText.trim()
    ) {
      errors.push("Header text is required");
    }
    if (
      includeHeader &&
      headerType === "TEXT" &&
      headerText.length > 60
    ) {
      errors.push(
        "Header text must be less than 60 characters",
      );
    }
    if (includeFooter && footer.length > 60) {
      errors.push("Footer must be less than 60 characters");
    }

    // Button validation
    const quickReplyButtons = buttons.filter(
      (btn) => btn.type === "QUICK_REPLY",
    );
    const actionButtons = buttons.filter(
      (btn) => btn.type !== "QUICK_REPLY",
    );

    if (quickReplyButtons.length > 3)
      errors.push("Maximum 3 quick reply buttons allowed");
    if (actionButtons.length > 2)
      errors.push("Maximum 2 action buttons allowed");

    buttons.forEach((btn, index) => {
      if (!btn.text.trim())
        errors.push(`Button ${index + 1} text is required`);
      if (
        btn.type === "PHONE_NUMBER" &&
        !btn.phoneNumber?.trim()
      ) {
        errors.push(
          `Button ${index + 1} phone number is required`,
        );
      }
      if (btn.type === "URL" && !btn.url?.trim()) {
        errors.push(`Button ${index + 1} URL is required`);
      }
    });

    return { isValid: errors.length === 0, errors };
  };

  const handleCreateTemplate = () => {
    const validation = validateTemplate();
    if (!validation.isValid) {
      validation.errors.forEach((error) => toast.error(error));
      return;
    }

    toast.success(
      "Template created successfully! It will be reviewed by Meta.",
    );

    // Reset form
    setTemplateName("");
    setCategory("");
    setLanguage("");
    setSelectedFolder("");
    setIncludeHeader(false);
    setHeaderType("TEXT");
    setHeaderText("");
    setHeaderFile(null);
    setBody("");
    setIncludeFooter(false);
    setFooter("");
    setButtons([]);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setHeaderFile(file);
    }
  };

  const handleDuplicateTemplate = (template: ExampleTemplate) => {
    setTemplateName(template.name + "_copy");
    setCategory(template.category);
    setLanguage("en_US");
    setIncludeHeader(!!template.headerType);
    if (template.headerType) {
      setHeaderType(template.headerType);
      setHeaderText(template.headerText || "");
    }
    setBody(template.body);
    setIncludeFooter(!!template.footer);
    setFooter(template.footer || "");
    setButtons(template.buttons.map(btn => ({ ...btn, id: Date.now().toString() + Math.random() })));
    
    setActiveTab("create");
    toast.success("Template loaded for editing!");
  };

  const handleUseExampleTemplate = (template: ExampleTemplate) => {
    setSelectedExampleTemplate(template);
    handleDuplicateTemplate(template);
  };

  const createNewFolder = () => {
    const name = prompt("Enter folder name:");
    if (name && name.trim()) {
      const newFolder: TemplateFolder = {
        id: Date.now().toString(),
        name: name.trim(),
        color: "bg-gray-100 text-gray-700",
        description: "Custom folder"
      };
      setFolders([...folders, newFolder]);
      toast.success("Folder created successfully!");
    }
  };

  return (
    <div className="flex-1 w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
            WhatsApp Templates
          </h1>
          <p className="text-brand-neutral">
            Create and manage WhatsApp Business message templates
          </p>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >
          <TabsList className="mb-8 bg-background">
            <TabsTrigger value="existing">
              Existing Templates
            </TabsTrigger>
            <TabsTrigger value="create">
              Create Template
            </TabsTrigger>
            <TabsTrigger value="library">
              Template Library
            </TabsTrigger>
          </TabsList>

          {/* Existing Templates Tab */}
          <TabsContent value="existing">
            <ExistingTemplatesPage onNavigateToIntegration={onNavigateToIntegration} />
          </TabsContent>

          {/* Create Template Tab */}
          <TabsContent value="create" className="space-y-8">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Form Section */}
              <div className="space-y-6">
                <Card className="p-6 shadow-lg border-0">
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div>
                      <h3 className="text-xl font-semibold text-brand-neutral-dark mb-4">
                        Basic Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="templateName">
                            Template Name *
                          </Label>
                          <Input
                            id="templateName"
                            value={templateName}
                            onChange={(e) =>
                              setTemplateName(
                                e.target.value
                                  .toLowerCase()
                                  .replace(/[^a-z0-9_]/g, "_"),
                              )
                            }
                            placeholder="e.g., welcome_message"
                            className="lowercase"
                          />
                          <p className="text-xs text-brand-neutral">
                            Lowercase letters, numbers, and underscores only
                          </p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="category">
                            Category *
                          </Label>
                          <Select
                            value={category}
                            onValueChange={setCategory}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {CATEGORIES.map((cat) => (
                                <SelectItem
                                  key={cat.value}
                                  value={cat.value}
                                >
                                  {cat.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="language">
                            Language *
                          </Label>
                          <Select
                            value={language}
                            onValueChange={setLanguage}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                              {LANGUAGES.map((lang) => (
                                <SelectItem
                                  key={lang.value}
                                  value={lang.value}
                                >
                                  {lang.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Label htmlFor="folder">
                              Folder
                            </Label>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={createNewFolder}
                              className="h-6 w-6 p-0"
                            >
                              <FolderPlus className="w-3 h-3" />
                            </Button>
                          </div>
                          <Select
                            value={selectedFolder}
                            onValueChange={setSelectedFolder}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select folder (optional)" />
                            </SelectTrigger>
                            <SelectContent>
                              {folders.map((folder) => (
                                <SelectItem
                                  key={folder.id}
                                  value={folder.id}
                                >
                                  <div className="flex items-center gap-2">
                                    <Folder className="w-4 h-4" />
                                    {folder.name}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Header Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-brand-neutral-dark">
                          Header (Optional)
                        </h3>
                        <Switch
                          checked={includeHeader}
                          onCheckedChange={setIncludeHeader}
                        />
                      </div>

                      {includeHeader && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-4 gap-2">
                            {HEADER_TYPES.map((type) => {
                              const Icon = type.icon;
                              return (
                                <button
                                  key={type.value}
                                  onClick={() =>
                                    setHeaderType(type.value as any)
                                  }
                                  className={`p-3 rounded-lg border-2 transition-all ${
                                    headerType === type.value
                                      ? "border-brand-primary bg-brand-primary/10"
                                      : "border-border hover:border-brand-primary/30"
                                  }`}
                                >
                                  <Icon className="w-5 h-5 mx-auto mb-1" />
                                  <span className="text-xs">
                                    {type.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {headerType === "TEXT" ? (
                            <div className="space-y-2">
                              <Label htmlFor="headerText">
                                Header Text
                              </Label>
                              <Input
                                id="headerText"
                                value={headerText}
                                onChange={(e) =>
                                  setHeaderText(e.target.value)
                                }
                                placeholder="e.g., Welcome to {{company_name}}!"
                                maxLength={60}
                              />
                              <p className="text-xs text-brand-neutral">
                                {headerText.length}/60 characters. Use {"{{"}
                                parameter{"}} for variables."}
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Label htmlFor="headerFile">
                                Upload {headerType.toLowerCase()}
                              </Label>
                              <div
                                className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-brand-primary/50 transition-colors"
                                onClick={handleFileUpload}
                              >
                                <Upload className="w-8 h-8 mx-auto mb-2 text-brand-neutral" />
                                <p className="text-sm text-brand-neutral">
                                  {headerFile
                                    ? headerFile.name
                                    : `Click to upload ${headerType.toLowerCase()} file`}
                                </p>
                                <input
                                  ref={fileInputRef}
                                  type="file"
                                  className="hidden"
                                  accept={
                                    headerType === "IMAGE"
                                      ? "image/*"
                                      : headerType === "VIDEO"
                                        ? "video/*"
                                        : "*/*"
                                  }
                                  onChange={handleFileChange}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <Separator />

                    {/* Body Section */}
                    <div>
                      <h3 className="text-xl font-semibold text-brand-neutral-dark mb-4">
                        Body *
                      </h3>
                      <div className="space-y-2">
                        <Textarea
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          placeholder="Enter your message content here. Use {{parameter}} for variables..."
                          rows={4}
                          maxLength={1024}
                        />
                        <p className="text-xs text-brand-neutral">
                          {body.length}/1024 characters. Use {"{{"}
                          parameter{"}} for variables."}
                        </p>
                      </div>
                    </div>

                    <Separator />

                    {/* Footer Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-brand-neutral-dark">
                          Footer (Optional)
                        </h3>
                        <Switch
                          checked={includeFooter}
                          onCheckedChange={setIncludeFooter}
                        />
                      </div>

                      {includeFooter && (
                        <div className="space-y-2">
                          <Input
                            value={footer}
                            onChange={(e) => setFooter(e.target.value)}
                            placeholder="e.g., Best regards, Support Team"
                            maxLength={60}
                          />
                          <p className="text-xs text-brand-neutral">
                            {footer.length}/60 characters
                          </p>
                        </div>
                      )}
                    </div>

                    <Separator />

                    {/* Buttons Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-brand-neutral-dark">
                          Buttons (Optional)
                        </h3>
                        <Button
                          onClick={addButton}
                          variant="outline"
                          size="sm"
                          disabled={buttons.length >= 3}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Button
                        </Button>
                      </div>

                      <div className="space-y-4">
                        {buttons.map((button, index) => (
                          <Card
                            key={button.id}
                            className="p-4 border border-border"
                          >
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">
                                  Button {index + 1}
                                </h4>
                                <Button
                                  onClick={() => removeButton(button.id)}
                                  variant="ghost"
                                  size="sm"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Button Type</Label>
                                  <Select
                                    value={button.type}
                                    onValueChange={(value) =>
                                      updateButton(button.id, {
                                        type: value as any,
                                      })
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="QUICK_REPLY">
                                        Quick Reply
                                      </SelectItem>
                                      <SelectItem value="PHONE_NUMBER">
                                        Phone Number
                                      </SelectItem>
                                      <SelectItem value="URL">
                                        Website URL
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <div className="space-y-2">
                                  <Label>Button Text</Label>
                                  <Input
                                    value={button.text}
                                    onChange={(e) =>
                                      updateButton(button.id, {
                                        text: e.target.value,
                                      })
                                    }
                                    placeholder="Button text"
                                    maxLength={25}
                                  />
                                </div>

                                {button.type === "PHONE_NUMBER" && (
                                  <div className="space-y-2 md:col-span-2">
                                    <Label>Phone Number</Label>
                                    <Input
                                      value={button.phoneNumber || ""}
                                      onChange={(e) =>
                                        updateButton(button.id, {
                                          phoneNumber: e.target.value,
                                        })
                                      }
                                      placeholder="+1234567890"
                                    />
                                  </div>
                                )}

                                {button.type === "URL" && (
                                  <div className="space-y-2 md:col-span-2">
                                    <Label>Website URL</Label>
                                    <Input
                                      value={button.url || ""}
                                      onChange={(e) =>
                                        updateButton(button.id, {
                                          url: e.target.value,
                                        })
                                      }
                                      placeholder="https://example.com"
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>

                      {buttons.length === 0 && (
                        <p className="text-sm text-brand-neutral text-center py-4">
                          No buttons added. Click "Add Button" to create
                          interactive buttons.
                        </p>
                      )}
                    </div>

                    {/* Parameters Display */}
                    {getAllParameters().length > 0 && (
                      <>
                        <Separator />
                        <div>
                          <h3 className="text-xl font-semibold text-brand-neutral-dark mb-4">
                            Detected Parameters
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {getAllParameters().map((param) => (
                              <Badge key={param} variant="secondary">
                                {param}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-xs text-brand-neutral mt-2">
                            These parameters will need to be provided when
                            sending the template.
                          </p>
                        </div>
                      </>
                    )}

                    {/* Template Tips */}
                    <Separator />
                    <Collapsible open={showTips} onOpenChange={setShowTips}>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" className="w-full justify-between p-0">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-brand-primary" />
                            <span className="font-medium">Template Tips & Best Practices</span>
                          </div>
                          {showTips ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="space-y-4 mt-4">
                        {TEMPLATE_TIPS.map((section, index) => (
                          <div key={index} className="space-y-2">
                            <h4 className="font-medium text-brand-neutral-dark">{section.category}</h4>
                            <ul className="space-y-1 text-sm text-brand-neutral">
                              {section.tips.map((tip, tipIndex) => (
                                <li key={tipIndex} className="flex items-start gap-2">
                                  <span className="w-1 h-1 bg-brand-primary rounded-full mt-2 flex-shrink-0"></span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>

                    {/* Create Button */}
                    <div className="pt-4">
                      <Button
                        onClick={handleCreateTemplate}
                        className="w-full"
                        size="lg"
                      >
                        Create Template
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Preview Section */}
              <div className="space-y-6">
                <Card className="p-6 shadow-lg border-0">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-brand-neutral-dark">
                      WhatsApp Preview
                    </h3>
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => setIsDarkPreview(!isDarkPreview)}
                        variant="outline"
                        size="sm"
                      >
                        {isDarkPreview ? (
                          <Sun className="w-4 h-4" />
                        ) : (
                          <Moon className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        onClick={() => setPreviewMode(!previewMode)}
                        variant="outline"
                        size="sm"
                      >
                        {previewMode ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {previewMode && (
                    <div
                      className={`max-w-sm mx-auto p-4 rounded-lg border-2 ${
                        isDarkPreview
                          ? "bg-gray-900 border-gray-700"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Header Preview */}
                        {includeHeader && headerText && (
                          <div
                            className={`p-3 rounded ${
                              isDarkPreview
                                ? "bg-brand-primary text-white"
                                : "bg-brand-primary/10 text-brand-primary"
                            }`}
                          >
                            <p className="text-sm font-medium">
                              {replaceParametersForPreview(headerText)}
                            </p>
                          </div>
                        )}

                        {/* Body Preview */}
                        {body && (
                          <div
                            className={`p-3 rounded ${
                              isDarkPreview
                                ? "bg-gray-800 text-white"
                                : "bg-gray-50 text-gray-900"
                            }`}
                          >
                            <p className="text-sm">
                              {replaceParametersForPreview(body)}
                            </p>
                          </div>
                        )}

                        {/* Footer Preview */}
                        {includeFooter && footer && (
                          <div
                            className={`p-2 text-center ${
                              isDarkPreview ? "text-gray-400" : "text-gray-600"
                            }`}
                          >
                            <p className="text-xs">{footer}</p>
                          </div>
                        )}

                        {/* Buttons Preview */}
                        {buttons.length > 0 && (
                          <div className="space-y-1">
                            {buttons.map((button) => (
                              <button
                                key={button.id}
                                className={`w-full p-2 text-sm rounded border text-left flex items-center gap-2 ${
                                  isDarkPreview
                                    ? "border-gray-600 text-brand-primary hover:bg-gray-800"
                                    : "border-gray-300 text-brand-primary hover:bg-gray-50"
                                }`}
                              >
                                {button.type === "PHONE_NUMBER" && (
                                  <Phone className="w-3 h-3" />
                                )}
                                {button.type === "URL" && (
                                  <ExternalLink className="w-3 h-3" />
                                )}
                                {button.text}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Empty State */}
                        {!body && !headerText && (
                          <div
                            className={`p-6 text-center ${
                              isDarkPreview ? "text-gray-500" : "text-gray-400"
                            }`}
                          >
                            <p className="text-sm">
                              Template preview will appear here
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Template Library Tab */}
          <TabsContent value="library" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Example Templates */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
                    Example Templates
                  </h2>
                  <p className="text-brand-neutral">
                    Get started quickly with these professionally crafted template examples
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {EXAMPLE_TEMPLATES.map((template) => (
                    <Card key={template.id} className="p-4 hover:shadow-lg transition-shadow">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-brand-neutral-dark">
                              {template.name.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
                            </h3>
                            <p className="text-sm text-brand-neutral mt-1">
                              {template.description}
                            </p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {template.category}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-brand-neutral">
                            <span className="px-2 py-1 bg-brand-secondary rounded">
                              {template.useCase}
                            </span>
                            <span>{template.industry}</span>
                          </div>
                          
                          {template.headerText && (
                            <div className="p-2 bg-brand-primary/10 rounded text-xs">
                              {template.headerText.slice(0, 50)}...
                            </div>
                          )}
                          
                          <div className="p-2 bg-gray-50 rounded text-xs">
                            {template.body.slice(0, 100)}...
                          </div>
                          
                          {template.buttons.length > 0 && (
                            <div className="flex gap-1">
                              {template.buttons.slice(0, 2).map((btn, idx) => (
                                <div key={idx} className="px-2 py-1 bg-gray-200 rounded text-xs">
                                  {btn.text}
                                </div>
                              ))}
                              {template.buttons.length > 2 && (
                                <span className="text-xs text-brand-neutral">
                                  +{template.buttons.length - 2}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleUseExampleTemplate(template)}
                            size="sm"
                            className="flex-1"
                          >
                            <Copy className="w-3 h-3 mr-1" />
                            Use Template
                          </Button>
                          <Button
                            onClick={() => setSelectedExampleTemplate(template)}
                            variant="outline"
                            size="sm"
                          >
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar with Tips and Template Details */}
              <div className="space-y-6">
                {/* Template Tips */}
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-5 h-5 text-brand-primary" />
                    <h3 className="font-medium text-brand-neutral-dark">
                      Template Best Practices
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {TEMPLATE_TIPS.slice(0, 2).map((section, index) => (
                      <div key={index} className="space-y-2">
                        <h4 className="text-sm font-medium text-brand-neutral-dark">
                          {section.category}
                        </h4>
                        <ul className="space-y-1 text-xs text-brand-neutral">
                          {section.tips.slice(0, 2).map((tip, tipIndex) => (
                            <li key={tipIndex} className="flex items-start gap-2">
                              <span className="w-1 h-1 bg-brand-primary rounded-full mt-1.5 flex-shrink-0"></span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Folder Management */}
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Folder className="w-5 h-5 text-brand-primary" />
                    <h3 className="font-medium text-brand-neutral-dark">
                      Template Folders
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {folders.map((folder) => (
                      <div
                        key={folder.id}
                        className={`px-3 py-2 rounded-lg flex items-center gap-2 ${folder.color}`}
                      >
                        <Folder className="w-4 h-4" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{folder.name}</p>
                          {folder.description && (
                            <p className="text-xs opacity-80">{folder.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                    <Button
                      onClick={createNewFolder}
                      variant="outline"
                      size="sm"
                      className="w-full mt-2"
                    >
                      <FolderPlus className="w-4 h-4 mr-2" />
                      Create Folder
                    </Button>
                  </div>
                </Card>

                {/* Selected Template Details */}
                {selectedExampleTemplate && (
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Info className="w-5 h-5 text-brand-primary" />
                      <h3 className="font-medium text-brand-neutral-dark">
                        Template Details
                      </h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-medium text-brand-neutral-dark">
                          {selectedExampleTemplate.name.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
                        </h4>
                        <p className="text-xs text-brand-neutral mt-1">
                          {selectedExampleTemplate.description}
                        </p>
                      </div>
                      
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-brand-neutral">Category:</span>
                          <Badge variant="outline" className="text-xs">
                            {selectedExampleTemplate.category}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-brand-neutral">Use Case:</span>
                          <span>{selectedExampleTemplate.useCase}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-brand-neutral">Industry:</span>
                          <span>{selectedExampleTemplate.industry}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-brand-neutral">Buttons:</span>
                          <span>{selectedExampleTemplate.buttons.length}</span>
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => handleUseExampleTemplate(selectedExampleTemplate)}
                        size="sm"
                        className="w-full"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Use This Template
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}