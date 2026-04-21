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
import { Switch } from "./ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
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
  Pencil,
  Menu,
  Lock,
  Building2,
} from "lucide-react";

interface MenuAgentCreationPageProps {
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

export default function MenuAgentCreationPage({
  onBack,
  onSave,
}: MenuAgentCreationPageProps) {
  const [agentData, setAgentData] = useState({
    name: "",
    title: "",
    gender: "",
    welcomeMessage: "",
    startingPopupFAQs: [
      { id: 1, question: "", answer: "" },
    ] as FAQ[],
    image: null as File | null,
  });

  const [imagePreview, setImagePreview] = useState<
    string | null
  >(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isInternal, setIsInternal] = useState(false);

  const characterLimits = {
    name: 50,
    title: 100,
    welcomeMessage: 750,
    faqQuestion: 200,
    faqAnswer: 500,
  };

  // Required fields for menu agent - only basic fields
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
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          image: "Image size must be less than 5MB",
        }));
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          image: "Please select a valid image file",
        }));
        return;
      }

      setAgentData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Clear image error
      if (errors.image) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.image;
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
                  Create Menu Agent
                </h1>
                <p className="text-brand-neutral">
                  Configure your AI agent for menu-based interactions
                </p>
              </div>

              <Badge
                variant="outline"
                className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800"
              >
                <Menu className="w-3 h-3 mr-1" />
                Menu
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
                        onChange={handleImageUpload}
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
                    placeholder="Hello! Welcome to our service. How can I assist you today?"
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
                  
                  <div className="flex items-start gap-3 mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-blue-800">
                      You've almost finished! Click <strong>"Finish"</strong> to complete your agent setup and start designing your menu.
                    </p>
                  </div>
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
                      Add FAQ set for common questions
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
                          handleFAQChange(
                            faq.id,
                            "answer",
                            e.target.value,
                          )
                        }
                        className="min-h-[80px] border border-border"
                        placeholder="We offer a 30-day return policy for all unused items..."
                      />
                      <div className="text-xs text-brand-neutral mt-1 text-right">
                        {getFAQCharacterCount(
                          faq.answer,
                          "answer",
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Internal Persona Configuration */}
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
                      Configure if this agent is for internal enterprise consultation
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Information Box */}
                <Card className="border border-brand-primary/20 bg-gradient-to-br from-brand-primary/5 to-brand-primary/10">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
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