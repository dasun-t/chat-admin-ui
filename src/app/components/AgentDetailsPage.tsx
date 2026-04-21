import React, { useState } from "react";
import { ArrowLeft, Edit, User, MessageSquare, Target, HelpCircle, Building2, Globe, Book, Upload, FileText, BarChart3, Save, X, Plus, Trash2, Bot, Menu, Layers, Pencil, Image as ImageIcon } from "lucide-react";
import { useNavbar } from "./NavbarContext";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAgents, Agent, FAQ, UploadedDocument } from "./AgentsContext";
import AgentAnalyticsTab from "./AgentAnalyticsTab";

// Get agent type configuration
const getAgentTypeConfig = (type: string) => {
  const configs = {
    manual: {
      label: 'Manual',
      icon: Bot,
      className: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800'
    },
    menu: {
      label: 'Menu',
      icon: Menu,
      className: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800'
    },
    websiteScraping: {
      label: 'Web Scraping',
      icon: Globe,
      className: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800'
    },
    knowledge: {
      label: 'Knowledge Base',
      icon: Book,
      className: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800'
    },
    other: {
      label: 'Other',
      icon: Layers,
      className: 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/50 dark:text-gray-400 dark:border-gray-800'
    }
  };
  
  return configs[type as keyof typeof configs] || configs.other;
};

interface AgentDetailsPageProps {
  agentId: string;
  onBack: () => void;
}

