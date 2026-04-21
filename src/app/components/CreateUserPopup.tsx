/*
 *
 *
 * (C) Copyright 2010-2025 year hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.

 * These materials are unpublished, proprietary, confidential source code of hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE   SECRET of hSenid Mobile Solutions (Pvt) Limited.

 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual property rights in these materials.
 *
 *
 */

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Skeleton } from "./ui/skeleton";
import {
  User,
  Mail,
  Shield,
  Building2,
  ChevronLeft,
  UserPlus,
  Info,
  FileText,
  Tags,
  AlertCircle,
} from "lucide-react";

interface InquiryType {
  form_id: string;
  form_name: string;
}

interface CategoryType {
  field: string;
  values: string[];
}

// Mock data for demo purposes
const mockEnterprises = [
  { enterprise_id: "ent-001", enterprise_name: "Mamaearth Customer Care", permissions: ["CHAT_ACCESS", "CUSTOMER_DATA", "ANALYTICS"] },
  { enterprise_id: "ent-002", enterprise_name: "TechCorp Solutions", permissions: ["CHAT_ACCESS", "CUSTOMER_DATA", "USER_MANAGEMENT", "ANALYTICS"] },
  { enterprise_id: "ent-003", enterprise_name: "HealthFirst Medical", permissions: ["CHAT_ACCESS", "CUSTOMER_DATA"] },
];

