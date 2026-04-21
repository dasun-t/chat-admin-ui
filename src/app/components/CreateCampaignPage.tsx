import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Users,
  Eye,
  Calendar,
  Send,
  FileText,
  Image,
  Video,
  File,
  Plus,
  Search,
  Filter,
  X,
  UserCheck,
  Bot,
  DollarSign,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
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
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar";

interface CreateCampaignPageProps {
  onBack: () => void;
}

interface Template {
  id: string;
  name: string;
  category: string;
  type: "text" | "image" | "video" | "document";
  language: string;
  preview: string;
  parameters: string[];
  header?: {
    type: "text" | "image" | "video" | "document";
    content?: string;
  };
  body: string;
  footer?: string;
  buttons?: Array<{
    type: "url" | "phone" | "quick_reply";
    text: string;
    url?: string;
    phone?: string;
  }>;
}

interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  lastSeen?: string;
  status?: "online" | "offline";
}

interface ContactGroup {
  id: string;
  name: string;
  contactCount: number;
  description?: string;
}

interface CampaignData {
  templateId: string;
  templateParameters: Record<string, string>;
  campaignName: string;
  audience: {
    type: "all" | "segment" | "custom";
    count: number;
    segments: string[];
  };
  scheduling: {
    type: "now" | "scheduled";
    date?: Date;
    time?: string;
  };
  aiChatbot: {
    enabled: boolean;
    persona: string;
  };
}