export default function AgentDetailsPage({ agentId, onBack }: AgentDetailsPageProps) {
  const { hideNavbar } = useNavbar();
  const { getAgent, updateAgent } = useAgents();
  const agent = getAgent(agentId);
  const [activeTab, setActiveTab] = useState("details");
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form state with current agent data
  const [formData, setFormData] = useState({
    // Basic details
    name: agent?.agentData?.name || agent?.name || "",
    title: agent?.agentData?.title || agent?.description || "",
    gender: agent?.agentData?.gender || "",
    welcomeMessage: agent?.agentData?.welcomeMessage || "Hello! How can I help you today?",
    
    // Manual agent fields
    location: agent?.agentData?.location || "",
    companyDescription: agent?.agentData?.companyDescription || "",
    productFeatures: agent?.agentData?.productFeatures || "",
    agentTasks: agent?.agentData?.agentTasks || "",
    additionalInformation: agent?.agentData?.additionalInformation || "",
    sessionTimeoutMessage: agent?.agentData?.sessionTimeoutMessage || "",
    
    // Website scraping agent fields
    industryCategory: agent?.agentData?.industryCategory || "",
    websiteSitemapUrl: agent?.agentData?.websiteSitemapUrl || "",
    contactNumber: agent?.agentData?.contactNumber || "",
    contactEmail: agent?.agentData?.contactEmail || "",
    pathsToScrape: agent?.agentData?.pathsToScrape || "",
    scrapeConfigs: agent?.agentData?.scrapeConfigs || "",
  });

  const [startingPopupFAQs, setStartingPopupFAQs] = useState<FAQ[]>(
    agent?.agentData?.startingPopupFAQs || [{ id: 1, question: "", answer: "" }]
  );
  
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>(
    agent?.agentData?.uploadedDocuments || []
  );

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [welcomeImagePreview, setWelcomeImagePreview] = useState<string | null>(null);

  if (!agent) {
    return (
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-background rounded-2xl shadow-lg border border-border p-8 text-center">
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
                Agent Not Found
              </h3>
              <p className="text-brand-neutral mb-4">
                The requested agent could not be found.
              </p>
              <Button onClick={onBack} variant="outline">
                ← Back to Chatbots
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const agentTypeConfig = getAgentTypeConfig(agent.type);
  const TypeIcon = agentTypeConfig.icon;

  // Get agent data with fallbacks
  const agentName = formData.name || agent.name;
  const agentTitle = formData.title || agent.description;
  const gender = formData.gender;
  const welcomeMessage = formData.welcomeMessage;

  const characterLimits = {
    name: 50,
    title: 100,
    welcomeMessage: 1700,
    location: 200,
    companyDescription: 500,
    productFeatures: 2500,
    agentTasks: 500,
    additionalInformation: 600,
    sessionTimeoutMessage: 750,
    websiteSitemapUrl: 500,
    contactNumber: 20,
    contactEmail: 100,
    pathsToScrape: 1000,
    scrapeConfigs: 1000,
    faqQuestion: 200,
    faqAnswer: 500,
  };

  const handleInputChange = (field: string, value: string) => {
    const limit = characterLimits[field as keyof typeof characterLimits];
    if (limit && value.length > limit) {
      return;
    }

    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, imageType: "agent" | "welcome") => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        if (imageType === "agent") {
          setImagePreview(e.target?.result as string);
        } else {
          setWelcomeImagePreview(e.target?.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFAQChange = (id: number, field: "question" | "answer", value: string) => {
    const limit = field === "question" ? characterLimits.faqQuestion : characterLimits.faqAnswer;
    if (limit && value.length > limit) {
      return;
    }

    setStartingPopupFAQs(prev =>
      prev.map(faq => faq.id === id ? { ...faq, [field]: value } : faq)
    );
  };

  const addFAQ = () => {
    const newId = Math.max(...startingPopupFAQs.map(faq => faq.id)) + 1;
    setStartingPopupFAQs(prev => [
      ...prev,
      { id: newId, question: "", answer: "" }
    ]);
  };

  const removeFAQ = (id: number) => {
    if (startingPopupFAQs.length > 1) {
      setStartingPopupFAQs(prev => prev.filter(faq => faq.id !== id));
    }
  };

  const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        // Validate file size (max 10MB for documents)
        if (file.size > 10 * 1024 * 1024) {
          return;
        }

        const newDocument: UploadedDocument = {
          id: Date.now() + Math.random(),
          name: file.name,
          size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
          type: file.type || "Unknown",
        };

        setUploadedDocuments(prev => [...prev, newDocument]);
      });
    }
  };

  const removeDocument = (id: number) => {
    setUploadedDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    try {
      updateAgent(agentId, {
        name: formData.name,
        description: formData.title,
        agentData: {
          ...agent.agentData,
          ...formData,
          startingPopupFAQs,
          uploadedDocuments
        }
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving agent:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    // Reset form data to original values
    setFormData({
      name: agent?.agentData?.name || agent?.name || "",
      title: agent?.agentData?.title || agent?.description || "",
      gender: agent?.agentData?.gender || "",
      welcomeMessage: agent?.agentData?.welcomeMessage || "Hello! How can I help you today?",
      location: agent?.agentData?.location || "",
      companyDescription: agent?.agentData?.companyDescription || "",
      productFeatures: agent?.agentData?.productFeatures || "",
      agentTasks: agent?.agentData?.agentTasks || "",
      additionalInformation: agent?.agentData?.additionalInformation || "",
      sessionTimeoutMessage: agent?.agentData?.sessionTimeoutMessage || "",
      industryCategory: agent?.agentData?.industryCategory || "",
      websiteSitemapUrl: agent?.agentData?.websiteSitemapUrl || "",
      contactNumber: agent?.agentData?.contactNumber || "",
      contactEmail: agent?.agentData?.contactEmail || "",
      pathsToScrape: agent?.agentData?.pathsToScrape || "",
      scrapeConfigs: agent?.agentData?.scrapeConfigs || "",
    });
    setStartingPopupFAQs(agent?.agentData?.startingPopupFAQs || [{ id: 1, question: "", answer: "" }]);
    setUploadedDocuments(agent?.agentData?.uploadedDocuments || []);
    setImagePreview(null);
    setWelcomeImagePreview(null);
    setIsEditing(false);
  };

  const getCharacterCount = (field: string, value: string) => {
    const limit = characterLimits[field as keyof typeof characterLimits];
    return `${value.length}${limit ? `/${limit}` : ""}`;
  };

  const getFAQCharacterCount = (value: string, field: "question" | "answer") => {
    const limit = field === "question" ? characterLimits.faqQuestion : characterLimits.faqAnswer;
    return `${value.length}${limit ? `/${limit}` : ""}`;
  };

  // Default bot SVG component
  const DefaultBotIcon = () => (
    <svg
      viewBox="0 0 64 64"
      className="w-full h-full text-brand-primary/60"
      fill="currentColor"
    >
      <circle cx="32" cy="20" r="12" opacity="0.3" />
      <circle cx="26" cy="17" r="2" />
      <circle cx="38" cy="17" r="2" />
      <path
        d="M24 22 Q32 26 40 22"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <rect
        x="20"
        y="32"
        width="24"
        height="20"
        rx="4"
        opacity="0.3"
      />
      <rect
        x="12"
        y="36"
        width="8"
        height="4"
        rx="2"
        opacity="0.5"
      />
      <rect
        x="44"
        y="36"
        width="8"
        height="4"
        rx="2"
        opacity="0.5"
      />
      <circle cx="28" cy="42" r="1" />
      <circle cx="32" cy="42" r="1" />
      <circle cx="36" cy="42" r="1" />
    </svg>
  );

  const ReadOnlyField = ({ label, value, className = "" }: { label: string; value: string; className?: string }) => (
    <div>
      <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
        {label}
      </label>
      <div className={`bg-brand-secondary/50 rounded-lg px-3 py-2 border border-border shadow-xs ${className}`}>
        {value ? (
          <span className="text-brand-neutral-dark">{value}</span>
        ) : (
          <span className="text-brand-neutral/60 italic">Not specified</span>
        )}
      </div>
    </div>
  );

  const EditableField = ({ label, value, field, required = false, className = "", multiline = false }: { 
    label: string; 
    value: string; 
    field: string; 
    required?: boolean; 
    className?: string; 
    multiline?: boolean; 
  }) => (
    <div>
      <Label htmlFor={field} className="mb-2 block">
        {label} {required && "*"}
      </Label>
      {multiline ? (
        <Textarea
          id={field}
          value={value}
          onChange={(e) => handleInputChange(field, e.target.value)}
          className={`bg-brand-secondary/50 border border-border shadow-xs focus:border-brand-primary focus:ring-brand-primary/20 ${className}`}
          placeholder={`Enter ${label.toLowerCase()}...`}
        />
      ) : (
        <Input
          id={field}
          value={value}
          onChange={(e) => handleInputChange(field, e.target.value)}
          className="bg-brand-secondary/50 border border-border shadow-xs focus:border-brand-primary focus:ring-brand-primary/20"
          placeholder={`Enter ${label.toLowerCase()}...`}
        />
      )}
      {characterLimits[field as keyof typeof characterLimits] && (
        <p className="text-xs text-brand-neutral mt-1">
          {getCharacterCount(field, value)}
        </p>
      )}
    </div>
  );

  const renderAgentDetailsContent = () => (
    <div className="space-y-8">
      {/* Edit Mode Controls - Inside Tab */}
      {activeTab === "details" && (
        <div className="flex items-center justify-between mb-6 p-4 bg-brand-secondary/30 rounded-lg border border-border/50">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-brand-neutral-dark">
              {isEditing ? "Editing Mode" : "View Mode"}
            </h3>
            {isEditing && (
              <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                <Edit className="w-3 h-3 mr-1" />
                Editing
              </Badge>
            )}
          </div>
          <div className="flex gap-3">
            {isEditing ? (
              <>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="border-border hover:bg-brand-secondary"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isSubmitting}
                  className="bg-brand-primary hover:bg-brand-primary-dark text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {isSubmitting ? "Saving..." : "Save"}
                </Button>
              </>
            ) : (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-brand-primary hover:bg-brand-primary-dark text-white"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Agent
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Agent Identity and Preview Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Identity - Left Side (2 columns) */}
        <div className="lg:col-span-2">
          <Card className="shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <CardTitle className="text-brand-neutral-dark">
                    Agent Basic Details
                  </CardTitle>
                  <p className="text-sm text-brand-neutral mt-1">
                    Basic information about your agent
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {isEditing ? (
                <>
                  {/* Name and Title - same row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <EditableField label="Agent Name" value={formData.name} field="name" required />
                    <EditableField label="Agent Title" value={formData.title} field="title" required />
                  </div>

                  {/* Gender - separate row */}
                  <div>
                    <Label className="mb-2 block">
                      Select Agent Gender
                    </Label>
                    {agent.type === 'knowledge' ? (
                      <RadioGroup
                        value={formData.gender}
                        onValueChange={(value) => handleInputChange("gender", value)}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="male" id="male" />
                          <Label htmlFor="male">Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="female" id="female" />
                          <Label htmlFor="female">Female</Label>
                        </div>
                      </RadioGroup>
                    ) : (
                      <Select
                        value={formData.gender}
                        onValueChange={(value) => handleInputChange("gender", value)}
                      >
                        <SelectTrigger className="bg-brand-secondary/50 border border-border shadow-xs">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          {agent.type !== 'websiteScraping' && (
                            <>
                              <SelectItem value="non-binary">Non-binary</SelectItem>
                              <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Name and Title - same row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ReadOnlyField label="Agent Name" value={agentName} />
                    <ReadOnlyField label="Agent Title" value={agentTitle} />
                  </div>

                  {/* Gender - separate row */}
                  <ReadOnlyField label="Gender" value={gender || ""} />
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Agent Preview - Right Side (1 column) */}
        <Card className="border-2 border-dashed border-brand-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-brand-primary">
              <Target className="w-5 h-5" />
              Agent Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              {/* Agent Avatar with Edit Icon */}
              <div className="relative group">
                <div className="w-20 h-20 mx-auto rounded-full border-2 border-dashed border-brand-primary/30 group-hover:border-brand-primary/60 transition-colors overflow-hidden bg-gradient-to-br from-brand-primary/5 to-brand-primary/10">
                  {imagePreview || agent.avatar ? (
                    <ImageWithFallback
                      src={imagePreview || agent.avatar!}
                      alt={agentName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2">
                      <DefaultBotIcon />
                    </div>
                  )}
                </div>
                {isEditing && (
                  <>
                    <button
                      onClick={() => document.getElementById("image-upload")?.click()}
                      className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 w-6 h-6 bg-brand-primary hover:bg-brand-primary-dark rounded-full flex items-center justify-center shadow-md transition-colors"
                      title="Edit image"
                    >
                      <Pencil className="w-3 h-3 text-white" />
                    </button>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "agent")}
                      className="hidden"
                    />
                  </>
                )}
              </div>

              {/* Agent Info */}
              <div>
                <h4 className="font-semibold text-brand-neutral-dark">
                  {agentName}
                </h4>
                <p className="text-sm text-brand-neutral">
                  {agentTitle}
                </p>
                {gender && (
                  <p className="text-xs text-brand-neutral mt-1">
                    Gender: {gender}
                  </p>
                )}
              </div>

              {/* Status Badge */}
              <div>
                <Badge 
                  variant={agent.status === 'active' ? 'default' : 'secondary'}
                  className={
                    agent.status === 'active' 
                      ? 'bg-brand-accent text-white' 
                      : 'bg-brand-secondary text-brand-neutral'
                  }
                >
                  {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Company Context - Manual agents only */}
      {agent.type === 'manual' && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  Company Context
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  Your business information and services
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {isEditing ? (
              <>
                {/* Company Description and Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EditableField 
                    label="Company Description" 
                    value={formData.companyDescription} 
                    field="companyDescription" 
                    required 
                    multiline 
                    className="min-h-[120px]"
                  />
                  <EditableField 
                    label="Location" 
                    value={formData.location} 
                    field="location" 
                    required 
                    multiline 
                    className="min-h-[120px]"
                  />
                </div>

                {/* Product Features */}
                <EditableField 
                  label="Product Features" 
                  value={formData.productFeatures} 
                  field="productFeatures" 
                  required 
                  multiline 
                  className="min-h-[120px]"
                />
              </>
            ) : (
              <>
                {/* Company Description and Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ReadOnlyField 
                    label="Company Description" 
                    value={formData.companyDescription || ""} 
                    className="min-h-[120px] whitespace-pre-wrap"
                  />
                  <ReadOnlyField 
                    label="Location" 
                    value={formData.location || ""} 
                    className="min-h-[120px] whitespace-pre-wrap"
                  />
                </div>

                {/* Product Features */}
                <ReadOnlyField 
                  label="Product Features" 
                  value={formData.productFeatures || ""} 
                  className="min-h-[120px] whitespace-pre-wrap"
                />
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Agent Configuration - Website Scraping agents only */}
      {agent.type === 'websiteScraping' && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  Include Your agent details here
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  Configure agent behavior and settings
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Welcome Image Display/Upload */}
            <div>
              <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                Welcome Image
              </label>
              {isEditing ? (
                <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-4 text-center hover:border-brand-primary/60 transition-colors group">
                  {welcomeImagePreview || agent.agentData?.welcomeImage ? (
                    <div className="relative">
                      <img
                        src={welcomeImagePreview || (typeof agent.agentData?.welcomeImage === 'string' ? agent.agentData.welcomeImage : '')}
                        alt="Welcome"
                        className="max-h-32 mx-auto rounded-lg"
                      />
                      <button
                        onClick={() => document.getElementById("welcome-image-upload")?.click()}
                        className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
                      >
                        <Upload className="w-6 h-6 text-white" />
                      </button>
                      <button
                        onClick={() => setWelcomeImagePreview(null)}
                        className="absolute top-2 right-2 w-6 h-6 bg-destructive hover:bg-destructive/90 rounded-full flex items-center justify-center shadow-md transition-colors"
                        title="Remove image"
                      >
                        <X className="w-3.5 h-3.5 text-white" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => document.getElementById("welcome-image-upload")?.click()}
                      className="cursor-pointer py-8"
                    >
                      <ImageIcon className="w-8 h-8 text-brand-primary/60 mx-auto mb-2" />
                      <p className="text-sm text-brand-neutral">
                        Click to upload welcome image
                      </p>
                    </div>
                  )}
                  <input
                    id="welcome-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "welcome")}
                    className="hidden"
                  />
                </div>
              ) : (
                <>
                  {agent.agentData?.welcomeImage ? (
                    <div className="bg-brand-secondary/50 rounded-lg p-4 border border-border shadow-xs">
                      <div className="text-center">
                        <ImageWithFallback
                          src={typeof agent.agentData.welcomeImage === 'string' ? agent.agentData.welcomeImage : ''}
                          alt="Welcome Image"
                          className="max-h-32 mx-auto rounded-lg"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="bg-brand-secondary/50 rounded-lg px-3 py-2 border border-border shadow-xs min-h-[80px] flex items-center justify-center">
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-brand-neutral/60 mx-auto mb-2" />
                        <span className="text-brand-neutral/60 italic">No welcome image uploaded</span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {isEditing ? (
              <>
                {/* Industry Category and Website URL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="industry-category" className="mb-2 block">
                      Industry Category *
                    </Label>
                    <Select
                      value={formData.industryCategory}
                      onValueChange={(value) => handleInputChange("industryCategory", value)}
                    >
                      <SelectTrigger className="bg-brand-secondary/50 border border-border shadow-xs">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <EditableField label="Web Site Sitemap URL" value={formData.websiteSitemapUrl} field="websiteSitemapUrl" />
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EditableField label="Contact Number" value={formData.contactNumber} field="contactNumber" />
                  <EditableField label="Contact Email" value={formData.contactEmail} field="contactEmail" />
                </div>

                {/* Scraping Configuration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EditableField 
                    label="Paths to Scrape" 
                    value={formData.pathsToScrape} 
                    field="pathsToScrape" 
                    multiline 
                    className="min-h-[120px]"
                  />
                  <EditableField 
                    label="Scrape Configurations" 
                    value={formData.scrapeConfigs} 
                    field="scrapeConfigs" 
                    multiline 
                    className="min-h-[120px]"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Industry Category and Website URL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ReadOnlyField label="Industry Category" value={formData.industryCategory || ""} />
                  <ReadOnlyField label="Web Site Sitemap URL" value={formData.websiteSitemapUrl || ""} />
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ReadOnlyField label="Contact Number" value={formData.contactNumber || ""} />
                  <ReadOnlyField label="Contact Email" value={formData.contactEmail || ""} />
                </div>

                {/* Scraping Configuration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ReadOnlyField 
                    label="Paths to Scrape" 
                    value={formData.pathsToScrape || ""} 
                    className="min-h-[120px] whitespace-pre-wrap"
                  />
                  <ReadOnlyField 
                    label="Scrape Configurations" 
                    value={formData.scrapeConfigs || ""} 
                    className="min-h-[120px] whitespace-pre-wrap"
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Agent Behavior - Manual, Website Scraping, and Knowledge agents */}
      {(agent.type === 'manual' || agent.type === 'websiteScraping' || agent.type === 'knowledge') && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  {agent.type === 'knowledge' ? 'Include Your agent details here' : 'Agent Behavior'}
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  How your agent communicates and responds
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Welcome Image - Knowledge base agents */}
            {agent.type === 'knowledge' && (
              <div>
                <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                  Upload Welcome Image (Optional)
                </label>
                {isEditing ? (
                  <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-4 text-center hover:border-brand-primary/60 transition-colors group">
                    {welcomeImagePreview || agent.agentData?.welcomeImage ? (
                      <div className="relative">
                        <img
                          src={welcomeImagePreview || (typeof agent.agentData?.welcomeImage === 'string' ? agent.agentData.welcomeImage : '')}
                          alt="Welcome"
                          className="max-h-32 mx-auto rounded-lg"
                        />
                        <button
                          onClick={() => document.getElementById("knowledge-welcome-image-upload")?.click()}
                          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
                        >
                          <Upload className="w-6 h-6 text-white" />
                        </button>
                        <button
                          onClick={() => setWelcomeImagePreview(null)}
                          className="absolute top-2 right-2 w-6 h-6 bg-destructive hover:bg-destructive/90 rounded-full flex items-center justify-center shadow-md transition-colors"
                          title="Remove image"
                        >
                          <X className="w-3.5 h-3.5 text-white" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => document.getElementById("knowledge-welcome-image-upload")?.click()}
                        className="cursor-pointer py-8"
                      >
                        <ImageIcon className="w-8 h-8 text-brand-primary/60 mx-auto mb-2" />
                        <p className="text-sm text-brand-neutral">Click to upload welcome image</p>
                      </div>
                    )}
                    <input
                      id="knowledge-welcome-image-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "welcome")}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <>
                    {agent.agentData?.welcomeImage ? (
                      <div className="bg-brand-secondary/50 rounded-lg p-4 border border-border shadow-xs">
                        <div className="text-center">
                          <ImageWithFallback
                            src={typeof agent.agentData.welcomeImage === 'string' ? agent.agentData.welcomeImage : ''}
                            alt="Welcome Image"
                            className="max-h-32 mx-auto rounded-lg"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="bg-brand-secondary/50 rounded-lg px-3 py-2 border border-border shadow-xs min-h-[80px] flex items-center justify-center">
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-brand-neutral/60 mx-auto mb-2" />
                          <span className="text-brand-neutral/60 italic">No welcome image uploaded</span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {isEditing ? (
              <>
                {/* Agent Tasks - Manual agents */}
                {agent.type === 'manual' && (
                  <EditableField 
                    label="Agent Tasks" 
                    value={formData.agentTasks} 
                    field="agentTasks" 
                    multiline 
                    className="min-h-[120px]"
                  />
                )}

                {/* Additional Information */}
                <EditableField 
                  label="Additional Information" 
                  value={formData.additionalInformation} 
                  field="additionalInformation" 
                  multiline 
                  className="min-h-[120px]"
                />

                {/* Session Timeout Message */}
                <EditableField 
                  label="Session Timeout Message" 
                  value={formData.sessionTimeoutMessage} 
                  field="sessionTimeoutMessage" 
                  multiline 
                  className="min-h-[100px]"
                />
              </>
            ) : (
              <>
                {/* Agent Tasks - Manual agents */}
                {agent.type === 'manual' && (
                  <ReadOnlyField 
                    label="Agent Tasks" 
                    value={formData.agentTasks || ""} 
                    className="min-h-[120px] whitespace-pre-wrap"
                  />
                )}

                {/* Additional Information */}
                <ReadOnlyField 
                  label="Additional Information" 
                  value={formData.additionalInformation || ""} 
                  className="min-h-[120px] whitespace-pre-wrap"
                />

                {/* Session Timeout Message */}
                <ReadOnlyField 
                  label="Session Timeout Message" 
                  value={formData.sessionTimeoutMessage || ""} 
                  className="min-h-[100px] whitespace-pre-wrap"
                />
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Welcome Message */}
      <Card className="shadow-lg border-0">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <CardTitle className="text-brand-neutral-dark">
                Welcome Message
              </CardTitle>
              <p className="text-sm text-brand-neutral mt-1">
                Initial message shown to users
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {isEditing ? (
            <EditableField 
              label="Welcome Message" 
              value={formData.welcomeMessage} 
              field="welcomeMessage" 
              multiline 
              className="min-h-[100px]"
            />
          ) : (
            <ReadOnlyField 
              label="Welcome Message" 
              value={welcomeMessage} 
              className="min-h-[100px] whitespace-pre-wrap"
            />
          )}

          {/* Go to Menu Designer Button - Only for menu agents */}
          {agent.type === 'menu' && !isEditing && (
            <div className="mt-4">
              <Button
                variant="outline"
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                Go to Menu Designer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Document Upload - Knowledge base agents only */}
      {agent.type === 'knowledge' && (
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <CardTitle className="text-brand-neutral-dark">
                  Document Upload
                </CardTitle>
                <p className="text-sm text-brand-neutral mt-1">
                  Upload documents to upgrade knowledge base
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Upload Area - Only show in edit mode */}
            {isEditing && (
              <div>
                <Label className="mb-2 block">
                  Upload documents to upgrade knowledge base
                </Label>
                <div 
                  onClick={() => document.getElementById("document-upload")?.click()}
                  className="border-2 border-dashed border-brand-primary/30 rounded-lg p-8 text-center hover:border-brand-primary/60 transition-colors cursor-pointer group"
                >
                  <Upload className="w-12 h-12 text-brand-primary/60 mx-auto mb-4" />
                  <p className="text-brand-neutral mb-2">
                    Select files to upload
                  </p>
                  <p className="text-xs text-brand-neutral">
                    Supported formats: PDF, DOC, DOCX, TXT (Max 10MB each)
                  </p>
                </div>
                <input
                  id="document-upload"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleDocumentUpload}
                  className="hidden"
                />
              </div>
            )}

            {/* Uploaded Documents */}
            <div>
              <h4 className="font-medium text-brand-neutral-dark mb-3">
                Uploaded Documents
              </h4>
              {uploadedDocuments.length === 0 ? (
                <div className="text-center py-6 text-brand-neutral">
                  <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No Documents uploaded</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {uploadedDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 bg-brand-secondary rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-brand-primary" />
                        <div>
                          <p className="text-sm font-medium text-brand-neutral-dark">
                            {doc.name}
                          </p>
                          <p className="text-xs text-brand-neutral">
                            {doc.size}
                          </p>
                        </div>
                      </div>
                      {isEditing && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeDocument(doc.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Starting Popup Messages - Always show for all agent types */}
      <Card className="shadow-lg border-0">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <CardTitle className="text-brand-neutral-dark">
                Starting Popup Messages
              </CardTitle>
              <p className="text-sm text-brand-neutral mt-1">
                Add FAQ set for common questions
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing && (
            <div className="flex justify-end mb-4">
              <Button
                type="button"
                variant="outline"
                onClick={addFAQ}
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add FAQ
              </Button>
            </div>
          )}
          {startingPopupFAQs.length > 0 ? (
            startingPopupFAQs.map((faq, index) => (
              <div
                key={faq.id}
                className="bg-brand-secondary/50 border border-border shadow-xs rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-brand-neutral-dark">
                    Question {index + 1}
                  </h4>
                  {isEditing && startingPopupFAQs.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFAQ(faq.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                {isEditing ? (
                  <>
                    <div>
                      <Label htmlFor={`question-${faq.id}`} className="mb-2 block">
                        Question
                      </Label>
                      <Input
                        id={`question-${faq.id}`}
                        value={faq.question || ""}
                        onChange={(e) => handleFAQChange(faq.id, "question", e.target.value)}
                        className="bg-brand-secondary/50 border border-border shadow-xs focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="Enter question..."
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getFAQCharacterCount(faq.question || "", "question")}
                      </p>
                    </div>
                    
                    {/* Show answer only for non-menu agents */}
                    {agent.type !== 'menu' && (
                      <div>
                        <Label htmlFor={`answer-${faq.id}`} className="mb-2 block">
                          Answer
                        </Label>
                        <Textarea
                          id={`answer-${faq.id}`}
                          value={faq.answer || ""}
                          onChange={(e) => handleFAQChange(faq.id, "answer", e.target.value)}
                          className="min-h-[80px] bg-brand-secondary/50 border border-border shadow-xs focus:border-brand-primary focus:ring-brand-primary/20"
                          placeholder="Enter answer..."
                        />
                        <p className="text-xs text-brand-neutral mt-1">
                          {getFAQCharacterCount(faq.answer || "", "answer")}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <ReadOnlyField label="Question" value={faq.question || ""} />
                    
                    {/* Show answer only for non-menu agents */}
                    {agent.type !== 'menu' && (
                      <ReadOnlyField 
                        label="Answer" 
                        value={faq.answer || ""} 
                        className="min-h-[80px] whitespace-pre-wrap"
                      />
                    )}
                  </>
                )}
              </div>
            ))
          ) : (
            <div className="bg-brand-secondary/50 rounded-lg px-3 py-2 border border-border shadow-xs min-h-[80px] flex items-center justify-center">
              <div className="text-center">
                <HelpCircle className="w-8 h-8 text-brand-neutral/60 mx-auto mb-2" />
                <span className="text-brand-neutral/60 italic">No popup messages configured yet</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex-1 w-full h-full relative">
      <div className="w-full relative z-10">
        <div className="p-4 pb-0 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="flex items-center gap-2 text-brand-neutral hover:text-brand-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </div>

            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                  {agentName}
                </h1>
                <p className="text-brand-neutral">
                  View agent details and analytics for comprehensive insights.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Badge
                  variant="outline"
                  className={`${agentTypeConfig.className} font-medium text-sm px-3 py-1.5 border`}
                >
                  <TypeIcon className="w-4 h-4 mr-2" />
                  {agentTypeConfig.label}
                </Badge>
              </div>
            </div>

            {/* Tabs Navigation */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="mb-8 bg-background">
                <TabsTrigger value="details" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Agent Details
                </TabsTrigger>
                <TabsTrigger value="analytics" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Agent Analytics
                </TabsTrigger>
              </TabsList>

              {/* Agent Details Tab */}
              <TabsContent value="details" className="mt-0">
                {renderAgentDetailsContent()}
              </TabsContent>

              {/* Agent Analytics Tab */}
              <TabsContent value="analytics" className="mt-0">
                <AgentAnalyticsTab 
                  agentId={agentId}
                  agentName={agentName}
                  agentType={agent.type}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}