const CreateUserPopup = ({
  onClose,
}: {
  onClose: (noti: string | undefined, variant: any) => void;
}) => {
  // Mock current user email for demo
  const currentUserEmail = "admin@example.com";

  const [currentPage, setCurrentPage] = useState<"userInfo" | "permissions">(
    "userInfo"
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "AGENT",
    enterprises: [] as string[],
    permissions: {} as Record<string, string[]>,
    inquiryPermissions: {} as Record<string, string[]>,
    categoryPermissions: {} as Record<string, Record<string, string[]>>,
    umbrellaOrgId: "",
  });

  const [selectedEnterprise, setSelectedEnterprise] = useState("");
  const [isUserAdded, setIsUserAdded] = useState(false);

  const [enterpriseInquiryTypes, setEnterpriseInquiryTypes] = useState<
    Record<string, InquiryType[]>
  >({});
  const [isLoadingInquiryTypes, setIsLoadingInquiryTypes] = useState<
    Record<string, boolean>
  >({});
  const [isLoadingCategoryFields, setIsLoadingCategoryFields] = useState<
    Record<string, boolean>
  >({});

  const [enterpriseCategoryFields, setEnterpriseCategoryFields] = useState<
    Record<string, CategoryType[]>
  >({});

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    enterprises: "",
    permissions: "",
  });

  // Use mock data instead of API calls
  const userEnterprises = mockEnterprises;

  const availablePermissions = mockEnterprises[0]?.permissions || [];

  useEffect(() => {
    if (formData.role === "ADMIN") {
      const allEnterpriseIds = userEnterprises.map(
        (ent: any) => ent.enterprise_id
      );
      const allPermissions = {} as Record<string, string[]>;

      allEnterpriseIds.forEach((id: string) => {
        allPermissions[id] = [...availablePermissions];
      });

      setFormData((prevData) => ({
        ...prevData,
        permissions: allPermissions,
        enterprises: allEnterpriseIds,
      }));
    }
  }, [formData.role, userEnterprises]);

  useEffect(() => {
    if (userEnterprises.length > 0 && !selectedEnterprise) {
      setSelectedEnterprise(userEnterprises[0]?.enterprise_id || "");
    }
  }, [userEnterprises]);

  useEffect(() => {
    if (selectedEnterprise && isUserAdded) {
      if (!enterpriseInquiryTypes[selectedEnterprise]) {
        fetchInquiryTypesForEnterprise(selectedEnterprise);
      }
      if (!enterpriseCategoryFields[selectedEnterprise]) {
        fetchCategoryFieldsForEnterprise(selectedEnterprise);
      }
    }
  }, [selectedEnterprise, isUserAdded]);

  // Mock fetch functions - in production these would call APIs
  const fetchInquiryTypesForEnterprise = async (enterpriseId: string) => {
    // Mock implementation - no API call needed for demo
    setEnterpriseInquiryTypes((prev) => ({
      ...prev,
      [enterpriseId]: [],
    }));
  };

  const fetchCategoryFieldsForEnterprise = async (enterpriseId: string) => {
    // Mock implementation - no API call needed for demo
    setEnterpriseCategoryFields((prev) => ({
      ...prev,
      [enterpriseId]: [],
    }));
  };

  const validateUserInfoForm = () => {
    let isValid = true;
    const newErrors = {
      ...errors,
      firstName: "",
      lastName: "",
      email: "",
    };

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
      isValid = false;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const validatePermissionForm = () => {
    let isValid = true;
    const newErrors = {
      ...errors,
      enterprises: "",
      permissions: "",
    };

    if (formData.enterprises.length === 0) {
      newErrors.enterprises = "At least one enterprise must be selected.";
      isValid = false;
    }

    let hasPermissions = true;
    formData.enterprises.forEach((enterpriseId) => {
      if (
        !formData.permissions[enterpriseId] ||
        formData.permissions[enterpriseId].length === 0
      ) {
        hasPermissions = false;
      }
    });

    if (!hasPermissions) {
      newErrors.permissions =
        "At least one permission must be selected for each enterprise.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleEnterpriseToggle = () => {
    if (!selectedEnterprise) return;

    if (isUserAdded) {
      setFormData((prevData) => ({
        ...prevData,
        enterprises: prevData.enterprises.filter(
          (id) => id !== selectedEnterprise
        ),
        permissions: Object.fromEntries(
          Object.entries(prevData.permissions).filter(
            ([key]) => key !== selectedEnterprise
          )
        ),
        inquiryPermissions: Object.fromEntries(
          Object.entries(prevData.inquiryPermissions || {}).filter(
            ([key]) => key !== selectedEnterprise
          )
        ),
      }));
      setIsUserAdded(false);
    } else {
      setFormData((prevData) => ({
        ...prevData,
        enterprises: [...prevData.enterprises, selectedEnterprise],
        permissions: {
          ...prevData.permissions,
          [selectedEnterprise]: [],
        },
        inquiryPermissions: {
          ...prevData.inquiryPermissions,
          [selectedEnterprise]: [],
        },
      }));
      setIsUserAdded(true);
      setErrors({
        ...errors,
        enterprises: "",
      });

      // Mock data - in production would fetch from API
      if (!enterpriseInquiryTypes[selectedEnterprise]) {
        setEnterpriseInquiryTypes((prev) => ({
          ...prev,
          [selectedEnterprise]: [],
        }));
      }

      if (!enterpriseCategoryFields[selectedEnterprise]) {
        setEnterpriseCategoryFields((prev) => ({
          ...prev,
          [selectedEnterprise]: [],
        }));
      }
    }
  };

  const isPermissionSelected = (permission: string) => {
    return (
      formData.permissions[selectedEnterprise]?.includes(permission) || false
    );
  };

  const isCategoryValueSelected = (field: string, value: string) => {
    return (
      formData.categoryPermissions[selectedEnterprise]?.[field]?.includes(
        value
      ) || false
    );
  };

  const isInquiryPermissionSelected = (formId: string) => {
    return (
      formData.inquiryPermissions[selectedEnterprise]?.includes(formId) ||
      false
    );
  };

  const handlePermissionChange = (permission: string) => {
    const currentPermissions =
      formData.permissions[selectedEnterprise] || [];
    const updatedPermissions = currentPermissions.includes(permission)
      ? currentPermissions.filter((p) => p !== permission)
      : [...currentPermissions, permission];

    setFormData((prevData) => ({
      ...prevData,
      permissions: {
        ...prevData.permissions,
        [selectedEnterprise]: updatedPermissions,
      },
    }));
  };

  const handleInquiryPermissionChange = (inquiryType: InquiryType) => {
    if (!selectedEnterprise) return;

    setFormData((prevData) => {
      const enterpriseInquiryPermissions =
        prevData.inquiryPermissions[selectedEnterprise] || [];

      const formIdExists = enterpriseInquiryPermissions.includes(
        inquiryType.form_id
      );

      const updatedInquiryPermissions = formIdExists
        ? enterpriseInquiryPermissions.filter((p) => p !== inquiryType.form_id)
        : [...enterpriseInquiryPermissions, inquiryType.form_id];

      return {
        ...prevData,
        inquiryPermissions: {
          ...prevData.inquiryPermissions,
          [selectedEnterprise]: updatedInquiryPermissions,
        },
      };
    });
  };

  const handleRoleChange = (value: string) => {
    const newRole = value;

    if (newRole === "ADMIN") {
      const allEnterpriseIds = userEnterprises.map(
        (ent: any) => ent.enterprise_id
      );
      const allPermissions = {} as Record<string, string[]>;

      allEnterpriseIds.forEach((id: string) => {
        allPermissions[id] = [...availablePermissions];
      });

      setFormData((prevData) => ({
        ...prevData,
        role: newRole,
        permissions: allPermissions,
        enterprises: allEnterpriseIds,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        role: newRole,
        enterprises: [],
        permissions: {},
        inquiryPermissions: {},
      }));
    }
  };

  const handleUserInfoNext = async () => {
    if (!validateUserInfoForm()) return;

    // Mock email check - in production this would call an API
    // For demo purposes, we'll just proceed
    if (formData.role === "ADMIN") {
      handleSubmit();
    } else {
      setCurrentPage("permissions");
    }
  };

  const handleBackToUserInfo = () => {
    setCurrentPage("userInfo");
  };

  const handleCategoryValueChange = (field: string, value: string) => {
    if (!selectedEnterprise) return;

    setFormData((prevData) => {
      const enterpriseCategoryPermissions =
        prevData.categoryPermissions[selectedEnterprise] || {};
      const fieldValues = enterpriseCategoryPermissions[field] || [];

      const updatedValues = fieldValues.includes(value)
        ? fieldValues.filter((v) => v !== value)
        : [...fieldValues, value];

      return {
        ...prevData,
        categoryPermissions: {
          ...prevData.categoryPermissions,
          [selectedEnterprise]: {
            ...enterpriseCategoryPermissions,
            [field]: updatedValues,
          },
        },
      };
    });
  };

  const handleSelectAllCategoryValues = (field: string) => {
    if (!selectedEnterprise) return;

    const categoryField = enterpriseCategoryFields[selectedEnterprise]?.find(
      (f) => f.field === field
    );

    if (!categoryField) return;

    setFormData((prevData) => {
      const currentValues =
        prevData.categoryPermissions[selectedEnterprise]?.[field] || [];
      const allSelected = categoryField.values.length === currentValues.length;

      return {
        ...prevData,
        categoryPermissions: {
          ...prevData.categoryPermissions,
          [selectedEnterprise]: {
            ...prevData.categoryPermissions[selectedEnterprise],
            [field]: allSelected ? [] : [...categoryField.values],
          },
        },
      };
    });
  };

  const transformCategoryPermissionsForAPI = (
    categoryPermissions: Record<string, Record<string, string[]>>
  ) => {
    const transformed: Record<string, CategoryType[]> = {};

    Object.keys(categoryPermissions).forEach((enterpriseId) => {
      transformed[enterpriseId] = [];

      if (categoryPermissions[enterpriseId]) {
        Object.keys(categoryPermissions[enterpriseId]).forEach((field) => {
          transformed[enterpriseId].push({
            field: field,
            values: categoryPermissions[enterpriseId][field] || [],
          });
        });
      }
    });

    return transformed;
  };

  const handleSubmit = async () => {
    if (formData.role === "AGENT" && currentPage === "permissions") {
      if (!validatePermissionForm()) return;
    }

    const preparedCategoryPermissions = transformCategoryPermissionsForAPI(
      formData.categoryPermissions
    );

    const allowedEnterprises = formData.enterprises.map((enterpriseId) => ({
      enterprise_id: enterpriseId,
      permissions: formData.permissions[enterpriseId] || [],
      inquiry_permissions:
        formData.inquiryPermissions[enterpriseId] || [],
      category_permissions: preparedCategoryPermissions[enterpriseId] || [],
    }));

    console.log("Creating user with data:", {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      role: formData.role,
      allowedEnterprises: allowedEnterprises,
    });

    // Mock API call - in production this would create the user
    // Simulating success
    setTimeout(() => {
      onClose("Successfully created the user.", "success");
    }, 500);
  };

  const getSelectedValuesCount = (field: string) => {
    return (
      formData.categoryPermissions[selectedEnterprise]?.[field]?.length || 0
    );
  };

  const getTotalValuesCount = (field: string) => {
    const categoryField = enterpriseCategoryFields[selectedEnterprise]?.find(
      (f) => f.field === field
    );
    return categoryField?.values.length || 0;
  };

  const areAllValuesSelected = (field: string) => {
    const totalCount = getTotalValuesCount(field);
    const selectedCount = getSelectedValuesCount(field);
    return totalCount > 0 && selectedCount === totalCount;
  };

  const renderUserInfoPage = () => (
    <div className="space-y-6">
      {/* Form Fields */}
      <div className="space-y-4">
        {/* First Name */}
        <div className="space-y-2">
          <Label htmlFor="firstName" className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            First Name
          </Label>
          <Input
            id="firstName"
            type="text"
            className="bg-input-background border-border"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            onBlur={() =>
              setFormData({
                ...formData,
                firstName: formData.firstName.trim(),
              })
            }
            placeholder="Enter first name"
          />
          {errors.firstName && (
            <p className="text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {errors.firstName}
            </p>
          )}
        </div>

        {/* Last Name */}
        <div className="space-y-2">
          <Label htmlFor="lastName" className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            Last Name
          </Label>
          <Input
            id="lastName"
            type="text"
            className="bg-input-background border-border"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
            onBlur={() =>
              setFormData({
                ...formData,
                lastName: formData.lastName.trim(),
              })
            }
            placeholder="Enter last name"
          />
          {errors.lastName && (
            <p className="text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {errors.lastName}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            className="bg-input-background border-border"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            onBlur={() =>
              setFormData({
                ...formData,
                email: formData.email.trim(),
              })
            }
            placeholder="Enter email address"
          />
          {errors.email && (
            <p className="text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Role */}
        <div className="space-y-2">
          <Label htmlFor="role" className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-muted-foreground" />
            Role
          </Label>
          <Select value={formData.role} onValueChange={handleRoleChange}>
            <SelectTrigger className="bg-input-background border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="AGENT">AGENT</SelectItem>
              <SelectItem value="ADMIN">ADMIN</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Admin Role Info */}
      {formData.role === "ADMIN" && (
        <Alert className="bg-accent/10 border-accent">
          <Info className="h-4 w-4 text-accent" />
          <AlertDescription className="text-accent-foreground">
            <strong>Admin Role Selected:</strong> Admin users automatically
            have access to all enterprises and all permissions.
          </AlertDescription>
        </Alert>
      )}

      {/* Password Note */}
      <Alert className="bg-muted border-border">
        <Info className="h-4 w-4 text-muted-foreground" />
        <AlertDescription className="text-muted-foreground">
          <strong>Note:</strong> The user will be created with temp password{" "}
          <code className="bg-background px-1 rounded">Test123#</code>. They
          will be asked to change the password upon their first login.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderPermissionsPage = () => (
    <div className="space-y-6">
      {/* Enterprise Selection */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Enterprise Selection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="enterprise">Select Enterprise</Label>
            <Select
              value={selectedEnterprise}
              onValueChange={(value) => {
                setSelectedEnterprise(value);
                setIsUserAdded(formData.enterprises.includes(value));
              }}
            >
              <SelectTrigger className="bg-input-background border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {userEnterprises.map((enterprise: any) => (
                  <SelectItem
                    key={enterprise.enterprise_id}
                    value={enterprise.enterprise_id}
                  >
                    {enterprise.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
            <Label
              htmlFor="add-enterprise"
              className="flex-1 cursor-pointer"
            >
              Add this enterprise to user
            </Label>
            <Switch
              id="add-enterprise"
              checked={isUserAdded}
              onCheckedChange={handleEnterpriseToggle}
            />
          </div>

          {errors.enterprises && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{errors.enterprises}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Permissions Sections */}
      {isUserAdded && selectedEnterprise && (
        <div className="space-y-4">
          {/* General and Inquiry Permissions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* General Permissions */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  General Permissions
                  <Badge variant="secondary" className="ml-auto">
                    {formData.permissions[selectedEnterprise]?.length || 0}/
                    {availablePermissions.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[200px] pr-4">
                  <div className="space-y-3">
                    {availablePermissions.map((permission: string) => (
                      <div
                        key={permission}
                        className="flex items-center justify-between p-2 rounded-md hover:bg-muted transition-colors"
                      >
                        <Label
                          htmlFor={`perm-${permission}`}
                          className="flex-1 cursor-pointer"
                        >
                          {permission}
                        </Label>
                        <Switch
                          id={`perm-${permission}`}
                          checked={isPermissionSelected(permission)}
                          onCheckedChange={() =>
                            handlePermissionChange(permission)
                          }
                        />
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                {(!formData.permissions[selectedEnterprise] ||
                  formData.permissions[selectedEnterprise].length === 0) && (
                  <Alert variant="destructive" className="mt-3">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      At least one general permission must be selected.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Inquiry Permissions */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  Inquiry Permissions
                  <Badge variant="secondary" className="ml-auto">
                    {formData.inquiryPermissions[selectedEnterprise]
                      ?.length || 0}
                    /
                    {enterpriseInquiryTypes[selectedEnterprise]?.length ||
                      0}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[200px] pr-4">
                  {isLoadingInquiryTypes[selectedEnterprise] ? (
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))}
                    </div>
                  ) : enterpriseInquiryTypes[selectedEnterprise]?.length >
                    0 ? (
                    <div className="space-y-3">
                      {enterpriseInquiryTypes[selectedEnterprise].map(
                        (inquiryType) => (
                          <div
                            key={inquiryType.form_id}
                            className="flex items-center justify-between p-2 rounded-md hover:bg-muted transition-colors"
                          >
                            <Label
                              htmlFor={`inq-${inquiryType.form_id}`}
                              className="flex-1 cursor-pointer"
                            >
                              {inquiryType.form_name}
                            </Label>
                            <Switch
                              id={`inq-${inquiryType.form_id}`}
                              checked={isInquiryPermissionSelected(
                                inquiryType.form_id
                              )}
                              onCheckedChange={() =>
                                handleInquiryPermissionChange(inquiryType)
                              }
                            />
                          </div>
                        )
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-8">
                      <FileText className="h-8 w-8 mb-2 opacity-50" />
                      <p>No inquiry types available</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Category Permissions */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Tags className="h-5 w-5 text-primary" />
                Categorisation Permissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingCategoryFields[selectedEnterprise] ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[1, 2].map((i) => (
                    <Skeleton key={i} className="h-[200px] w-full" />
                  ))}
                </div>
              ) : enterpriseCategoryFields[selectedEnterprise]?.length >
                0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {enterpriseCategoryFields[selectedEnterprise].map(
                    (categoryField) => (
                      <Card
                        key={categoryField.field}
                        className="border-border bg-muted/30"
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2">
                              {categoryField.field}
                              <Badge variant="outline">
                                {getSelectedValuesCount(categoryField.field)}/
                                {getTotalValuesCount(categoryField.field)}
                              </Badge>
                            </CardTitle>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                handleSelectAllCategoryValues(
                                  categoryField.field
                                )
                              }
                              className="h-7 px-2"
                            >
                              {areAllValuesSelected(categoryField.field)
                                ? "Deselect All"
                                : "Select All"}
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ScrollArea className="h-[180px] pr-4">
                            {categoryField.values.length > 0 ? (
                              <div className="space-y-2">
                                {categoryField.values.map((value) => (
                                  <div
                                    key={`${categoryField.field}-${value}`}
                                    className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors"
                                  >
                                    <Checkbox
                                      id={`cat-${categoryField.field}-${value}`}
                                      checked={isCategoryValueSelected(
                                        categoryField.field,
                                        value
                                      )}
                                      onCheckedChange={() =>
                                        handleCategoryValueChange(
                                          categoryField.field,
                                          value
                                        )
                                      }
                                    />
                                    <Label
                                      htmlFor={`cat-${categoryField.field}-${value}`}
                                      className="flex-1 cursor-pointer truncate"
                                      title={value}
                                    >
                                      {value}
                                    </Label>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-8">
                                <Tags className="h-8 w-8 mb-2 opacity-50" />
                                <p>No values available</p>
                              </div>
                            )}
                          </ScrollArea>
                        </CardContent>
                      </Card>
                    )
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-muted-foreground py-12">
                  <Tags className="h-12 w-12 mb-3 opacity-50" />
                  <p>No categorisation fields available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );

  return (
    <Dialog open={true} onOpenChange={() => onClose("", "")}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 gap-0">
        {/* Header */}
        <DialogHeader className="bg-primary px-6 py-4 rounded-t-lg">
          <DialogTitle className="flex items-center gap-3 text-primary-foreground">
            <UserPlus className="h-5 w-5" />
            {currentPage === "userInfo"
              ? "Create a User"
              : "Assign User Permissions"}
          </DialogTitle>
          {/* Step Indicator */}
          <div className="flex items-center gap-2 mt-2">
            <Badge
              variant={currentPage === "userInfo" ? "secondary" : "outline"}
              className={
                currentPage === "userInfo"
                  ? "bg-primary-foreground text-primary"
                  : "bg-primary/20 text-primary-foreground border-primary-foreground/30"
              }
            >
              1. User Info
            </Badge>
            <div className="h-px w-8 bg-primary-foreground/30" />
            <Badge
              variant={
                currentPage === "permissions" ? "secondary" : "outline"
              }
              className={
                currentPage === "permissions"
                  ? "bg-primary-foreground text-primary"
                  : "bg-primary/20 text-primary-foreground border-primary-foreground/30"
              }
            >
              2. Permissions
            </Badge>
          </div>
        </DialogHeader>

        {/* Content */}
        <ScrollArea className="flex-1 px-6 py-6">
          {currentPage === "userInfo"
            ? renderUserInfoPage()
            : renderPermissionsPage()}
        </ScrollArea>

        {/* Footer */}
        <DialogFooter className="px-6 py-4 border-t border-border bg-muted/30">
          <div className="flex gap-3 w-full justify-end">
            {currentPage === "permissions" && (
              <Button
                variant="outline"
                onClick={handleBackToUserInfo}
                className="gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}

            {currentPage === "userInfo" && (
              <>
                <Button variant="outline" onClick={() => onClose("", "")}>
                  Cancel
                </Button>
                <Button
                  onClick={handleUserInfoNext}
                  className="bg-primary hover:bg-primary-dark text-primary-foreground"
                >
                  {formData.role === "ADMIN"
                    ? "Create User"
                    : "Next: Assign Permissions"}
                </Button>
              </>
            )}

            {currentPage === "permissions" && (
              <Button
                onClick={handleSubmit}
                className="bg-primary hover:bg-primary-dark text-primary-foreground"
              >
                Create User
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserPopup;
