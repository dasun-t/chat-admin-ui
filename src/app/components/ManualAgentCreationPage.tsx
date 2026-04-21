import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Progress } from "./ui/progress";
import { Switch } from "./ui/switch";
import {
  ArrowLeft,
  Upload,
  Save,
  User,
  AlertCircle,
  Check,
  Camera,
  Building2,
  MessageSquare,
  Target,
  Image,
  Clock,
  Zap,
  Plus,
  Trash2,
  HelpCircle,
  Pencil,
  Bot,
  X,
  Lock,
  Info,
} from "lucide-react";

interface ManualAgentCreationPageProps {
  onBack: () => void;
  onSave: (agentData: any) => void;
}

interface FormErrors {
  [key: string]: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export default function ManualAgentCreationPage({
  onBack,
  onSave,
}: ManualAgentCreationPageProps) {
  const [agentData, setAgentData] = useState({
    name: "",
    title: "",
    gender: "",
    welcomeMessage: "",
    welcomeImage: null as File | null,
    location: "",
    companyDescription: "",
    productFeatures: "",
    agentTasks: "",
    additionalInformation: "",
    sessionTimeoutMessage: "",
    startingPopupFAQs: [
      { id: 1, question: "", answer: "" },
    ] as FAQ[],
    image: null as File | null,
  });

  const [imagePreview, setImagePreview] = useState<
    string | null
  >(null);
  const [welcomeImagePreview, setWelcomeImagePreview] =
    useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isInternal, setIsInternal] = useState(false);

  const characterLimits = {
    name: 50,
    title: 100,
    welcomeMessage: 750,
    location: 200,
    companyDescription: 500,
    productFeatures: 2500,
    agentTasks: 500,
    additionalInformation: 600,
    sessionTimeoutMessage: 750,
    faqQuestion: 200,
    faqAnswer: 500,
  };

  // Updated required fields as requested
  const requiredFields = [
    "name",
    "title",
    "welcomeMessage",
    "location",
    "companyDescription",
    "productFeatures",
    "agentTasks",
  ];

  // Calculate completion percentage
  const getCompletionPercentage = () => {
    const filledRequiredFields = requiredFields.filter(
      (field) =>
        agentData[field as keyof typeof agentData]
          ?.toString()
          .trim(),
    ).length;
    const totalRequiredFields = requiredFields.length;
    return Math.round(
      (filledRequiredFields / totalRequiredFields) * 100,
    );
  };