export default function CreateCampaignPage({
  onBack,
}: CreateCampaignPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] =
    useState<CampaignData>({
      templateId: "",
      templateParameters: {},
      campaignName: "",
      audience: { type: "all", count: 0, segments: [] },
      scheduling: { type: "now" },
      aiChatbot: { enabled: false, persona: "" },
    });
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showActualPreview, setShowActualPreview] =
    useState(false);
  const [showMoreButtons, setShowMoreButtons] = useState(false);
  const [contactSearchQuery, setContactSearchQuery] =
    useState("");
  const [selectedContacts, setSelectedContacts] = useState<
    Contact[]
  >([]);
  const [activeContactTab, setActiveContactTab] =
    useState("individual");

  // Mock contacts data
  const mockContacts: Contact[] = [
    {
      id: "1",
      name: "John Doe",
      phone: "+84712245578",
      avatar: "",
      lastSeen: "2 minutes ago",
      status: "online",
    },
    {
      id: "2",
      name: "NewUser",
      phone: "+84756719115",
      lastSeen: "1 hour ago",
      status: "offline",
    },
    {
      id: "3",
      name: "sprout-hari",
      phone: "+84756719115",
      lastSeen: "5 minutes ago",
      status: "online",
    },
    {
      id: "4",
      name: "Sarah Wilson",
      phone: "+84723456789",
      lastSeen: "3 hours ago",
      status: "offline",
    },
    {
      id: "5",
      name: "Mike Johnson",
      phone: "+84734567890",
      lastSeen: "30 minutes ago",
      status: "online",
    },
    {
      id: "6",
      name: "Emily Davis",
      phone: "+84745678901",
      lastSeen: "1 day ago",
      status: "offline",
    },
  ];

  const mockGroups: ContactGroup[] = [
    {
      id: "1",
      name: "VIP Customers",
      contactCount: 45,
      description: "High-value customers",
    },
    {
      id: "2",
      name: "New Subscribers",
      contactCount: 123,
      description: "Recently joined customers",
    },
    {
      id: "3",
      name: "Active Users",
      contactCount: 67,
      description: "Regular app users",
    },
  ];

  // Mock AI personas
  const aiPersonas = [
    {
      id: "friendly_assistant",
      name: "Friendly Assistant",
      description: "Helpful and conversational tone",
    },
    {
      id: "professional_support",
      name: "Professional Support",
      description: "Formal and solution-oriented",
    },
    {
      id: "sales_expert",
      name: "Sales Expert",
      description: "Persuasive and goal-driven",
    },
    {
      id: "customer_service",
      name: "Customer Service",
      description: "Empathetic and problem-solving",
    },
  ];

  // Mock templates data (only approved templates)
  const templates: Template[] = [
    {
      id: "welcome_template",
      name: "Welcome Message",
      category: "marketing",
      type: "text",
      language: "English",
      preview:
        "Welcome to {{company_name}}! We're excited to have you join us. Get started with {{offer_details}}.",
      parameters: ["company_name", "offer_details"],
      header: {
        type: "text",
        content: "Welcome! 🎉",
      },
      body: "Welcome to {{company_name}}! We're excited to have you join us. Get started with {{offer_details}}.",
      footer: "Thank you for choosing us!",
      buttons: [
        {
          type: "url",
          text: "Get Started",
          url: "https://example.com/start",
        },
        {
          type: "phone",
          text: "Call Us",
          phone: "+1234567890",
        },
        { type: "quick_reply", text: "Learn More" },
      ],
    },
    {
      id: "promotion_template",
      name: "Summer Sale",
      category: "marketing",
      type: "image",
      language: "English",
      preview:
        "🌞 Summer Sale Alert! Get {{discount}}% off on all products. Valid until {{expiry_date}}. Shop now!",
      parameters: ["discount", "expiry_date"],
      header: {
        type: "image",
      },
      body: "🌞 Summer Sale Alert! Get {{discount}}% off on all products. Valid until {{expiry_date}}. Shop now!",
      footer: "Limited time offer",
      buttons: [
        {
          type: "url",
          text: "Shop Now",
          url: "https://example.com/shop",
        },
        {
          type: "url",
          text: "View Catalog",
          url: "https://example.com/catalog",
        },
        { type: "quick_reply", text: "Remind Me Later" },
        { type: "quick_reply", text: "Not Interested" },
        {
          type: "phone",
          text: "Call Support",
          phone: "+1234567890",
        },
      ],
    },
    {
      id: "reminder_template",
      name: "Cart Reminder",
      category: "transactional",
      type: "text",
      language: "English",
      preview:
        "Hi {{customer_name}}, you left {{item_count}} items in your cart. Complete your purchase now and save {{discount}}%!",
      parameters: ["customer_name", "item_count", "discount"],
      body: "Hi {{customer_name}}, you left {{item_count}} items in your cart. Complete your purchase now and save {{discount}}%!",
      buttons: [
        {
          type: "url",
          text: "Complete Purchase",
          url: "https://example.com/cart",
        },
        { type: "quick_reply", text: "Save for Later" },
      ],
    },
    {
      id: "video_template",
      name: "Product Demo",
      category: "marketing",
      type: "video",
      language: "English",
      preview:
        "Check out our latest {{product_name}} in action! Watch the demo and get {{discount}}% off your first purchase.",
      parameters: ["product_name", "discount"],
      header: {
        type: "video",
      },
      body: "Check out our latest {{product_name}} in action! Watch the demo and get {{discount}}% off your first purchase.",
      buttons: [
        {
          type: "url",
          text: "Buy Now",
          url: "https://example.com/buy",
        },
        {
          type: "url",
          text: "Learn More",
          url: "https://example.com/learn",
        },
        { type: "quick_reply", text: "Show Similar Products" },
      ],
    },
    {
      id: "support_template",
      name: "Customer Support",
      category: "support",
      type: "text",
      language: "Spanish",
      preview:
        "Hola {{customer_name}}, hemos recibido tu consulta. Te responderemos en {{response_time}}.",
      parameters: ["customer_name", "response_time"],
      body: "Hola {{customer_name}}, hemos recibido tu consulta. Te responderemos en {{response_time}}.",
      buttons: [
        { type: "quick_reply", text: "Hablar con Agente" },
        {
          type: "phone",
          text: "Llamar Ahora",
          phone: "+1234567890",
        },
      ],
    },
    {
      id: "notification_template",
      name: "Order Update",
      category: "notification",
      type: "text",
      language: "English",
      preview:
        "Your order {{order_id}} has been {{status}}. Track your package: {{tracking_link}}",
      parameters: ["order_id", "status", "tracking_link"],
      body: "Your order {{order_id}} has been {{status}}. Track your package: {{tracking_link}}",
      buttons: [
        {
          type: "url",
          text: "Track Package",
          url: "{{tracking_link}}",
        },
        { type: "quick_reply", text: "Contact Support" },
      ],
    },
  ];

  const steps = [
    {
      id: 1,
      title: "Select Template",
      description: "Choose an approved template",
      icon: FileText,
      completed: currentStep > 1,
      active: currentStep === 1,
    },
    {
      id: 2,
      title: "Configure Message",
      description: "Customize your message",
      icon: MessageSquare,
      completed: currentStep > 2,
      active: currentStep === 2,
    },
    {
      id: 3,
      title: "Select Audience",
      description: "Choose your recipients",
      icon: Users,
      completed: currentStep > 3,
      active: currentStep === 3,
    },
    {
      id: 4,
      title: "Review & Schedule",
      description: "Final review and send",
      icon: Send,
      completed: currentStep > 4,
      active: currentStep === 4,
    },
  ];

  const getTemplateIcon = (type: string) => {
    switch (type) {
      case "image":
        return Image;
      case "video":
        return Video;
      case "document":
        return File;
      default:
        return FileText;
    }
  };

  const getCategoryColors = (category: string) => {
    switch (category) {
      case "marketing":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "transactional":
        return "bg-green-100 text-green-700 border-green-200";
      case "support":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "notification":
        return "bg-orange-100 text-orange-700 border-orange-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      template.preview
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" ||
      template.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleTemplateSelect = (templateId: string) => {
    setCampaignData((prev) => ({ ...prev, templateId }));
  };

  const handleParameterChange = (
    param: string,
    value: string,
  ) => {
    setCampaignData((prev) => ({
      ...prev,
      templateParameters: {
        ...prev.templateParameters,
        [param]: value,
      },
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return campaignData.templateId !== "";
      case 2: {
        const selectedTemplate = templates.find(
          (t) => t.id === campaignData.templateId,
        );
        if (!selectedTemplate) return false;
        return selectedTemplate.parameters.every((param) =>
          campaignData.templateParameters[param]?.trim(),
        );
      }
      case 3:
        return selectedContacts.length > 0;
      case 4:
        return campaignData.campaignName.trim() !== "";
      default:
        return false;
    }
  };

  // Filter contacts based on search query
  const filteredContacts = mockContacts.filter(
    (contact) =>
      contact.name
        .toLowerCase()
        .includes(contactSearchQuery.toLowerCase()) ||
      contact.phone.includes(contactSearchQuery),
  );

  // Helper functions for contact selection
  const addContact = (contact: Contact) => {
    if (!selectedContacts.find((c) => c.id === contact.id)) {
      setSelectedContacts((prev) => [...prev, contact]);
    }
  };

  const removeContact = (contactId: string) => {
    setSelectedContacts((prev) =>
      prev.filter((c) => c.id !== contactId),
    );
  };

  const isContactSelected = (contactId: string) => {
    return selectedContacts.some((c) => c.id === contactId);
  };

  const getContactInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Helper function to replace template parameters
  const replaceParameters = (text: string): string => {
    return text.replace(/\{\{(\w+)\}\}/g, (match, param) => {
      return campaignData.templateParameters[param] || match;
    });
  };

  // Calculate estimated cost
  const calculateCost = () => {
    const costPerMessage = 0.0488; // Example cost per message
    const totalCost = selectedContacts.length * costPerMessage;
    return {
      total: totalCost,
      perContact: costPerMessage,
      currency: "USD",
    };
  };

  const renderStepContent = () => {
    // Declare selectedTemplate once at the top of the function
    const selectedTemplate = templates.find(
      (t) => t.id === campaignData.templateId,
    );

    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                  <Input
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) =>
                      setSearchQuery(e.target.value)
                    }
                    className="pl-10"
                  />
                </div>
              </div>
              <Select
                value={categoryFilter}
                onValueChange={setCategoryFilter}
              >
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    All Categories
                  </SelectItem>
                  <SelectItem value="marketing">
                    Marketing
                  </SelectItem>
                  <SelectItem value="transactional">
                    Transactional
                  </SelectItem>
                  <SelectItem value="support">
                    Support
                  </SelectItem>
                  <SelectItem value="notification">
                    Notification
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Templates Grid */}
            {filteredTemplates.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-brand-neutral/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-brand-neutral" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-neutral-dark mb-2">
                    No templates found
                  </h3>
                  <p className="text-brand-neutral mb-6">
                    {searchQuery || categoryFilter !== "all"
                      ? "Try adjusting your search or filters"
                      : "No approved templates available"}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => {
                  const IconComponent = getTemplateIcon(
                    template.type,
                  );
                  const isSelected =
                    campaignData.templateId === template.id;

                  return (
                    <Card
                      key={template.id}
                      className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary/5"
                          : "hover:border-brand-primary/30"
                      }`}
                      onClick={() =>
                        handleTemplateSelect(template.id)
                      }
                    >
                      <CardContent className="p-6 relative">
                        {isSelected && (
                          <div className="absolute top-1 right-1 w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <div className="space-y-4">
                          {/* Header with title, category, language and icon */}
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-brand-neutral-dark mb-2">
                                {template.name}
                              </h3>
                              <div className="flex items-center gap-2 flex-wrap">
                                <Badge
                                  className={`text-xs capitalize border ${getCategoryColors(template.category)}`}
                                >
                                  {template.category}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {template.language}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex flex-col items-center gap-2 ml-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                  isSelected
                                    ? "bg-brand-primary text-white"
                                    : "bg-brand-primary/10 text-brand-primary"
                                }`}
                              >
                                <IconComponent className="w-6 h-6" />
                              </div>
                            </div>
                          </div>

                          {/* Preview */}
                          <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-sm text-brand-neutral line-clamp-3">
                              {template.preview}
                            </p>
                          </div>

                          {/* Parameters */}
                          {template.parameters.length > 0 && (
                            <div>
                              <p className="text-xs text-brand-neutral mb-2">
                                Parameters:{" "}
                                {template.parameters.length}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {template.parameters
                                  .slice(0, 3)
                                  .map((param) => (
                                    <Badge
                                      key={param}
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {param}
                                    </Badge>
                                  ))}
                                {template.parameters.length >
                                  3 && (
                                  <Badge
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    +
                                    {template.parameters
                                      .length - 3}{" "}
                                    more
                                  </Badge>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        );

      case 2:
        if (!selectedTemplate) return null;

        // Local function for this case
        const replaceParametersLocal = (text: string) => {
          return text.replace(
            /\{\{(\w+)\}\}/g,
            (match, param) => {
              return (
                campaignData.templateParameters[param] ||
                `{{${param}}}`
              );
            },
          );
        };

        const allParametersFilled =
          selectedTemplate.parameters.every(
            (param) =>
              campaignData.templateParameters[param]?.trim() !== "" &&
              campaignData.templateParameters[param] !== undefined,
          );

        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Side - Template Parameters */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Template Parameters
                  </CardTitle>
                  <CardDescription>
                    Fill in the required parameters
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Template Info */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-brand-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-brand-neutral-dark">
                          {selectedTemplate.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            className={`text-xs capitalize border ${getCategoryColors(selectedTemplate.category)}`}
                          >
                            {selectedTemplate.category}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-xs"
                          >
                            {selectedTemplate.language}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Parameter Form */}
                  {selectedTemplate.parameters.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-brand-neutral-dark">
                          Parameters
                        </h4>
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          {
                            selectedTemplate.parameters.filter(
                              (param) =>
                                campaignData.templateParameters[
                                  param
                                ]?.trim(),
                            ).length
                          }
                          /{selectedTemplate.parameters.length}{" "}
                          filled
                        </Badge>
                      </div>
                      {selectedTemplate.parameters.map(
                        (param) => (
                          <div key={param}>
                            <Label
                              htmlFor={param}
                              className="capitalize"
                            >
                              {param.replace(/_/g, " ")} *
                            </Label>
                            <Input
                              id={param}
                              placeholder={`Enter ${param.replace(/_/g, " ")}`}
                              value={
                                campaignData.templateParameters[
                                  param
                                ] || ""
                              }
                              onChange={(e) =>
                                handleParameterChange(
                                  param,
                                  e.target.value,
                                )
                              }
                            />
                          </div>
                        ),
                      )}

                      {allParametersFilled && (
                        <div className="flex items-center gap-2 text-green-600 bg-green-50 rounded-lg p-2">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            All parameters filled
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Right Side - Template Preview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Template Preview
                  </CardTitle>
                  <CardDescription>
                    Preview how your message will appear
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Preview Toggle */}
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="actualPreview"
                      className="flex items-center gap-2"
                    >
                      <span>Actual Preview</span>
                      <Badge
                        variant="outline"
                        className="text-xs"
                      >
                        WhatsApp Style
                      </Badge>
                    </Label>
                    <Switch
                      id="actualPreview"
                      checked={showActualPreview}
                      onCheckedChange={setShowActualPreview}
                    />
                  </div>

                  {/* Preview Content */}
                  {showActualPreview ? (
                    /* Actual WhatsApp-style Preview */
                    <div
                      className="bg-[#E5DDD5] rounded-lg p-4 min-h-[400px]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.03'%3E%3Cpath d='M11 18c0 1.657-1.343 3-3 3S5 19.657 5 18s1.343-3 3-3 3 1.343 3 3zm-4.5 0c0 .829.671 1.5 1.5 1.5s1.5-.671 1.5-1.5-.671-1.5-1.5-1.5-1.5.671-1.5 1.5z'/%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    >
                      <div className="max-w-xs mx-auto">
                        {/* WhatsApp Business Message */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                          {/* Header */}
                          {selectedTemplate.header && (
                            <div className="border-b border-gray-100">
                              {selectedTemplate.header.type ===
                                "text" &&
                                selectedTemplate.header
                                  .content && (
                                  <div className="p-3 bg-gray-50">
                                    <p className="font-semibold text-sm text-gray-800">
                                      {replaceParametersLocal(
                                        selectedTemplate.header
                                          .content,
                                      )}
                                    </p>
                                  </div>
                                )}
                              {selectedTemplate.header.type ===
                                "image" && (
                                <div className="h-40 bg-gray-200 flex items-center justify-center">
                                  <Image className="w-8 h-8 text-gray-400" />
                                  <span className="ml-2 text-sm text-gray-500">
                                    Image
                                  </span>
                                </div>
                              )}
                              {selectedTemplate.header.type ===
                                "video" && (
                                <div className="h-40 bg-gray-200 flex items-center justify-center">
                                  <Video className="w-8 h-8 text-gray-400" />
                                  <span className="ml-2 text-sm text-gray-500">
                                    Video
                                  </span>
                                </div>
                              )}
                              {selectedTemplate.header.type ===
                                "document" && (
                                <div className="h-20 bg-gray-200 flex items-center justify-center">
                                  <File className="w-6 h-6 text-gray-400" />
                                  <span className="ml-2 text-sm text-gray-500">
                                    Document
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Body */}
                          <div className="p-4">
                            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                              {replaceParametersLocal(
                                selectedTemplate.body,
                              )}
                            </p>
                          </div>

                          {/* Footer */}
                          {selectedTemplate.footer && (
                            <div className="px-4 pb-3">
                              <p className="text-xs text-gray-500">
                                {replaceParametersLocal(
                                  selectedTemplate.footer,
                                )}
                              </p>
                            </div>
                          )}

                          {/* Buttons */}
                          {selectedTemplate.buttons &&
                            selectedTemplate.buttons.length > 0 && (
                              <div className="border-t border-gray-100">
                                {/* Show max 2 buttons in actual preview */}
                                {selectedTemplate.buttons
                                  .slice(
                                    0,
                                    showMoreButtons
                                      ? selectedTemplate.buttons
                                          .length
                                      : 2,
                                  )
                                  .map((button, index) => (
                                    <button
                                      key={index}
                                      className="w-full text-left px-4 py-3 text-sm text-[#25D366] hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center justify-center gap-2"
                                    >
                                      {button.type === "url" && (
                                        <span>🔗</span>
                                      )}
                                      {button.type === "phone" && (
                                        <span>📞</span>
                                      )}
                                      {button.type === "quick_reply" && (
                                        <span>💬</span>
                                      )}
                                      <span className="font-medium">
                                        {replaceParametersLocal(
                                          button.text,
                                        )}
                                      </span>
                                    </button>
                                  ))}

                                {/* Show More Button - only if more than 2 buttons and not showing all */}
                                {selectedTemplate.buttons.length > 2 &&
                                  !showMoreButtons && (
                                    <button
                                      onClick={() =>
                                        setShowMoreButtons(true)
                                      }
                                      className="w-full text-left px-4 py-3 text-sm text-[#25D366] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                                    >
                                      <span>📋</span>
                                      <span className="font-medium">
                                        Show more options (
                                        {selectedTemplate.buttons.length - 2})
                                      </span>
                                    </button>
                                  )}

                                {/* Show Less Button - only if showing all and more than 2 */}
                                {selectedTemplate.buttons.length > 2 &&
                                  showMoreButtons && (
                                    <button
                                      onClick={() =>
                                        setShowMoreButtons(false)
                                      }
                                      className="w-full text-left px-4 py-3 text-sm text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 border-t border-gray-100"
                                    >
                                      <span>↑</span>
                                      <span className="font-medium">
                                        Show less
                                      </span>
                                    </button>
                                  )}
                              </div>
                            )}
                        </div>

                        {/* WhatsApp Business Label */}
                        <div className="text-center mt-2">
                          <p className="text-xs text-gray-500">
                            WhatsApp Business Message
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Regular Preview - Also WhatsApp style but showing all buttons */
                    <div
                      className="bg-[#E5DDD5] rounded-lg p-4 min-h-[400px]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.03'%3E%3Cpath d='M11 18c0 1.657-1.343 3-3 3S5 19.657 5 18s1.343-3 3-3 3 1.343 3 3zm-4.5 0c0 .829.671 1.5 1.5 1.5s1.5-.671 1.5-1.5-.671-1.5-1.5-1.5-1.5.671-1.5 1.5z'/%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    >
                      <div className="max-w-xs mx-auto">
                        {/* WhatsApp Business Message */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                          {/* Header */}
                          {selectedTemplate.header && (
                            <div className="border-b border-gray-100">
                              {selectedTemplate.header.type === "text" &&
                                selectedTemplate.header.content && (
                                  <div className="p-3 bg-gray-50">
                                    <p className="font-semibold text-sm text-gray-800">
                                      {replaceParametersLocal(
                                        selectedTemplate.header.content,
                                      )}
                                    </p>
                                  </div>
                                )}
                              {selectedTemplate.header.type === "image" && (
                                <div className="h-40 bg-gray-200 flex items-center justify-center">
                                  <Image className="w-8 h-8 text-gray-400" />
                                  <span className="ml-2 text-sm text-gray-500">
                                    Image
                                  </span>
                                </div>
                              )}
                              {selectedTemplate.header.type === "video" && (
                                <div className="h-40 bg-gray-200 flex items-center justify-center">
                                  <Video className="w-8 h-8 text-gray-400" />
                                  <span className="ml-2 text-sm text-gray-500">
                                    Video
                                  </span>
                                </div>
                              )}
                              {selectedTemplate.header.type === "document" && (
                                <div className="h-20 bg-gray-200 flex items-center justify-center">
                                  <File className="w-6 h-6 text-gray-400" />
                                  <span className="ml-2 text-sm text-gray-500">
                                    Document
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Body */}
                          <div className="p-4">
                            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                              {replaceParametersLocal(selectedTemplate.body)}
                            </p>
                          </div>

                          {/* Footer */}
                          {selectedTemplate.footer && (
                            <div className="px-4 pb-3">
                              <p className="text-xs text-gray-500">
                                {replaceParametersLocal(selectedTemplate.footer)}
                              </p>
                            </div>
                          )}

                          {/* Buttons - Show all buttons in regular preview */}
                          {selectedTemplate.buttons &&
                            selectedTemplate.buttons.length > 0 && (
                              <div className="border-t border-gray-100">
                                {selectedTemplate.buttons.map(
                                  (button, index) => (
                                    <button
                                      key={index}
                                      className="w-full text-left px-4 py-3 text-sm text-[#25D366] hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center justify-center gap-2"
                                    >
                                      {button.type === "url" && (
                                        <span>🔗</span>
                                      )}
                                      {button.type === "phone" && (
                                        <span>📞</span>
                                      )}
                                      {button.type === "quick_reply" && (
                                        <span>💬</span>
                                      )}
                                      <span className="font-medium">
                                        {replaceParametersLocal(button.text)}
                                      </span>
                                    </button>
                                  ),
                                )}
                              </div>
                            )}
                        </div>

                        {/* WhatsApp Business Label */}
                        <div className="text-center mt-2">
                          <p className="text-xs text-gray-500">
                            WhatsApp Business Message
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Additional Notes */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                    <h5 className="font-semibold text-blue-900 mb-2">
                      Preview Notes
                    </h5>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>
                        • Parameters shown with {`{{}}`} will
                        be replaced with actual values
                      </li>
                      <li>
                        •{" "}
                        {showActualPreview
                          ? "Actual Preview shows max 2 buttons with 'Show more' for additional buttons"
                          : "Regular Preview shows all buttons at once"}
                      </li>
                      <li>
                        • Message formatting will be preserved
                        in WhatsApp
                      </li>
                      <li>
                        • Both previews use WhatsApp's visual
                        design
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
              {/* Select Contacts Panel */}
              <Card className="flex flex-col">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Select Contacts
                  </CardTitle>
                  <CardDescription>
                    Choose contacts individually or by groups
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-4">
                  {/* Tabs for Individual Contacts and Groups */}
                  <Tabs
                    value={activeContactTab}
                    onValueChange={setActiveContactTab}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="individual">
                        Individual Contacts
                      </TabsTrigger>
                      <TabsTrigger value="groups">
                        Groups
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent
                      value="individual"
                      className="flex-1 flex flex-col mt-4 space-y-4"
                    >
                      {/* Search Bar */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                        <Input
                          placeholder="Search contacts by name or number..."
                          value={contactSearchQuery}
                          onChange={(e) =>
                            setContactSearchQuery(e.target.value)
                          }
                          className="pl-10"
                        />
                      </div>

                      {/* Group Selector - When no search */}
                      {!contactSearchQuery && (
                        <Select defaultValue="all">
                          <SelectTrigger>
                            <SelectValue placeholder="All Groups" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">
                              All Groups
                            </SelectItem>
                            <SelectItem value="vip">
                              VIP Customers
                            </SelectItem>
                            <SelectItem value="new">
                              New Subscribers
                            </SelectItem>
                            <SelectItem value="active">
                              Active Users
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}

                      {/* Contacts List */}
                      <div className="flex-1 overflow-y-auto space-y-2">
                        {filteredContacts.length > 0 ? (
                          filteredContacts.map((contact) => (
                            <div
                              key={contact.id}
                              className={`p-3 border rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${
                                isContactSelected(contact.id)
                                  ? "border-brand-primary bg-brand-primary/5"
                                  : "border-border"
                              }`}
                              onClick={() => {
                                if (isContactSelected(contact.id)) {
                                  removeContact(contact.id);
                                } else {
                                  addContact(contact);
                                }
                              }}
                            >
                              <div className="flex items-center gap-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarImage src={contact.avatar} />
                                  <AvatarFallback className="text-xs">
                                    {getContactInitials(contact.name)}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm truncate">
                                    {contact.name}
                                  </p>
                                  <p className="text-xs text-brand-neutral">
                                    {contact.phone}
                                  </p>
                                </div>
                                {isContactSelected(contact.id) && (
                                  <div className="w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center">
                                    <UserCheck className="w-3 h-3 text-white" />
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                              <Users className="w-12 h-12 text-brand-neutral mx-auto mb-2" />
                              <p className="text-brand-neutral">
                                No contacts found
                              </p>
                              <p className="text-sm text-brand-neutral-light">
                                Try adjusting your search
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="groups"
                      className="flex-1 flex flex-col mt-4 space-y-4"
                    >
                      <div className="flex-1 overflow-y-auto space-y-2">
                        {mockGroups.length > 0 ? (
                          <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                              <Users className="w-12 h-12 text-brand-neutral mx-auto mb-2" />
                              <p className="text-brand-neutral">
                                No groups available
                              </p>
                              <p className="text-sm text-brand-neutral-light">
                                Groups feature coming soon
                              </p>
                            </div>
                          </div>
                        ) : (
                          mockGroups.map((group) => (
                            <div
                              key={group.id}
                              className="p-3 border border-border rounded-lg cursor-pointer transition-all hover:bg-gray-50"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-sm">
                                    {group.name}
                                  </p>
                                  <p className="text-xs text-brand-neutral">
                                    {group.description}
                                  </p>
                                </div>
                                <Badge variant="outline">
                                  {group.contactCount} contacts
                                </Badge>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Selected Contacts Panel */}
              <Card className="flex flex-col">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5" />
                    Selected Contacts
                  </CardTitle>
                  <CardDescription>
                    {selectedContacts.length} contact
                    {selectedContacts.length !== 1 ? "s" : ""} selected
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  {selectedContacts.length > 0 ? (
                    <>
                      {/* Selected Contacts List */}
                      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
                        {selectedContacts.map((contact) => (
                          <div
                            key={contact.id}
                            className="p-3 bg-brand-primary/5 border border-brand-primary/20 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={contact.avatar} />
                                <AvatarFallback className="text-xs">
                                  {getContactInitials(contact.name)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">
                                  {contact.name}
                                </p>
                                <p className="text-xs text-brand-neutral">
                                  {contact.phone}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeContact(contact.id)}
                                className="h-8 w-8 p-0 hover:bg-red-100 hover:text-red-600"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Campaign Ready Indicator */}
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-blue-700">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {selectedContacts.length} contact
                            {selectedContacts.length !== 1 ? "s" : ""} ready for
                            campaign
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-center">
                        <UserCheck className="w-12 h-12 text-brand-neutral mx-auto mb-2" />
                        <p className="text-brand-neutral">
                          No contacts selected
                        </p>
                        <p className="text-sm text-brand-neutral-light">
                          Select contacts from the left panel to add them to
                          your campaign
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 4:
        if (!selectedTemplate) return null;

        const cost = calculateCost();
        return (
          <div className="space-y-6">
            {/* Campaign Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Overview</CardTitle>
                <CardDescription>
                  Campaign details and cost estimation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Campaign Name */}
                  <div className="lg:col-span-2">
                    <Label htmlFor="campaignName">Campaign Name *</Label>
                    <Input
                      id="campaignName"
                      placeholder="Enter campaign name..."
                      value={campaignData.campaignName}
                      onChange={(e) =>
                        setCampaignData((prev) => ({
                          ...prev,
                          campaignName: e.target.value,
                        }))
                      }
                      className="mt-1"
                    />
                    {!campaignData.campaignName && (
                      <p className="text-sm text-red-500 mt-1">
                        Campaign name is required
                      </p>
                    )}
                  </div>

                  {/* Estimated Cost */}
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">
                          Estimated Cost
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold text-blue-600">
                          ${cost.total.toFixed(4)}
                        </div>
                        <div className="text-xs text-blue-700">
                          {selectedContacts.length} contacts •{" "}
                          {selectedTemplate?.category?.toUpperCase()} template
                        </div>
                        <div className="text-xs text-blue-600">
                          ~${cost.perContact.toFixed(4)} per contact
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Template & Preview */}
              <Card>
                <CardHeader>
                  <CardTitle>Template & Preview</CardTitle>
                  <CardDescription>
                    Template details and message preview
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Template Information */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h5 className="font-semibold mb-3">Template Information</h5>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-brand-neutral">Name:</span>
                        <p className="font-medium">{selectedTemplate?.name}</p>
                      </div>
                      <div>
                        <span className="text-brand-neutral">Category:</span>
                        <p className="font-medium">
                          {selectedTemplate?.category?.toUpperCase()}
                        </p>
                      </div>
                      <div>
                        <span className="text-brand-neutral">Type:</span>
                        <p className="font-medium">
                          {selectedTemplate?.type?.toUpperCase()}
                        </p>
                      </div>
                      <div>
                        <span className="text-brand-neutral">Language:</span>
                        <p className="font-medium">
                          {selectedTemplate?.language}
                        </p>
                      </div>
                    </div>

                    {/* Parameters */}
                    {selectedTemplate?.parameters &&
                      selectedTemplate.parameters.length > 0 && (
                        <div className="mt-4">
                          <span className="text-brand-neutral text-sm">
                            Parameters:
                          </span>
                          <div className="mt-1 space-y-1">
                            {selectedTemplate.parameters.map(
                              (param, index) => (
                                <div key={index} className="text-sm">
                                  <span className="font-mono bg-gray-200 px-2 py-1 rounded">
                                    {param}:
                                  </span>
                                  <span className="ml-2">
                                    {campaignData.templateParameters[param] ||
                                      "Not set"}
                                  </span>
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      )}
                  </div>

                  {/* Message Preview */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-semibold">Message Preview</h5>
                      <Switch
                        checked={showActualPreview}
                        onCheckedChange={setShowActualPreview}
                      />
                    </div>

                    {/* WhatsApp Preview */}
                    <div
                      className="bg-[#E5DDD5] rounded-lg p-4 min-h-[300px]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.03'%3E%3Cpath d='M11 18c0 1.657-1.343 3-3 3S5 19.657 5 18s1.343-3 3-3 3 1.343 3 3zm-4.5 0c0 .829.671 1.5 1.5 1.5s1.5-.671 1.5-1.5-.671-1.5-1.5-1.5-1.5.671-1.5 1.5z'/%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    >
                      <div className="max-w-xs mx-auto">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                          {/* Header */}
                          {selectedTemplate?.header && (
                            <div className="border-b border-gray-100">
                              {selectedTemplate.header.type === "text" &&
                                selectedTemplate.header.content && (
                                  <div className="p-3 bg-gray-50">
                                    <p className="font-semibold text-sm text-gray-800">
                                      {replaceParameters(
                                        selectedTemplate.header.content,
                                      )}
                                    </p>
                                  </div>
                                )}
                              {selectedTemplate.header.type === "image" && (
                                <div className="h-32 bg-gray-200 flex items-center justify-center">
                                  <Image className="w-6 h-6 text-gray-400" />
                                  <span className="ml-2 text-xs text-gray-500">
                                    Image
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Body */}
                          <div className="p-3">
                            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                              {replaceParameters(selectedTemplate?.body || "")}
                            </p>
                          </div>

                          {/* Footer */}
                          {selectedTemplate?.footer && (
                            <div className="px-3 pb-2">
                              <p className="text-xs text-gray-500">
                                {replaceParameters(selectedTemplate.footer)}
                              </p>
                            </div>
                          )}

                          {/* Buttons */}
                          {selectedTemplate?.buttons &&
                            selectedTemplate.buttons.length > 0 && (
                              <div className="border-t border-gray-100">
                                {selectedTemplate.buttons
                                  .slice(
                                    0,
                                    showActualPreview
                                      ? 2
                                      : selectedTemplate.buttons.length,
                                  )
                                  .map((button, index) => (
                                    <div
                                      key={index}
                                      className="w-full text-left px-3 py-2 text-sm text-[#25D366] border-b border-gray-100 last:border-b-0 flex items-center justify-center gap-2"
                                    >
                                      {button.type === "url" && (
                                        <span>🔗</span>
                                      )}
                                      {button.type === "phone" && (
                                        <span>📞</span>
                                      )}
                                      {button.type === "quick_reply" && (
                                        <span>💬</span>
                                      )}
                                      <span className="font-medium">
                                        {replaceParameters(button.text)}
                                      </span>
                                    </div>
                                  ))}
                                {showActualPreview &&
                                  selectedTemplate.buttons.length > 2 && (
                                    <div className="w-full text-left px-3 py-2 text-sm text-[#25D366] flex items-center justify-center gap-2">
                                      <span>📋</span>
                                      <span className="font-medium">
                                        Show more options (
                                        {selectedTemplate.buttons.length - 2})
                                      </span>
                                    </div>
                                  )}
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contacts & Settings */}
              <div className="space-y-6">
                {/* Selected Contacts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Contacts
                    </CardTitle>
                    <CardDescription>
                      {selectedContacts.length} contacts selected
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-lg font-bold text-blue-600">
                              {selectedContacts.length}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-blue-900">
                              Selected Contacts
                            </p>
                            <p className="text-sm text-blue-700">
                              {selectedContacts.length} contacts will receive
                              this message
                            </p>
                          </div>
                        </div>
                        <div className="flex -space-x-2">
                          {selectedContacts.slice(0, 3).map((contact) => (
                            <Avatar
                              key={contact.id}
                              className="w-8 h-8 border-2 border-white"
                            >
                              <AvatarImage src={contact.avatar} />
                              <AvatarFallback className="text-xs">
                                {getContactInitials(contact.name)}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {selectedContacts.length > 3 && (
                            <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                              <span className="text-xs font-medium">
                                +{selectedContacts.length - 3}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Chatbot Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="w-5 h-5" />
                      AI Chatbot
                    </CardTitle>
                    <CardDescription>Want Sprout to reply?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="enableChatbot"
                        className="flex items-center gap-2"
                      >
                        <span>
                          Enable automated responses for this campaign
                        </span>
                      </Label>
                      <Switch
                        id="enableChatbot"
                        checked={campaignData.aiChatbot.enabled}
                        onCheckedChange={(checked) =>
                          setCampaignData((prev) => ({
                            ...prev,
                            aiChatbot: {
                              ...prev.aiChatbot,
                              enabled: checked,
                            },
                          }))
                        }
                      />
                    </div>

                    {campaignData.aiChatbot.enabled && (
                      <div className="space-y-3 pt-3 border-t border-gray-100">
                        <Label htmlFor="persona">Select AI Persona</Label>
                        <Select
                          value={campaignData.aiChatbot.persona}
                          onValueChange={(value) =>
                            setCampaignData((prev) => ({
                              ...prev,
                              aiChatbot: {
                                ...prev.aiChatbot,
                                persona: value,
                              },
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a persona..." />
                          </SelectTrigger>
                          <SelectContent>
                            {aiPersonas.map((persona) => (
                              <SelectItem key={persona.id} value={persona.id}>
                                <div>
                                  <p className="font-medium">{persona.name}</p>
                                  <p className="text-sm text-brand-neutral">
                                    {persona.description}
                                  </p>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Validation Status & Send */}
                <Card>
                  <CardHeader>
                    <CardTitle>Ready to Send</CardTitle>
                    <CardDescription>
                      Review and send your campaign
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Validation Status */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {campaignData.campaignName ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span
                          className={`text-sm ${
                            campaignData.campaignName
                              ? "text-green-600"
                              : "text-red-500"
                          }`}
                        >
                          Campaign Name
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600">Template</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {selectedContacts.length > 0 ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span
                          className={`text-sm ${
                            selectedContacts.length > 0
                              ? "text-green-600"
                              : "text-red-500"
                          }`}
                        >
                          Contacts
                        </span>
                      </div>
                    </div>

                    {/* Send Button */}
                    <Button
                      className="w-full"
                      size="lg"
                      disabled={
                        !campaignData.campaignName ||
                        selectedContacts.length === 0
                      }
                      onClick={() => {
                        // Handle campaign send
                        alert(
                          `Campaign "${campaignData.campaignName}" sent to ${selectedContacts.length} contacts!`,
                        );
                      }}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Campaign
                    </Button>

                    {(!campaignData.campaignName ||
                      selectedContacts.length === 0) && (
                      <p className="text-xs text-brand-neutral text-center">
                        Please complete all required fields before sending
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 w-full min-h-screen overflow-auto">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 -ml-4 text-brand-neutral hover:text-brand-primary"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Campaigns
          </Button>
          <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
            Create New Campaign
          </h1>
          <p className="text-brand-neutral">
            Create and send promotional campaigns to your WhatsApp contacts
          </p>
        </div>

        {/* Stepper */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                          step.completed
                            ? "bg-brand-accent text-white"
                            : step.active
                            ? "bg-brand-primary text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <IconComponent className="w-6 h-6" />
                        )}
                      </div>
                      <div className="text-center mt-2">
                        <p
                          className={`font-semibold text-sm ${
                            step.active
                              ? "text-brand-primary"
                              : step.completed
                              ? "text-brand-accent"
                              : "text-gray-500"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs text-brand-neutral mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`flex-1 h-0.5 mx-4 mt-6 ${
                          step.completed ? "bg-brand-accent" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <div className="mb-8">{renderStepContent()}</div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="text-sm text-brand-neutral">
            Step {currentStep} of {steps.length}
          </div>

          {currentStep < 4 ? (
            <Button
              onClick={handleNextStep}
              disabled={!canProceedToNext()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={() => {
                // Handle campaign creation/sending
                console.log("Campaign created:", campaignData);
                onBack();
              }}
              disabled={!canProceedToNext()}
              className="bg-brand-accent hover:bg-brand-accent/90 text-white"
            >
              {campaignData.scheduling.type === "now" ? (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Campaign
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Campaign
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
