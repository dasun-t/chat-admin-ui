import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { Edit3, Save, X, Trash2, Building2, Phone, Globe, Users, Calendar } from "lucide-react";
import { Enterprise } from "./EnterprisesContext";

interface EnterpriseDetailsTabProps {
  enterprise: Enterprise;
  onUpdate: (updates: Partial<Enterprise>) => void;
  onDelete: () => void;
}

export default function EnterpriseDetailsTab({
  enterprise,
  onUpdate,
  onDelete,
}: EnterpriseDetailsTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: enterprise.name,
    contactNumber: enterprise.contactNumber,
    websiteLink: enterprise.websiteLink,
    customerCount: enterprise.customerCount,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const handleEdit = () => {
    setIsEditing(true);
    setFormData({
      name: enterprise.name,
      contactNumber: enterprise.contactNumber,
      websiteLink: enterprise.websiteLink,
      customerCount: enterprise.customerCount,
    });
    setErrors({});
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: enterprise.name,
      contactNumber: enterprise.contactNumber,
      websiteLink: enterprise.websiteLink,
      customerCount: enterprise.customerCount,
    });
    setErrors({});
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    onUpdate({
      name: formData.name.trim(),
      contactNumber: formData.contactNumber.trim(),
      websiteLink: formData.websiteLink.trim(),
      customerCount: formData.customerCount,
    });

    setIsEditing(false);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Status and Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge
            variant={enterprise.status === 'active' ? 'default' : 'secondary'}
            className={enterprise.status === 'active' ? 'bg-green-100 text-green-800 hover:bg-green-100' : ''}
          >
            {enterprise.status === 'active' ? 'Active' : 'Inactive'}
          </Badge>
          <span className="text-sm text-muted-foreground">
            Created on {formatDate(enterprise.createdAt)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleEdit}
                className="flex items-center gap-2"
              >
                <Edit3 size={16} />
                Edit Details
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 size={16} />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Enterprise</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete "{enterprise.name}"? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={onDelete}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Delete Enterprise
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
                className="flex items-center gap-2"
              >
                <X size={16} />
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                className="flex items-center gap-2"
              >
                <Save size={16} />
                Save Changes
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Enterprise Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 size={20} className="text-brand-primary" />
            Enterprise Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isEditing ? (
            // Edit Mode
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Enterprise Name */}
                <div className="space-y-2">
                  <Label htmlFor="edit-name">
                    Enterprise Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="edit-name"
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
                  <Label htmlFor="edit-contact">
                    Contact Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="edit-contact"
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
                  <Label htmlFor="edit-website">
                    Website Link <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="edit-website"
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
                  <Label>
                    Customer Count/Month <span className="text-destructive">*</span>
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
              </div>
            </>
          ) : (
            // View Mode
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Enterprise Name */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 size={16} />
                  Enterprise Name
                </div>
                <p className="font-medium text-foreground">{enterprise.name}</p>
              </div>

              {/* Contact Number */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone size={16} />
                  Contact Number
                </div>
                <p className="font-medium text-foreground">{enterprise.contactNumber}</p>
              </div>

              {/* Website Link */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe size={16} />
                  Website Link
                </div>
                <a
                  href={enterprise.websiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand-primary hover:text-brand-primary-dark underline"
                >
                  {enterprise.websiteLink}
                </a>
              </div>

              {/* Customer Count */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users size={16} />
                  Customer Count/Month
                </div>
                <p className="font-medium text-foreground">{enterprise.customerCount}</p>
              </div>

              {/* Created Date */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} />
                  Created Date
                </div>
                <p className="font-medium text-foreground">{formatDate(enterprise.createdAt)}</p>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  Status
                </div>
                <Badge
                  variant={enterprise.status === 'active' ? 'default' : 'secondary'}
                  className={enterprise.status === 'active' ? 'bg-green-100 text-green-800 hover:bg-green-100' : ''}
                >
                  {enterprise.status === 'active' ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}