import React, { useState } from "react";
import {
  CheckCircle,
  Search,
  Filter,
  FileText,
  Image,
  Video,
  File,
} from "lucide-react";
import {
  Card,
  CardContent,
} from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { Template, CampaignData } from "./CreateCampaignPage";
import { templates } from "./templates";

interface SelectTemplateStepProps {
  campaignData: CampaignData;
  setCampaignData: React.Dispatch<React.SetStateAction<CampaignData>>;
}

export function SelectTemplateStep({
  campaignData,
  setCampaignData,
}: SelectTemplateStepProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");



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
}