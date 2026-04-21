import React, { useState } from "react";
import {
  CheckCircle,
  MessageSquare,
  Eye,
  FileText,
  Image,
  Video,
  File,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Template, CampaignData } from "./CreateCampaignPage";
import { templates } from "./templates";

interface ConfigureMessageStepProps {
  campaignData: CampaignData;
  setCampaignData: React.Dispatch<React.SetStateAction<CampaignData>>;
}

export function ConfigureMessageStep({
  campaignData,
  setCampaignData,
}: ConfigureMessageStepProps) {
  const [showActualPreview, setShowActualPreview] = useState(false);
  const [showMoreButtons, setShowMoreButtons] = useState(false);



  const selectedTemplate = templates.find(
    (t) => t.id === campaignData.templateId,
  );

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

  const handleParameterChange = (
    param: string,
    value: string,
  ) => {
    setCampaignData((prev) => ({
      ...prev,
      templateParameters: {
        ...prev.templateParameters,
        [param]: value,
      },
    }));
  };

  // Helper function to replace template parameters
  const replaceParameters = (text: string): string => {
    return text.replace(/\{\{(\w+)\}\}/g, (match, param) => {
      return (
        campaignData.templateParameters[param] ||
        `{{${param}}}`
      );
    });
  };

  if (!selectedTemplate) return null;

  const allParametersFilled =
    selectedTemplate.parameters.every(
      (param) =>
        campaignData.templateParameters[param]?.trim() !== "" &&
        campaignData.templateParameters[param] !== undefined,
    );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Template Parameters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Template Parameters
            </CardTitle>
            <CardDescription>
              Fill in the required parameters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Template Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-brand-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-neutral-dark">
                    {selectedTemplate.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      className={`text-xs capitalize border ${getCategoryColors(selectedTemplate.category)}`}
                    >
                      {selectedTemplate.category}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-xs"
                    >
                      {selectedTemplate.language}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Parameter Form */}
            {selectedTemplate.parameters.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-brand-neutral-dark">
                    Parameters
                  </h4>
                  <Badge
                    variant="outline"
                    className="text-xs"
                  >
                    {
                      selectedTemplate.parameters.filter(
                        (param) =>
                          campaignData.templateParameters[
                            param
                          ]?.trim(),
                      ).length
                    }
                    /{selectedTemplate.parameters.length}{" "}
                    filled
                  </Badge>
                </div>
                {selectedTemplate.parameters.map(
                  (param) => (
                    <div key={param}>
                      <Label
                        htmlFor={param}
                        className="capitalize"
                      >
                        {param.replace(/_/g, " ")} *
                      </Label>
                      <Input
                        id={param}
                        placeholder={`Enter ${param.replace(/_/g, " ")}`}
                        value={
                          campaignData.templateParameters[
                            param
                          ] || ""
                        }
                        onChange={(e) =>
                          handleParameterChange(
                            param,
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  ),
                )}

                {allParametersFilled && (
                  <div className="flex items-center gap-2 text-green-600 bg-green-50 rounded-lg p-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      All parameters filled
                    </span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right Side - Template Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Template Preview
            </CardTitle>
            <CardDescription>
              Preview how your message will appear
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Preview Toggle */}
            <div className="flex items-center justify-between">
              <Label
                htmlFor="actualPreview"
                className="flex items-center gap-2"
              >
                <span>Actual Preview</span>
                <Badge
                  variant="outline"
                  className="text-xs"
                >
                  WhatsApp Style
                </Badge>
              </Label>
              <Switch
                id="actualPreview"
                checked={showActualPreview}
                onCheckedChange={setShowActualPreview}
              />
            </div>

            {/* Preview Content */}
            {showActualPreview ? (
              /* Actual WhatsApp-style Preview */
              <div
                className="bg-[#E5DDD5] rounded-lg p-4 min-h-[400px]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.03'%3E%3Cpath d='M11 18c0 1.657-1.343 3-3 3S5 19.657 5 18s1.343-3 3-3 3 1.343 3 3zm-4.5 0c0 .829.671 1.5 1.5 1.5s1.5-.671 1.5-1.5-.671-1.5-1.5-1.5-1.5.671-1.5 1.5z'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              >
                <div className="max-w-xs mx-auto">
                  {/* WhatsApp Business Message */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    {/* Header */}
                    {selectedTemplate.header && (
                      <div className="border-b border-gray-100">
                        {selectedTemplate.header.type ===
                          "text" &&
                          selectedTemplate.header
                            .content && (
                            <div className="p-3 bg-gray-50">
                              <p className="font-semibold text-sm text-gray-800">
                                {replaceParameters(
                                  selectedTemplate.header
                                    .content,
                                )}
                              </p>
                            </div>
                          )}
                        {selectedTemplate.header.type ===
                          "image" && (
                          <div className="h-40 bg-gray-200 flex items-center justify-center">
                            <Image className="w-8 h-8 text-gray-400" />
                            <span className="ml-2 text-sm text-gray-500">
                              Image
                            </span>
                          </div>
                        )}
                        {selectedTemplate.header.type ===
                          "video" && (
                          <div className="h-40 bg-gray-200 flex items-center justify-center">
                            <Video className="w-8 h-8 text-gray-400" />
                            <span className="ml-2 text-sm text-gray-500">
                              Video
                            </span>
                          </div>
                        )}
                        {selectedTemplate.header.type ===
                          "document" && (
                          <div className="h-20 bg-gray-200 flex items-center justify-center">
                            <File className="w-6 h-6 text-gray-400" />
                            <span className="ml-2 text-sm text-gray-500">
                              Document
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Body */}
                    <div className="p-4">
                      <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                        {replaceParameters(
                          selectedTemplate.body,
                        )}
                      </p>
                    </div>

                    {/* Footer */}
                    {selectedTemplate.footer && (
                      <div className="px-4 pb-3">
                        <p className="text-xs text-gray-500">
                          {replaceParameters(
                            selectedTemplate.footer,
                          )}
                        </p>
                      </div>
                    )}

                    {/* Buttons */}
                    {selectedTemplate.buttons &&
                      selectedTemplate.buttons.length > 0 && (
                        <div className="border-t border-gray-100">
                          {/* Show max 2 buttons in actual preview */}
                          {selectedTemplate.buttons
                            .slice(
                              0,
                              showMoreButtons
                                ? selectedTemplate.buttons
                                    .length
                                : 2,
                            )
                            .map((button, index) => (
                              <button
                                key={index}
                                className="w-full text-left px-4 py-3 text-sm text-[#25D366] hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center justify-center gap-2"
                              >
                                {button.type === "url" && (
                                  <span>🔗</span>
                                )}
                                {button.type === "phone" && (
                                  <span>📞</span>
                                )}
                                {button.type === "quick_reply" && (
                                  <span>💬</span>
                                )}
                                <span className="font-medium">
                                  {replaceParameters(
                                    button.text,
                                  )}
                                </span>
                              </button>
                            ))}

                          {/* Show More Button - only if more than 2 buttons and not showing all */}
                          {selectedTemplate.buttons.length > 2 &&
                            !showMoreButtons && (
                              <button
                                onClick={() =>
                                  setShowMoreButtons(true)
                                }
                                className="w-full text-left px-4 py-3 text-sm text-[#25D366] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                              >
                                <span>📋</span>
                                <span className="font-medium">
                                  Show more options (
                                  {selectedTemplate.buttons.length - 2})
                                </span>
                              </button>
                            )}

                          {/* Show Less Button - only if showing all and more than 2 */}
                          {selectedTemplate.buttons.length > 2 &&
                            showMoreButtons && (
                              <button
                                onClick={() =>
                                  setShowMoreButtons(false)
                                }
                                className="w-full text-left px-4 py-3 text-sm text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 border-t border-gray-100"
                              >
                                <span>↑</span>
                                <span className="font-medium">
                                  Show less
                                </span>
                              </button>
                            )}
                        </div>
                      )}
                  </div>

                  {/* WhatsApp Business Label */}
                  <div className="text-center mt-2">
                    <p className="text-xs text-gray-500">
                      WhatsApp Business Message
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Regular Preview - Also WhatsApp style but showing all buttons */
              <div
                className="bg-[#E5DDD5] rounded-lg p-4 min-h-[400px]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.03'%3E%3Cpath d='M11 18c0 1.657-1.343 3-3 3S5 19.657 5 18s1.343-3 3-3 3 1.343 3 3zm-4.5 0c0 .829.671 1.5 1.5 1.5s1.5-.671 1.5-1.5-.671-1.5-1.5-1.5-1.5.671-1.5 1.5z'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              >
                <div className="max-w-xs mx-auto">
                  {/* WhatsApp Business Message */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    {/* Header */}
                    {selectedTemplate.header && (
                      <div className="border-b border-gray-100">
                        {selectedTemplate.header.type === "text" &&
                          selectedTemplate.header.content && (
                            <div className="p-3 bg-gray-50">
                              <p className="font-semibold text-sm text-gray-800">
                                {replaceParameters(
                                  selectedTemplate.header.content,
                                )}
                              </p>
                            </div>
                          )}
                        {selectedTemplate.header.type === "image" && (
                          <div className="h-40 bg-gray-200 flex items-center justify-center">
                            <Image className="w-8 h-8 text-gray-400" />
                            <span className="ml-2 text-sm text-gray-500">
                              Image
                            </span>
                          </div>
                        )}
                        {selectedTemplate.header.type === "video" && (
                          <div className="h-40 bg-gray-200 flex items-center justify-center">
                            <Video className="w-8 h-8 text-gray-400" />
                            <span className="ml-2 text-sm text-gray-500">
                              Video
                            </span>
                          </div>
                        )}
                        {selectedTemplate.header.type === "document" && (
                          <div className="h-20 bg-gray-200 flex items-center justify-center">
                            <File className="w-6 h-6 text-gray-400" />
                            <span className="ml-2 text-sm text-gray-500">
                              Document
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Body */}
                    <div className="p-4">
                      <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                        {replaceParameters(selectedTemplate.body)}
                      </p>
                    </div>

                    {/* Footer */}
                    {selectedTemplate.footer && (
                      <div className="px-4 pb-3">
                        <p className="text-xs text-gray-500">
                          {replaceParameters(selectedTemplate.footer)}
                        </p>
                      </div>
                    )}

                    {/* Buttons - Show all buttons in regular preview */}
                    {selectedTemplate.buttons &&
                      selectedTemplate.buttons.length > 0 && (
                        <div className="border-t border-gray-100">
                          {selectedTemplate.buttons.map(
                            (button, index) => (
                              <button
                                key={index}
                                className="w-full text-left px-4 py-3 text-sm text-[#25D366] hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center justify-center gap-2"
                              >
                                {button.type === "url" && (
                                  <span>🔗</span>
                                )}
                                {button.type === "phone" && (
                                  <span>📞</span>
                                )}
                                {button.type === "quick_reply" && (
                                  <span>💬</span>
                                )}
                                <span className="font-medium">
                                  {replaceParameters(button.text)}
                                </span>
                              </button>
                            ),
                          )}
                        </div>
                      )}
                  </div>

                  {/* WhatsApp Business Label */}
                  <div className="text-center mt-2">
                    <p className="text-xs text-gray-500">
                      WhatsApp Business Message
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Additional Notes */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
              <h5 className="font-semibold text-blue-900 mb-2">
                Preview Notes
              </h5>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>
                  • Parameters shown with {`{{}}`} will
                  be replaced with actual values
                </li>
                <li>
                  •{" "}
                  {showActualPreview
                    ? "Actual Preview shows max 2 buttons with 'Show more' for additional buttons"
                    : "Regular Preview shows all buttons at once"}
                </li>
                <li>
                  • Message formatting will be preserved
                  in WhatsApp
                </li>
                <li>
                  • Both previews use WhatsApp's visual
                  design
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}