  const handleInputChange = (field: string, value: string) => {
    const limit =
      characterLimits[field as keyof typeof characterLimits];
    if (limit && value.length > limit) {
      return;
    }

    setAgentData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleFAQChange = (
    id: number,
    field: "question" | "answer",
    value: string,
  ) => {
    const limit =
      field === "question"
        ? characterLimits.faqQuestion
        : characterLimits.faqAnswer;
    if (limit && value.length > limit) {
      return;
    }

    setAgentData((prev) => ({
      ...prev,
      startingPopupFAQs: prev.startingPopupFAQs.map((faq) =>
        faq.id === id ? { ...faq, [field]: value } : faq,
      ),
    }));
  };

  const addFAQ = () => {
    const newId =
      Math.max(
        ...agentData.startingPopupFAQs.map((faq) => faq.id),
      ) + 1;
    setAgentData((prev) => ({
      ...prev,
      startingPopupFAQs: [
        ...prev.startingPopupFAQs,
        { id: newId, question: "", answer: "" },
      ],
    }));
  };

  const removeFAQ = (id: number) => {
    if (agentData.startingPopupFAQs.length > 1) {
      setAgentData((prev) => ({
        ...prev,
        startingPopupFAQs: prev.startingPopupFAQs.filter(
          (faq) => faq.id !== id,
        ),
      }));
    }
  };

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    imageType: "agent" | "welcome",
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          [`${imageType}Image`]:
            "Image size must be less than 5MB",
        }));
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          [`${imageType}Image`]:
            "Please select a valid image file",
        }));
        return;
      }

      if (imageType === "agent") {
        setAgentData((prev) => ({ ...prev, image: file }));
        const reader = new FileReader();
        reader.onload = (e) => {
          setImagePreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setAgentData((prev) => ({
          ...prev,
          welcomeImage: file,
        }));
        const reader = new FileReader();
        reader.onload = (e) => {
          setWelcomeImagePreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      }

      // Clear image error
      const errorKey =
        imageType === "agent" ? "image" : "welcomeImage";
      if (errors[errorKey]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[errorKey];
          return newErrors;
        });
      }
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    requiredFields.forEach((field) => {
      if (
        !agentData[field as keyof typeof agentData]
          ?.toString()
          .trim()
      ) {
        newErrors[field] =
          `${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, " $1")} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSave({ ...agentData, isInternal });
    } catch (error) {
      console.error("Error saving agent:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCharacterCount = (field: string) => {
    const value =
      (agentData[field as keyof typeof agentData] as string) ||
      "";
    const limit =
      characterLimits[field as keyof typeof characterLimits];
    return `${value.length}${limit ? `/${limit}` : ""}`;
  };

  const getFAQCharacterCount = (
    value: string,
    field: "question" | "answer",
  ) => {
    const limit =
      field === "question"
        ? characterLimits.faqQuestion
        : characterLimits.faqAnswer;
    return `${value.length}${limit ? `/${limit}` : ""}`;
  };

  const isFieldComplete = (field: string) => {
    return (
      agentData[field as keyof typeof agentData]
        ?.toString()
        .trim() !== ""
    );
  };

  const handleSelectChange = (field: string, value: string) => {
    setAgentData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user makes selection
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const ErrorMessage = ({ message }: { message: string }) => (
    <div className="flex items-center gap-1 text-sm text-destructive mt-1">
      <AlertCircle className="w-3 h-3" />
      <span>{message}</span>
    </div>
  );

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

  const sections = [
    {
      title: "Agent Identity",
      icon: User,
      description: "Basic information about your agent",
      fields: ["name", "title", "gender"],
    },
    {
      title: "Company Context",
      icon: Building2,
      description: "Your business information and services",
      fields: [
        "companyDescription",
        "location",
        "productFeatures",
      ],
    },
    {
      title: "Agent Behavior",
      icon: MessageSquare,
      description: "How your agent communicates and responds",
      fields: [
        "welcomeMessage",
        "agentTasks",
        "additionalInformation",
        "sessionTimeoutMessage",
      ],
    },
  ];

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
                  Create Manual Agent
                </h1>
                <p className="text-brand-neutral">
                  Configure your AI agent with custom data and
                  context
                </p>
              </div>

              <Badge
                variant="outline"
                className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800"
              >
                <Bot className="w-3 h-3 mr-1" />
                Manual
              </Badge>
            </div>
          </div>

          <div className="space-y-8">
            {/* Agent Identity and Preview Row (Preview on right, Identity on left) */}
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
                          Agent Identity
                        </CardTitle>
                        <p className="text-sm text-brand-neutral mt-1">
                          Basic information about your agent
                        </p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Name and Title - same row (lower character limits) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Label htmlFor="agent-name">
                            Agent Name
                          </Label>
                          <span className="text-destructive text-sm">
                            *
                          </span>
                          {isFieldComplete("name") && (
                            <Check className="w-3 h-3 text-brand-accent" />
                          )}
                        </div>
                        <Input
                          id="agent-name"
                          value={agentData.name}
                          onChange={(e) =>
                            handleInputChange(
                              "name",
                              e.target.value,
                            )
                          }
                          className={
                            errors.name
                              ? "border-destructive"
                              : "border border-border"
                          }
                          placeholder="Enter agent name"
                        />
                        <div className="flex justify-between items-center mt-1">
                          {errors.name && (
                            <ErrorMessage
                              message={errors.name}
                            />
                          )}
                          <span className="text-xs text-brand-neutral ml-auto">
                            {getCharacterCount("name")}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Label htmlFor="agent-title">
                            Agent Title
                          </Label>
                          <span className="text-destructive text-sm">
                            *
                          </span>
                          {isFieldComplete("title") && (
                            <Check className="w-3 h-3 text-brand-accent" />
                          )}
                        </div>
                        <Input
                          id="agent-title"
                          value={agentData.title}
                          onChange={(e) =>
                            handleInputChange(
                              "title",
                              e.target.value,
                            )
                          }
                          className={
                            errors.title
                              ? "border-destructive"
                              : "border border-border"
                          }
                          placeholder="e.g., Customer Support Assistant"
                        />
                        <div className="flex justify-between items-center mt-1">
                          {errors.title && (
                            <ErrorMessage
                              message={errors.title}
                            />
                          )}
                          <span className="text-xs text-brand-neutral ml-auto">
                            {getCharacterCount("title")}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Gender - separate row */}
                    <div>
                      <Label
                        htmlFor="agent-gender"
                        className="mb-2 block"
                      >
                        Gender
                      </Label>
                      <Select
                        value={agentData.gender}
                        onValueChange={(value) =>
                          handleSelectChange("gender", value)
                        }
                      >
                        <SelectTrigger className="border border-border">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">
                            Male
                          </SelectItem>
                          <SelectItem value="female">
                            Female
                          </SelectItem>
                          <SelectItem value="non-binary">
                            Non-binary
                          </SelectItem>
                          <SelectItem value="prefer-not-to-say">
                            Prefer not to say
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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
                    {/* Image Upload */}
                    <div className="relative group">
                      <div className="w-20 h-20 mx-auto rounded-full border-2 border-dashed border-brand-primary/30 group-hover:border-brand-primary/60 transition-colors overflow-hidden bg-gradient-to-br from-brand-primary/5 to-brand-primary/10">
                        {imagePreview ? (
                          <img
                            src={imagePreview}
                            alt="Agent"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-2">
                            <DefaultBotIcon />
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() =>
                          document
                            .getElementById("image-upload")
                            ?.click()
                        }
                        className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 w-6 h-6 bg-brand-primary hover:bg-brand-primary-dark rounded-full flex items-center justify-center shadow-md transition-colors"
                        title="Edit image"
                      >
                        <Pencil className="w-3 h-3 text-white" />
                      </button>
                      <input
                        id="image-upload"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, "agent")
                        }
                        className="hidden"
                      />
                    </div>

                    {/* Agent Info */}
                    <div>
                      <h4 className="font-semibold text-brand-neutral-dark">
                        {agentData.name || "Agent Name"}
                      </h4>
                      <p className="text-sm text-brand-neutral">
                        {agentData.title || "Agent Title"}
                      </p>
                      {agentData.gender && (
                        <p className="text-xs text-brand-neutral mt-1">
                          Gender: {agentData.gender}
                        </p>
                      )}
                    </div>
                  </div>
                  {errors.image && (
                    <ErrorMessage message={errors.image} />
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Company Context */}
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
                {/* Company Description and Location - same row (lower character limits) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="company-description">
                        Company Description
                      </Label>
                      <span className="text-destructive text-sm">
                        *
                      </span>
                      {isFieldComplete(
                        "companyDescription",
                      ) && (
                        <Check className="w-3 h-3 text-brand-accent" />
                      )}
                    </div>
                    <Textarea
                      id="company-description"
                      value={agentData.companyDescription}
                      onChange={(e) =>
                        handleInputChange(
                          "companyDescription",
                          e.target.value,
                        )
                      }
                      className={`min-h-[120px] border border-border ${errors.companyDescription ? "border-destructive" : ""}`}
                      placeholder="Describe your company's mission, values, and core business..."
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.companyDescription && (
                        <ErrorMessage
                          message={errors.companyDescription}
                        />
                      )}
                      <span className="text-xs text-brand-neutral ml-auto">
                        {getCharacterCount(
                          "companyDescription",
                        )}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="agent-location">
                        Location
                      </Label>
                      <span className="text-destructive text-sm">
                        *
                      </span>
                      {isFieldComplete("location") && (
                        <Check className="w-3 h-3 text-brand-accent" />
                      )}
                    </div>
                    <Textarea
                      id="agent-location"
                      value={agentData.location}
                      onChange={(e) =>
                        handleInputChange(
                          "location",
                          e.target.value,
                        )
                      }
                      className={`min-h-[120px] border border-border ${errors.location ? "border-destructive" : ""}`}
                      placeholder="Where is your business located?"
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.location && (
                        <ErrorMessage
                          message={errors.location}
                        />
                      )}
                      <span className="text-xs text-brand-neutral ml-auto">
                        {getCharacterCount("location")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Product Features - separate row (high character limit 2500) */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="product-features">
                      Product Features
                    </Label>
                    <span className="text-destructive text-sm">
                      *
                    </span>
                    {isFieldComplete("productFeatures") && (
                      <Check className="w-3 h-3 text-brand-accent" />
                    )}
                  </div>
                  <Textarea
                    id="product-features"
                    value={agentData.productFeatures}
                    onChange={(e) =>
                      handleInputChange(
                        "productFeatures",
                        e.target.value,
                      )
                    }
                    className={`min-h-[120px] border border-border ${errors.productFeatures ? "border-destructive" : ""}`}
                    placeholder="Key features and functionalities of your products..."
                  />
                  <div className="flex justify-between items-center mt-1">
                    {errors.productFeatures && (
                      <ErrorMessage
                        message={errors.productFeatures}
                      />
                    )}
                    <span className="text-xs text-brand-neutral ml-auto">
                      {getCharacterCount("productFeatures")}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agent Behavior */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-brand-neutral-dark">
                      Agent Behavior
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      How your agent communicates and responds
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Welcome Message - separate row (high character limit 750) */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="welcome-message">
                      Welcome Message
                    </Label>
                    <span className="text-destructive text-sm">
                      *
                    </span>
                    {isFieldComplete("welcomeMessage") && (
                      <Check className="w-3 h-3 text-brand-accent" />
                    )}
                  </div>
                  <Textarea
                    id="welcome-message"
                    value={agentData.welcomeMessage}
                    onChange={(e) =>
                      handleInputChange(
                        "welcomeMessage",
                        e.target.value,
                      )
                    }
                    className={`min-h-[100px] border border-border ${errors.welcomeMessage ? "border-destructive" : ""}`}
                    placeholder="Hello! Welcome to our AI chatbot. How can I assist you today?"
                  />
                  <div className="flex justify-between items-center mt-1">
                    {errors.welcomeMessage && (
                      <ErrorMessage
                        message={errors.welcomeMessage}
                      />
                    )}
                    <span className="text-xs text-brand-neutral ml-auto">
                      {getCharacterCount("welcomeMessage")}
                    </span>
                  </div>
                </div>

                {/* Welcome Image */}
                <div>
                  <Label className="mb-2 block">
                    Welcome Image (Optional)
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
                          onClick={() =>
                            document
                              .getElementById(
                                "welcome-image-upload",
                              )
                              ?.click()
                          }
                          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
                        >
                          <Upload className="w-6 h-6 text-white" />
                        </button>
                        <button
                          onClick={() => {
                            setWelcomeImagePreview(null);
                            setAgentData((prev) => ({
                              ...prev,
                              welcomeImage: null,
                            }));
                          }}
                          className="absolute top-2 right-2 w-6 h-6 bg-destructive hover:bg-destructive/90 rounded-full flex items-center justify-center shadow-md transition-colors"
                          title="Remove image"
                        >
                          <X className="w-3.5 h-3.5 text-white" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() =>
                          document
                            .getElementById(
                              "welcome-image-upload",
                            )
                            ?.click()
                        }
                        className="cursor-pointer py-8"
                      >
                        <Image className="w-8 h-8 text-brand-primary/60 mx-auto mb-2" />
                        <p className="text-sm text-brand-neutral">
                          Click to upload welcome image
                        </p>
                      </div>
                    )}
                    <input
                      id="welcome-image-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(e, "welcome")
                      }
                      className="hidden"
                    />
                  </div>
                  {errors.welcomeImage && (
                    <ErrorMessage
                      message={errors.welcomeImage}
                    />
                  )}
                </div>

                {/* Agent Tasks and Additional Information - same row (lower character limits) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="agent-tasks">
                        Agent Tasks
                      </Label>
                      <span className="text-destructive text-sm">
                        *
                      </span>
                      {isFieldComplete("agentTasks") && (
                        <Check className="w-3 h-3 text-brand-accent" />
                      )}
                    </div>
                    <Textarea
                      id="agent-tasks"
                      value={agentData.agentTasks}
                      onChange={(e) =>
                        handleInputChange(
                          "agentTasks",
                          e.target.value,
                        )
                      }
                      className={`min-h-[120px] border border-border ${errors.agentTasks ? "border-destructive" : ""}`}
                      placeholder="Define the tasks and responsibilities of your agent..."
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.agentTasks && (
                        <ErrorMessage
                          message={errors.agentTasks}
                        />
                      )}
                      <span className="text-xs text-brand-neutral ml-auto">
                        {getCharacterCount("agentTasks")}
                      </span>
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="additional-information"
                      className="mb-2 block"
                    >
                      Additional Information
                    </Label>
                    <Textarea
                      id="additional-information"
                      value={agentData.additionalInformation}
                      onChange={(e) =>
                        handleInputChange(
                          "additionalInformation",
                          e.target.value,
                        )
                      }
                      className="min-h-[120px] border border-border"
                      placeholder="Any other relevant details or preferences..."
                    />
                    <div className="text-xs text-brand-neutral mt-1 text-right">
                      {getCharacterCount(
                        "additionalInformation",
                      )}
                    </div>
                  </div>
                </div>

                {/* Session Timeout Message - separate row (high character limit 750) */}
                <div>
                  <Label
                    htmlFor="session-timeout"
                    className="mb-2 block"
                  >
                    Session Timeout Message
                  </Label>
                  <Textarea
                    id="session-timeout"
                    value={agentData.sessionTimeoutMessage}
                    onChange={(e) =>
                      handleInputChange(
                        "sessionTimeoutMessage",
                        e.target.value,
                      )
                    }
                    className="min-h-[80px] border border-border"
                    placeholder="Thank you for using our AI chatbot. Have a great day!"
                  />
                  <div className="text-xs text-brand-neutral mt-1 text-right">
                    {getCharacterCount("sessionTimeoutMessage")}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Starting Popup FAQs - Separate card after Agent Behavior */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-brand-neutral-dark">
                      Starting Popup FAQ
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      Frequently asked questions for new
                      visitors
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFAQ}
                    className="flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add FAQ
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {agentData.startingPopupFAQs.map(
                  (faq, index) => (
                    <div
                      key={faq.id}
                      className="border border-border rounded-lg p-4 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-brand-neutral-dark">
                          FAQ {index + 1}
                        </h4>
                        {agentData.startingPopupFAQs.length >
                          1 && (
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
                        <Label
                          htmlFor={`faq-question-${faq.id}`}
                          className="mb-2 block"
                        >
                          Question
                        </Label>
                        <Input
                          id={`faq-question-${faq.id}`}
                          value={faq.question}
                          onChange={(e) =>
                            handleFAQChange(
                              faq.id,
                              "question",
                              e.target.value,
                            )
                          }
                          className="border border-border"
                          placeholder="What is your return policy?"
                        />
                        <div className="text-xs text-brand-neutral mt-1 text-right">
                          {getFAQCharacterCount(
                            faq.question,
                            "question",
                          )}
                        </div>
                      </div>

                      {/* <div>
                      <Label htmlFor={`faq-answer-${faq.id}`} className="mb-2 block">Answer</Label>
                      <Textarea
                        id={`faq-answer-${faq.id}`}
                        value={faq.answer}
                        onChange={(e) => handleFAQChange(faq.id, 'answer', e.target.value)}
                        className="min-h-[80px]"
                        placeholder="We offer a 30-day return policy for all unused items..."
                      />
                      <div className="text-xs text-brand-neutral mt-1 text-right">
                        {getFAQCharacterCount(faq.answer, 'answer')}
                      </div>
                    </div> */}
                    </div>
                  ),
                )}
              </CardContent>
            </Card>

            {/* Internal Persona Setting */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <Lock className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-brand-neutral-dark">
                      Internal Persona
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      Configure this agent as an internal expert for enterprise consultation
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Info Banner */}
                <Card className="border-2 border-brand-primary/20 bg-brand-primary/5">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Info className="w-4 h-4 text-brand-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-brand-neutral-dark mb-1">
                          What are Internal Personas?
                        </h4>
                        <p className="text-sm text-brand-neutral leading-relaxed">
                          Internal personas are expert agents available only to top-level enterprises. 
                          They can be consulted by agents in child enterprises during customer conversations 
                          for specialized knowledge like loan policies, compliance, or company guidelines.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Toggle Switch */}
                <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background hover:border-brand-primary/30 transition-colors">
                  <div className="flex-1 mr-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Label htmlFor="internal-persona-toggle" className="cursor-pointer font-medium text-brand-neutral-dark">
                        Mark as Internal Persona
                      </Label>
                      {isInternal && (
                        <Badge variant="outline" className="bg-brand-primary/10 text-brand-primary border-brand-primary/20">
                          <Lock className="w-3 h-3 mr-1" />
                          Internal
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-brand-neutral">
                      {isInternal 
                        ? "This agent will be available for internal consultation across child enterprises"
                        : "Enable this to make the agent available for internal enterprise consultation"}
                    </p>
                  </div>
                  <Switch
                    id="internal-persona-toggle"
                    checked={isInternal}
                    onCheckedChange={setIsInternal}
                    className="data-[state=checked]:bg-brand-primary"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Create Agent Button at the bottom */}
            <div className="flex justify-end pt-8 border-t border-border">
              <Button
                onClick={handleSave}
                disabled={
                  isSubmitting ||
                  getCompletionPercentage() < 100
                }
                className="bg-brand-primary hover:bg-brand-primary-dark text-white px-8 py-3"
                size="lg"
              >
                <Save className="w-5 h-5 mr-2" />
                {isSubmitting ? "Creating..." : "Create Agent"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}