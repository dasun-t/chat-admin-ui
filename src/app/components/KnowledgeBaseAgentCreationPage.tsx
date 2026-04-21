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
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import {
  ArrowLeft,
  Upload,
  Save,
  User,
  AlertCircle,
  Check,
  MessageSquare,
  Target,
  Plus,
  Trash2,
  HelpCircle,
  BookOpen,
  FileText,
  X,
  Pencil,
  Book,
  Lock,
  Building2,
} from "lucide-react";

interface KnowledgeBaseAgentCreationPageProps {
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

interface UploadedDocument {
  id: number;
  name: string;
  size: string;
  type: string;
}

export default function KnowledgeBaseAgentCreationPage({
  onBack,
  onSave,
}: KnowledgeBaseAgentCreationPageProps) {
  const [agentData, setAgentData] = useState({
    name: "",
    title: "",
    gender: "",
    welcomeMessage: "",
    welcomeImage: null as File | null,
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
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>([]);
  const [isInternal, setIsInternal] = useState(false);

  const characterLimits = {
    name: 50,
    title: 100,
    welcomeMessage: 750,
    additionalInformation: 600,
    sessionTimeoutMessage: 750,
    faqQuestion: 200,
    faqAnswer: 500,
  };

  // Required fields for knowledge base agent
  const requiredFields = ["name", "title", "welcomeMessage"];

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

  const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        // Validate file size (max 10MB for documents)
        if (file.size > 10 * 1024 * 1024) {
          setErrors((prev) => ({
            ...prev,
            documentUpload: "Document size must be less than 10MB",
          }));
          return;
        }

        const newDocument: UploadedDocument = {
          id: Date.now() + Math.random(),
          name: file.name,
          size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
          type: file.type || "Unknown",
        };

        setUploadedDocuments((prev) => [...prev, newDocument]);
      });

      // Clear document error
      if (errors.documentUpload) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.documentUpload;
          return newErrors;
        });
      }
    }
  };

  const removeDocument = (id: number) => {
    setUploadedDocuments((prev) => prev.filter(doc => doc.id !== id));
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
      await onSave({ ...agentData, uploadedDocuments, isInternal });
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
                  Get Knowledge Base
                </h1>
                <p className="text-brand-neutral">
                  Now You can customize Your Knowledge Base for Smarter Assistance.
                </p>
              </div>

              <Badge
                variant="outline"
                className="bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800"
              >
                <Book className="w-3 h-3 mr-1" />
                Knowledge Base
              </Badge>
            </div>
          </div>

          <div className="space-y-8">
            {/* Agent Identity and Preview Row (Preview on right, Identity on left) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Agent Basic Details - Left Side (2 columns) */}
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
                          placeholder="Maximum character limit is 50"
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
                          placeholder="Maximum character limit is 100"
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
                      <Label className="mb-2 block">
                        Select Agent Gender
                      </Label>
                      <RadioGroup
                        value={agentData.gender}
                        onValueChange={(value) =>
                          setAgentData((prev) => ({ ...prev, gender: value }))
                        }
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
                        onChange={(e) => handleImageUpload(e, "agent")}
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

            {/* Include Your agent details here */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-brand-neutral-dark">
                      Include Your agent details here
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Welcome Message */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="welcome-message">Welcome Message</Label>
                    <span className="text-destructive text-sm">*</span>
                    {isFieldComplete("welcomeMessage") && (
                      <Check className="w-3 h-3 text-brand-accent" />
                    )}
                  </div>
                  <Textarea
                    id="welcome-message"
                    value={agentData.welcomeMessage}
                    onChange={(e) =>
                      handleInputChange("welcomeMessage", e.target.value)
                    }
                    className={`min-h-[100px] border border-border ${errors.welcomeMessage ? "border-destructive" : ""}`}
                    placeholder="Hello! Welcome to our AI bot chat app. How can I assist you today?"
                  />
                  <div className="flex justify-between items-center mt-1">
                    {errors.welcomeMessage && (
                      <ErrorMessage message={errors.welcomeMessage} />
                    )}
                    <span className="text-xs text-brand-neutral ml-auto">
                      {getCharacterCount("welcomeMessage")}
                    </span>
                  </div>
                </div>

                {/* Upload Welcome Image */}
                <div>
                  <Label className="mb-2 block">
                    Upload Welcome Image (Optional)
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
                              .getElementById("welcome-image-upload")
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
                            .getElementById("welcome-image-upload")
                            ?.click()
                        }
                        className="cursor-pointer py-4"
                      >
                        <Upload className="w-8 h-8 text-brand-primary/60 mx-auto mb-2" />
                        <p className="text-sm text-brand-neutral">
                          Welcome...
                        </p>
                        <p className="text-xs text-brand-neutral">
                          Attach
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
                  {errors.welcomeImage && (
                    <ErrorMessage message={errors.welcomeImage} />
                  )}
                </div>

                {/* Additional Information */}
                <div>
                  <Label htmlFor="additional-info" className="mb-2 block">
                    Additional Information
                  </Label>
                  <Textarea
                    id="additional-info"
                    value={agentData.additionalInformation}
                    onChange={(e) =>
                      handleInputChange("additionalInformation", e.target.value)
                    }
                    className="min-h-[120px] border border-border"
                    placeholder="Any other relevant context or preferences for the agent - Extra Details Include any additional information or clarifications for the agent."
                  />
                  <div className="text-xs text-brand-neutral mt-1 text-right">
                    {getCharacterCount("additionalInformation")}
                  </div>
                </div>

                {/* Session Timeout Message */}
                <div>
                  <Label htmlFor="session-timeout" className="mb-2 block">
                    Session Timeout Message
                  </Label>
                  <Textarea
                    id="session-timeout"
                    value={agentData.sessionTimeoutMessage}
                    onChange={(e) =>
                      handleInputChange("sessionTimeoutMessage", e.target.value)
                    }
                    className="min-h-[120px] border border-border"
                    placeholder="Thanks for using our AI chat bot. Have a great day!"
                  />
                  <div className="text-xs text-brand-neutral mt-1 text-right">
                    {getCharacterCount("sessionTimeoutMessage")}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document Upload Section - Above FAQ */}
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
                  {errors.documentUpload && (
                    <ErrorMessage message={errors.documentUpload} />
                  )}
                </div>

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
                          className="flex items-center justify-between p-3 bg-brand-secondary rounded-lg"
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
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeDocument(doc.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Starting Popup Messages - FAQ Section */}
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
                      Add FAQ set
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
                    Add Question
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {agentData.startingPopupFAQs.map((faq, index) => (
                  <div
                    key={faq.id}
                    className="border border-border rounded-lg p-4 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-brand-neutral-dark">
                        Question {index + 1}
                      </h4>
                      {agentData.startingPopupFAQs.length > 1 && (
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
                          handleFAQChange(faq.id, "question", e.target.value)
                        }
                        placeholder="What is your return policy?"
                      />
                      <div className="text-xs text-brand-neutral mt-1 text-right">
                        {getFAQCharacterCount(faq.question, "question")}
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor={`faq-answer-${faq.id}`}
                        className="mb-2 block"
                      >
                        Answer
                      </Label>
                      <Textarea
                        id={`faq-answer-${faq.id}`}
                        value={faq.answer}
                        onChange={(e) =>
                          handleFAQChange(faq.id, "answer", e.target.value)
                        }
                        className="min-h-[80px]"
                        placeholder="We offer a 30-day return policy for all unused items..."
                      />
                      <div className="text-xs text-brand-neutral mt-1 text-right">
                        {getFAQCharacterCount(faq.answer, "answer")}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Internal Persona Toggle Section */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-brand-neutral-dark">
                      Internal Persona Configuration
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      Configure this agent for enterprise-to-enterprise consultation
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Info Card */}
                <Card className="border border-brand-primary/20 bg-brand-primary/5">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Building2 className="w-5 h-5 text-brand-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-brand-neutral-dark mb-2">
                          What is an Internal Persona?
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

            {/* Finish Button at the bottom */}
            <div className="flex justify-end pt-8 border-t border-border">
              <Button
                onClick={handleSave}
                disabled={isSubmitting}
                className="bg-brand-primary hover:bg-brand-primary-dark text-white px-8 py-3"
                size="lg"
              >
                <Save className="w-5 h-5 mr-2" />
                {isSubmitting ? "Creating..." : "Finish"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}