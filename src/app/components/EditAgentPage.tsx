import React, { useState } from "react";
import { ArrowLeft, Upload, Plus, X, User, MessageSquare, Target, HelpCircle, Building2, Globe, BookOpen, Save, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAgents, Agent, FAQ, UploadedDocument } from "./AgentsContext";

interface EditAgentPageProps {
  agentId: string;
  onBack: () => void;
  onSave: () => void;
}

export default function EditAgentPage({ agentId, onBack, onSave }: EditAgentPageProps) {
  const { getAgent, updateAgent } = useAgents();
  const agent = getAgent(agentId);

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
  const [isSubmitting, setIsSubmitting] = useState(false);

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
                ← Back
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Get agent type configuration
  const getAgentTypeConfig = (type: string) => {
    const configs = {
      manual: {
        label: 'Manual',
        icon: User,
        className: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800'
      },
      menu: {
        label: 'Menu',
        icon: MessageSquare,
        className: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800'
      },
      websiteScraping: {
        label: 'Web Scraping',
        icon: Globe,
        className: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800'
      },
      knowledge: {
        label: 'Knowledge Base',
        icon: BookOpen,
        className: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800'
      },
      other: {
        label: 'Other',
        icon: User,
        className: 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/50 dark:text-gray-400 dark:border-gray-800'
      }
    };
    
    return configs[type as keyof typeof configs] || configs.other;
  };

  const agentTypeConfig = getAgentTypeConfig(agent.type);
  const TypeIcon = agentTypeConfig.icon;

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
      onSave();
    } catch (error) {
      console.error("Error saving agent:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    onBack();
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
                  Edit Agent Details
                </h1>
                <p className="text-brand-neutral">
                  Here you can edit the selected Agent with your saved details.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Badge
                  variant="secondary"
                  className="bg-brand-primary/10 text-brand-primary border-0"
                >
                  <TypeIcon className="w-3 h-3 mr-1" />
                  {agentTypeConfig.label}
                </Badge>
                <div className="flex gap-3">
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="border-border hover:bg-brand-secondary"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={isSubmitting}
                    className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {isSubmitting ? "Saving..." : "Save"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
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
                    {/* Name and Title - same row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="agent-name" className="mb-2 block">
                          Agent Name *
                        </Label>
                        <Input
                          id="agent-name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Agent"
                          className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        />
                        <p className="text-xs text-brand-neutral mt-1">
                          Maximum character limit is 50 ({getCharacterCount("name", formData.name)})
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="agent-title" className="mb-2 block">
                          Agent Title *
                        </Label>
                        <Input
                          id="agent-title"
                          value={formData.title}
                          onChange={(e) => handleInputChange("title", e.target.value)}
                          placeholder="Some Person"
                          className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        />
                        <p className="text-xs text-brand-neutral mt-1">
                          Maximum character limit is 100 ({getCharacterCount("title", formData.title)})
                        </p>
                      </div>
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
                          <SelectTrigger>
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
                  </CardContent>
                </Card>
              </div>

              {/* Agent Preview - Right Side (1 column) - Clickable image upload */}
              <Card className="border-2 border-dashed border-brand-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-brand-primary">
                    <Target className="w-5 h-5" />
                    Agent Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-4">
                    {/* Clickable Agent Avatar */}
                    <div className="relative group">
                      <div className="w-20 h-20 mx-auto rounded-full border-2 border-dashed border-brand-primary/30 group-hover:border-brand-primary/60 transition-colors overflow-hidden bg-gradient-to-br from-brand-primary/5 to-brand-primary/10">
                        {imagePreview || agent.avatar ? (
                          <ImageWithFallback
                            src={imagePreview || agent.avatar!}
                            alt={formData.name || "Agent"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-2">
                            <DefaultBotIcon />
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => document.getElementById("image-upload")?.click()}
                        className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <Upload className="w-4 h-4 text-white" />
                      </button>
                      <input
                        id="image-upload"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, "agent")}
                        className="hidden"
                      />
                    </div>

                    {/* Agent Info Preview */}
                    <div>
                      <h4 className="font-semibold text-brand-neutral-dark">
                        {formData.name || "Agent"}
                      </h4>
                      <p className="text-sm text-brand-neutral">
                        {formData.title || "Some Person"}
                      </p>
                      {formData.gender && (
                        <p className="text-xs text-brand-neutral mt-1">
                          Gender: {formData.gender}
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
                  {/* Company Description and Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="company-description" className="mb-2 block">
                        Company Description *
                      </Label>
                      <Textarea
                        id="company-description"
                        value={formData.companyDescription}
                        onChange={(e) => handleInputChange("companyDescription", e.target.value)}
                        className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="Describe your company's mission, values, and core business..."
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("companyDescription", formData.companyDescription)}
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="location" className="mb-2 block">
                        Location *
                      </Label>
                      <Textarea
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="Where is your business located?"
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("location", formData.location)}
                      </p>
                    </div>
                  </div>

                  {/* Product Features */}
                  <div>
                    <Label htmlFor="product-features" className="mb-2 block">
                      Product Features *
                    </Label>
                    <Textarea
                      id="product-features"
                      value={formData.productFeatures}
                      onChange={(e) => handleInputChange("productFeatures", e.target.value)}
                      className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                      placeholder="Key features and functionalities of your products..."
                    />
                    <p className="text-xs text-brand-neutral mt-1">
                      {getCharacterCount("productFeatures", formData.productFeatures)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Agent Configuration - Website Scraping agents only */}
            {agent.type === 'websiteScraping' && (
              <Card className="shadow-lg border-0">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                      <Globe className="w-5 h-5 text-brand-primary" />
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
                  {/* Welcome Image Upload */}
                  <div>
                    <Label className="mb-2 block">
                      Welcome Image
                    </Label>
                    <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-4 text-center hover:border-brand-primary/60 transition-colors group">
                      {welcomeImagePreview ? (
                        <div className="relative">
                          <img
                            src={welcomeImagePreview}
                            alt="Welcome"
                            className="max-h-32 mx-auto rounded-lg"
                          />
                          <button
                            onClick={() => document.getElementById("welcome-image-upload")?.click()}
                            className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
                          >
                            <Upload className="w-6 h-6 text-white" />
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => document.getElementById("welcome-image-upload")?.click()}
                          className="cursor-pointer py-4"
                        >
                          <Upload className="w-8 h-8 text-brand-primary/60 mx-auto mb-2" />
                          <p className="text-sm text-brand-neutral">
                            Upload an Image to displayed with the welcome message in WhatsApp and other channels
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
                  </div>

                  {/* Industry Category and Website Sitemap URL */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="industry-category" className="mb-2 block">
                        Industry Category *
                      </Label>
                      <Select
                        value={formData.industryCategory}
                        onValueChange={(value) => handleInputChange("industryCategory", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Industry Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="e commerce">E Commerce</SelectItem>
                          <SelectItem value="fashion">Fashion</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-brand-neutral mt-1">
                        This field is required
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="website-sitemap-url" className="mb-2 block">
                        Web Site Sitemap URL *
                      </Label>
                      <Input
                        id="website-sitemap-url"
                        value={formData.websiteSitemapUrl}
                        onChange={(e) => handleInputChange("websiteSitemapUrl", e.target.value)}
                        className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="https://example.com/sitemap.xml"
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("websiteSitemapUrl", formData.websiteSitemapUrl)}
                      </p>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="contact-number" className="mb-2 block">
                        Contact Number *
                      </Label>
                      <Input
                        id="contact-number"
                        value={formData.contactNumber}
                        onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                        className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="+1234567890"
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("contactNumber", formData.contactNumber)}
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="contact-email" className="mb-2 block">
                        Contact Email *
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={formData.contactEmail}
                        onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                        className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="contact@example.com"
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("contactEmail", formData.contactEmail)}
                      </p>
                    </div>
                  </div>

                  {/* Scraping Configuration */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="paths-to-scrape" className="mb-2 block">
                        Paths to Scrape *
                      </Label>
                      <Textarea
                        id="paths-to-scrape"
                        value={formData.pathsToScrape}
                        onChange={(e) => handleInputChange("pathsToScrape", e.target.value)}
                        className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="List the specific pages or sections to scrape..."
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("pathsToScrape", formData.pathsToScrape)}
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="scrape-configs" className="mb-2 block">
                        Scrape Configurations *
                      </Label>
                      <Textarea
                        id="scrape-configs"
                        value={formData.scrapeConfigs}
                        onChange={(e) => handleInputChange("scrapeConfigs", e.target.value)}
                        className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="Define scraping rules and configurations..."
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("scrapeConfigs", formData.scrapeConfigs)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Agent Behavior - Manual, Website Scraping, Knowledge agents */}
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
                  {/* Welcome Image - Knowledge base and Website scraping agents */}
                  {(agent.type === 'knowledge' || agent.type === 'websiteScraping') && (
                    <div>
                      <Label className="mb-2 block">
                        {agent.type === 'knowledge' ? 'Upload Welcome Image (Optional)' : 'Welcome Image'}
                      </Label>
                      <div className="border-2 border-dashed border-brand-primary/30 rounded-lg p-4 text-center hover:border-brand-primary/60 transition-colors group">
                        {welcomeImagePreview ? (
                          <div className="relative">
                            <img
                              src={welcomeImagePreview}
                              alt="Welcome"
                              className="max-h-32 mx-auto rounded-lg"
                            />
                            <button
                              onClick={() => document.getElementById("welcome-image-upload-2")?.click()}
                              className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
                            >
                              <Upload className="w-6 h-6 text-white" />
                            </button>
                          </div>
                        ) : (
                          <div
                            onClick={() => document.getElementById("welcome-image-upload-2")?.click()}
                            className="cursor-pointer py-4"
                          >
                            <Upload className="w-8 h-8 text-brand-primary/60 mx-auto mb-2" />
                            <p className="text-sm text-brand-neutral">
                              {agent.type === 'knowledge' ? 'Welcome...' : 'Upload an Image to displayed with the welcome message in WhatsApp and other channels'}
                            </p>
                            {agent.type === 'knowledge' && (
                              <p className="text-xs text-brand-neutral">Attach</p>
                            )}
                          </div>
                        )}
                        <input
                          id="welcome-image-upload-2"
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, "welcome")}
                          className="hidden"
                        />
                      </div>
                    </div>
                  )}

                  {/* Agent Tasks - Manual agents only */}
                  {agent.type === 'manual' && (
                    <div>
                      <Label htmlFor="agent-tasks" className="mb-2 block">
                        Agent Tasks *
                      </Label>
                      <Textarea
                        id="agent-tasks"
                        value={formData.agentTasks}
                        onChange={(e) => handleInputChange("agentTasks", e.target.value)}
                        className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                        placeholder="What tasks should this agent perform?"
                      />
                      <p className="text-xs text-brand-neutral mt-1">
                        {getCharacterCount("agentTasks", formData.agentTasks)}
                      </p>
                    </div>
                  )}

                  {/* Additional Information */}
                  <div>
                    <Label htmlFor="additional-information" className="mb-2 block">
                      Additional Information
                    </Label>
                    <Textarea
                      id="additional-information"
                      value={formData.additionalInformation}
                      onChange={(e) => handleInputChange("additionalInformation", e.target.value)}
                      className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                      placeholder="Any other relevant context or preferences for the agent..."
                    />
                    <p className="text-xs text-brand-neutral mt-1">
                      {getCharacterCount("additionalInformation", formData.additionalInformation)}
                    </p>
                  </div>

                  {/* Session Timeout Message */}
                  <div>
                    <Label htmlFor="session-timeout" className="mb-2 block">
                      Session Timeout Message
                    </Label>
                    <Textarea
                      id="session-timeout"
                      value={formData.sessionTimeoutMessage}
                      onChange={(e) => handleInputChange("sessionTimeoutMessage", e.target.value)}
                      className="min-h-[120px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                      placeholder="Thanks for using our AI chat bot. Have a great day!"
                    />
                    <p className="text-xs text-brand-neutral mt-1">
                      {getCharacterCount("sessionTimeoutMessage", formData.sessionTimeoutMessage)}
                    </p>
                  </div>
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
                <div>
                  <Label htmlFor="welcome-message" className="mb-2 block">
                    Welcome Message *
                  </Label>
                  <Textarea
                    id="welcome-message"
                    value={formData.welcomeMessage}
                    onChange={(e) => handleInputChange("welcomeMessage", e.target.value)}
                    placeholder="Hello! How can I help you today?"
                    className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20 min-h-[100px]"
                  />
                  <p className="text-xs text-brand-neutral mt-1">
                    Maximum character limit is 1700 ({getCharacterCount("welcomeMessage", formData.welcomeMessage)})
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Document Upload - Knowledge base agents only */}
            {agent.type === 'knowledge' && (
              <Card className="shadow-lg border-0">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-brand-primary" />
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
                  {/* Upload Area */}
                  <div>
                    <Label className="mb-2 block">
                      Upload documents to upgrade knowledge base <span className="text-destructive">*</span>
                    </Label>
                    <div 
                      onClick={() => document.getElementById("document-upload")?.click()}
                      className="border-2 border-dashed border-brand-primary/30 rounded-lg p-8 text-center hover:border-brand-primary/60 transition-colors cursor-pointer group"
                    >
                      <Upload className="w-12 h-12 text-brand-primary/60 mx-auto mb-4" />
                      <p className="text-brand-neutral mb-2">Click to upload documents</p>
                      <p className="text-xs text-brand-neutral">Supports PDF, DOC, TXT files up to 10MB</p>
                      <input
                        id="document-upload"
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={handleDocumentUpload}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Uploaded Documents List */}
                  {uploadedDocuments.length > 0 && (
                    <div className="space-y-3">
                      <Label>Uploaded Documents</Label>
                      {uploadedDocuments.map((doc) => (
                        <div
                          key={doc.id}
                          className="border border-border rounded-lg p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium text-brand-neutral-dark">
                                {doc.name}
                              </h4>
                              <p className="text-sm text-brand-neutral">
                                Size: {doc.size} | Type: {doc.type}
                              </p>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeDocument(doc.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Starting Popup Messages - All agent types */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-brand-neutral-dark">
                      Starting Popup Messages
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      Add FAQ set for common questions
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFAQ}
                    className="flex items-center gap-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    <Plus className="w-4 h-4" />
                    Add Question
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {startingPopupFAQs.map((faq, index) => (
                  <div
                    key={faq.id}
                    className="border border-border rounded-lg p-4 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-brand-neutral-dark">
                        Question {index + 1}
                      </h4>
                      {startingPopupFAQs.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFAQ(faq.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    <div>
                      <Label htmlFor={`faq-question-${faq.id}`} className="mb-2 block">
                        Question
                      </Label>
                      <Input
                        id={`faq-question-${faq.id}`}
                        value={faq.question}
                        onChange={(e) => handleFAQChange(faq.id, "question", e.target.value)}
                        placeholder={`Question ${index + 1}`}
                        className="bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                      />
                      <p className="text-xs text-brand-neutral mt-1 text-right">
                        {getFAQCharacterCount(faq.question, "question")}
                      </p>
                    </div>

                    {/* Show answer field only for non-menu agents */}
                    {agent.type !== 'menu' && (
                      <div>
                        <Label htmlFor={`faq-answer-${faq.id}`} className="mb-2 block">
                          Answer
                        </Label>
                        <Textarea
                          id={`faq-answer-${faq.id}`}
                          value={faq.answer}
                          onChange={(e) => handleFAQChange(faq.id, "answer", e.target.value)}
                          className="min-h-[80px] bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
                          placeholder={`Answer for question ${index + 1}...`}
                        />
                        <p className="text-xs text-brand-neutral mt-1 text-right">
                          {getFAQCharacterCount(faq.answer, "answer")}
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                {startingPopupFAQs.length === 0 && (
                  <div className="text-center py-8 text-brand-neutral">
                    <p>No popup messages added yet.</p>
                    <p className="text-sm">Click "Add Question" to get started.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Save Button at the bottom */}
            <div className="flex justify-end pt-8 border-t border-border">
              <Button
                onClick={handleSave}
                disabled={isSubmitting}
                className="bg-brand-primary hover:bg-brand-primary-dark text-white px-8 py-3"
                size="lg"
              >
                <Save className="w-5 h-5 mr-2" />
                {isSubmitting ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}