import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Upload, Building2 } from "lucide-react";
import { useEnterprises } from "./EnterprisesContext";
import networkDiagram from 'figma:asset/de0c979cdd6cdf6c3480de69f9bd610eb13c1f35.png';

interface CreateEnterprisePageProps {
  onBack: () => void;
  onSave: (enterpriseData: any) => void;
}

export default function CreateEnterprisePage({
  onBack,
  onSave,
}: CreateEnterprisePageProps) {
  const { addEnterprise } = useEnterprises();
  const [formData, setFormData] = useState({
    name: "",
    contactNumber: "",
    websiteLink: "",
    customerCount: "",
    logo: null as File | null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const customerCountOptions = [
    { value: "0-250", label: "0-250" },
    { value: "250-500", label: "250-500" },
    { value: "500-1000", label: "500-1000" },
    { value: "1000+", label: "1000+" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, logo: file }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Enterprise name is required";
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    }

    if (!formData.websiteLink.trim()) {
      newErrors.websiteLink = "Website link is required";
    } else if (!formData.websiteLink.match(/^https?:\/\/.+/)) {
      newErrors.websiteLink = "Please enter a valid website URL";
    }

    if (!formData.customerCount) {
      newErrors.customerCount = "Customer count is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1000));

      const enterpriseData = {
        name: formData.name.trim(),
        contactNumber: formData.contactNumber.trim(),
        websiteLink: formData.websiteLink.trim(),
        customerCount: formData.customerCount,
        status: 'active' as const,
      };

      const newEnterprise = addEnterprise(enterpriseData);
      onSave(newEnterprise);
    } catch (error) {
      console.error("Error creating enterprise:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-full flex">
      {/* Left Side - Network Diagram */}
      <div className="flex-1 bg-gradient-to-br from-brand-secondary to-brand-primary/5 flex items-center justify-center p-8">
        <div className="max-w-md">
          <img
            src={networkDiagram}
            alt="Enterprise Network"
            className="w-full h-auto max-w-sm mx-auto mb-6"
          />
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-brand-neutral-dark mb-3">
              Connect Your Enterprise
            </h2>
            <p className="text-brand-neutral">
              Build a powerful customer support network that connects your team 
              with customers across multiple channels seamlessly.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 p-8 flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={onBack}
              className="p-0 h-auto mb-4 text-brand-neutral hover:text-brand-primary"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Enterprises
            </Button>
            <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
              Create New Enterprise
            </h1>
            <p className="text-brand-neutral">
              Fill in the details to set up your new enterprise.
            </p>
          </div>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 size={20} className="text-brand-primary" />
                Enterprise Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Enterprise Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Enterprise Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter enterprise name"
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name}</p>
                  )}
                </div>

                {/* Contact Number */}
                <div className="space-y-2">
                  <Label htmlFor="contactNumber">
                    Contact Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contactNumber"
                    value={formData.contactNumber}
                    onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                    placeholder="Enter contact number"
                    className={errors.contactNumber ? "border-destructive" : ""}
                  />
                  {errors.contactNumber && (
                    <p className="text-sm text-destructive">{errors.contactNumber}</p>
                  )}
                </div>

                {/* Website Link */}
                <div className="space-y-2">
                  <Label htmlFor="websiteLink">
                    Website Link <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="websiteLink"
                    value={formData.websiteLink}
                    onChange={(e) => handleInputChange("websiteLink", e.target.value)}
                    placeholder="https://example.com"
                    className={errors.websiteLink ? "border-destructive" : ""}
                  />
                  {errors.websiteLink && (
                    <p className="text-sm text-destructive">{errors.websiteLink}</p>
                  )}
                </div>

                {/* Customer Count */}
                <div className="space-y-2">
                  <Label htmlFor="customerCount">
                    Potential Website Customer Count/Month <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.customerCount}
                    onValueChange={(value) => handleInputChange("customerCount", value)}
                  >
                    <SelectTrigger className={errors.customerCount ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select customer count range" />
                    </SelectTrigger>
                    <SelectContent>
                      {customerCountOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.customerCount && (
                    <p className="text-sm text-destructive">{errors.customerCount}</p>
                  )}
                </div>

                {/* Enterprise Logo */}
                <div className="space-y-2">
                  <Label>Enterprise Logo (Optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-brand-primary/50 transition-colors">
                    <Upload size={24} className="mx-auto text-brand-neutral mb-2" />
                    <p className="text-sm text-brand-neutral mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-brand-neutral-light">
                      PNG, JPG up to 5MB
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  {formData.logo && (
                    <p className="text-sm text-brand-primary">
                      File selected: {formData.logo.name}
                    </p>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onBack}
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Creating..." : "Create Enterprise"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}