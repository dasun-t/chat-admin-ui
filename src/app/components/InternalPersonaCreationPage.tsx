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
import {
  ArrowLeft,
  Save,
  AlertCircle,
  Lock,
  User,
  Building2,
  MessageSquare,
  Info,
} from "lucide-react";
import type { PersonaSubType } from "../types/internal-persona";

interface InternalPersonaCreationPageProps {
  onBack: () => void;
  onSave: (personaData: any) => void;
}

interface FormErrors {
  [key: string]: string;
}

export default function InternalPersonaCreationPage({
  onBack,
  onSave,
}: InternalPersonaCreationPageProps) {
  const [personaData, setPersonaData] = useState({
    name: "",
    subType: "" as PersonaSubType | "",
    description: "",
    expertise: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const characterLimits = {
    name: 50,
    description: 200,
    expertise: 500,
  };

  const requiredFields = ["name", "subType", "description"];

  const handleInputChange = (field: string, value: string) => {
    const limit = characterLimits[field as keyof typeof characterLimits];
    if (limit && value.length > limit) {
      return;
    }

    setPersonaData((prev) => ({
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

  const handleSelectChange = (field: string, value: string) => {
    setPersonaData((prev) => ({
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

  const validateForm = () => {
    const newErrors: FormErrors = {};

    requiredFields.forEach((field) => {
      if (
        !personaData[field as keyof typeof personaData]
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
      // Create internal persona object
      const internalPersona = {
        ...personaData,
        type: "internal" as const,
        isActive: true,
        enterpriseId: "top-level-enterprise-id", // In real app, get from auth
      };
      await onSave(internalPersona);
    } catch (error) {
      console.error("Error saving internal persona:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCharacterCount = (field: string) => {
    const value = (personaData[field as keyof typeof personaData] as string) || "";
    const limit = characterLimits[field as keyof typeof characterLimits];
    return `${value.length}${limit ? `/${limit}` : ""}`;
  };

  const ErrorMessage = ({ message }: { message: string }) => (
    <div className="flex items-center gap-1 text-sm text-destructive mt-1">
      <AlertCircle className="w-3 h-3" />
      <span>{message}</span>
    </div>
  );

  const subTypeOptions = [
    {
      value: "manual",
      label: "AI Expert",
      description: "AI-powered persona with custom knowledge",
    },
    {
      value: "menu",
      label: "Menu-Based",
      description: "Structured conversation flows",
    },
    {
      value: "web",
      label: "Web-Scraped",
      description: "Automatically updated from web sources",
    },
    {
      value: "knowledge",
      label: "Knowledge Base",
      description: "Document-based knowledge persona",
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
                  Create Internal Persona
                </h1>
                <p className="text-brand-neutral">
                  Set up an internal expert persona for head office consultation
                </p>
              </div>

              <Badge
                variant="outline"
                className="bg-brand-primary/10 text-brand-primary border-brand-primary/20"
              >
                <Lock className="w-3 h-3 mr-1" />
                Internal
              </Badge>
            </div>
          </div>

          <div className="space-y-8 max-w-4xl">
            {/* Info Banner */}
            <Card className="border-2 border-brand-primary/20 bg-brand-primary/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Info className="w-4 h-4 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-brand-neutral-dark mb-1">
                      Internal Personas for Enterprise Hierarchy
                    </h4>
                    <p className="text-sm text-brand-neutral leading-relaxed">
                      Internal personas are only available to top-level enterprises and can be consulted by agents 
                      in child enterprises during customer conversations. These personas represent head office expertise 
                      like loan policies, compliance, or company guidelines.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Persona Identity */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <User className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-brand-neutral-dark">
                      Persona Identity
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      Basic information about the internal expert
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Name */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="persona-name">
                      Persona Name
                    </Label>
                    <span className="text-destructive">*</span>
                    <span className="text-xs text-brand-neutral ml-auto">
                      {getCharacterCount("name")}
                    </span>
                  </div>
                  <Input
                    id="persona-name"
                    placeholder="e.g., Loan Policy Expert, Compliance Officer"
                    value={personaData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className={`bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 ${
                      errors.name ? "border-destructive" : ""
                    }`}
                  />
                  {errors.name && <ErrorMessage message={errors.name} />}
                </div>

                {/* Persona Type */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="persona-subType">
                      Persona Type
                    </Label>
                    <span className="text-destructive">*</span>
                  </div>
                  <Select
                    value={personaData.subType}
                    onValueChange={(value) => handleSelectChange("subType", value)}
                  >
                    <SelectTrigger
                      className={`bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 ${
                        errors.subType ? "border-destructive" : ""
                      }`}
                    >
                      <SelectValue placeholder="Select persona type" />
                    </SelectTrigger>
                    <SelectContent>
                      {subTypeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{option.label}</span>
                            <span className="text-xs text-brand-neutral">
                              {option.description}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.subType && <ErrorMessage message={errors.subType} />}
                </div>

                {/* Description */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="persona-description">
                      Description
                    </Label>
                    <span className="text-destructive">*</span>
                    <span className="text-xs text-brand-neutral ml-auto">
                      {getCharacterCount("description")}
                    </span>
                  </div>
                  <Textarea
                    id="persona-description"
                    placeholder="Brief description of this persona's role and expertise..."
                    value={personaData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={3}
                    className={`bg-background border-border/50 hover:border-brand-primary/30 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 resize-none ${
                      errors.description ? "border-destructive" : ""
                    }`}
                  />
                  {errors.description && <ErrorMessage message={errors.description} />}
                </div>
              </CardContent>
            </Card>

            {/* Expertise & Knowledge */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-brand-neutral-dark">
                      Expertise & Knowledge
                    </CardTitle>
                    <p className="text-sm text-brand-neutral mt-1">
                      Define the persona's areas of expertise (optional)
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="persona-expertise">
                      Areas of Expertise
                    </Label>
                    <span className="text-xs text-brand-neutral ml-auto">
                      {getCharacterCount("expertise")}
                    </span>
                  </div>
                  <Textarea
                    id="persona-expertise"
                    placeholder="e.g., Loan policies, interest rates, eligibility criteria, documentation requirements..."
                    value={personaData.expertise}
                    onChange={(e) => handleInputChange("expertise", e.target.value)}
                    rows={6}
                    className="bg-background border-border/50 hover:border-brand-primary/30 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 resize-none"
                  />
                  <p className="text-xs text-brand-neutral mt-2">
                    Describe the specific knowledge areas this persona can help with. This helps agents 
                    understand when to consult this persona.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 pb-8 sticky bottom-0 bg-background border-t border-border mt-8">
              <Button
                variant="outline"
                onClick={onBack}
                className="border-border hover:border-brand-primary/30 h-11 px-6"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSubmitting}
                className="bg-brand-primary hover:bg-brand-primary-hover text-white h-11 px-8 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSubmitting ? "Creating..." : "Create Internal Persona"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
