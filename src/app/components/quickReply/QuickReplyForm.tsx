import React, { useState, useEffect } from "react";
import { QuickReply, QuickReplyMedia, AVAILABLE_VARIABLES } from "@/types/quickReply";
import { validateShortcut } from "@/utils/fileValidation";
import {
  extractVariables,
  formatWhatsAppMarkdownToHtml,
  getCharacterCount,
  isApproachingLimit,
} from "@/utils/quickReplyFormatter";
import { MediaUploadZone } from "./MediaUploadZone";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { AlertCircle, Eye, Sparkles } from "lucide-react";

interface QuickReplyFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: Omit<QuickReply, "id" | "createdAt" | "updatedAt">) => Promise<void>;
  editingQuickReply?: QuickReply | null;
  existingShortcuts: string[];
}

export const QuickReplyForm: React.FC<QuickReplyFormProps> = ({
  open,
  onClose,
  onSave,
  editingQuickReply,
  existingShortcuts,
}) => {
  const [shortcut, setShortcut] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [mediaFiles, setMediaFiles] = useState<QuickReplyMedia[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPreview, setShowPreview] = useState(false);

  const isEditing = !!editingQuickReply;

  // Load editing data
  useEffect(() => {
    if (editingQuickReply) {
      setShortcut(editingQuickReply.shortcut);
      setTitle(editingQuickReply.title || "");
      setMessage(editingQuickReply.message || "");
      setMediaFiles(editingQuickReply.mediaFiles || []);
    } else {
      resetForm();
    }
  }, [editingQuickReply, open]);

  const resetForm = () => {
    setShortcut("");
    setTitle("");
    setMessage("");
    setMediaFiles([]);
    setErrors({});
    setShowPreview(false);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate shortcut
    if (!shortcut.trim()) {
      newErrors.shortcut = "Shortcut is required";
    } else {
      const shortcutValidation = validateShortcut(shortcut);
      if (!shortcutValidation.valid) {
        newErrors.shortcut = shortcutValidation.error!;
      } else {
        // Check uniqueness
        const normalizedShortcut = shortcut.toLowerCase();
        const isDuplicate = existingShortcuts.some(
          (existing) =>
            existing.toLowerCase() === normalizedShortcut &&
            (!isEditing || existing !== editingQuickReply.shortcut)
        );
        if (isDuplicate) {
          newErrors.shortcut = "This shortcut is already in use";
        }
      }
    }

    // At least message or media required
    if (!message.trim() && mediaFiles.length === 0) {
      newErrors.content = "Please add a message or upload at least one file";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);

    try {
      await onSave({
        shortcut: shortcut.trim(),
        title: title.trim() || undefined,
        message: message.trim() || undefined,
        mediaFiles: mediaFiles.length > 0 ? mediaFiles : undefined,
        createdBy: "current-agent@example.com", // TODO: Get from auth
      });

      onClose();
      resetForm();
    } catch (error) {
      console.error("Error saving quick reply:", error);
      setErrors({ submit: "Failed to save quick reply. Please try again." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    if (!isSaving) {
      onClose();
      resetForm();
    }
  };

  // Auto-format shortcut
  const handleShortcutChange = (value: string) => {
    let formatted = value.trim();
    
    // Add leading / if not present
    if (formatted && !formatted.startsWith("/")) {
      formatted = "/" + formatted;
    }

    setShortcut(formatted);
    
    // Clear shortcut error when typing
    if (errors.shortcut) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.shortcut;
        return newErrors;
      });
    }
  };

  const handleMessageChange = (value: string) => {
    setMessage(value);
    
    // Clear content error when typing
    if (errors.content) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.content;
        return newErrors;
      });
    }
  };

  // Detected variables
  const detectedVariables = extractVariables(message);

  // Character count
  const charCount = getCharacterCount(message);
  const isNearLimit = isApproachingLimit(message);

  // Insert variable at cursor
  const insertVariable = (variableKey: string) => {
    const textarea = document.getElementById("message-input") as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const variable = `{{${variableKey}}}`;
    
    const newMessage =
      message.substring(0, start) + variable + message.substring(end);
    
    setMessage(newMessage);
    
    // Set cursor after inserted variable
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + variable.length, start + variable.length);
    }, 0);
  };

  // Preview HTML
  const previewHtml = formatWhatsAppMarkdownToHtml(message);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Quick Reply" : "Create Quick Reply"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Shortcut */}
          <div>
            <Label htmlFor="shortcut">
              Shortcut <span className="text-destructive">*</span>
            </Label>
            <Input
              id="shortcut"
              value={shortcut}
              onChange={(e) => handleShortcutChange(e.target.value)}
              placeholder="/shipping"
              className={`font-mono ${errors.shortcut ? "border-destructive" : ""}`}
              maxLength={30}
            />
            {errors.shortcut && (
              <p className="text-sm text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="size-4" />
                {errors.shortcut}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Must start with "/" and contain only letters, numbers, hyphens, or underscores
            </p>
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="title">Title (Optional)</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Shipping Policy"
              maxLength={100}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Helps you organize and find quick replies
            </p>
          </div>

          {/* Message with Preview Tabs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="message-input">Message (Optional if files attached)</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
              >
                <Eye className="size-4 mr-1" />
                {showPreview ? "Edit" : "Preview"}
              </Button>
            </div>

            <Tabs value={showPreview ? "preview" : "edit"} className="w-full">
              <TabsContent value="edit" className="mt-0">
                <Textarea
                  id="message-input"
                  value={message}
                  onChange={(e) => handleMessageChange(e.target.value)}
                  placeholder="Type your message... Use *bold*, _italic_, ~strikethrough~, ```code```"
                  className={`min-h-[150px] ${errors.content ? "border-destructive" : ""}`}
                  maxLength={4096}
                />
              </TabsContent>

              <TabsContent value="preview" className="mt-0">
                <div
                  className="min-h-[150px] border border-border rounded-md p-3 bg-muted/30"
                  dangerouslySetInnerHTML={{ __html: previewHtml || "<p class='text-muted-foreground'>No message to preview</p>" }}
                />
              </TabsContent>
            </Tabs>

            {/* Character Counter */}
            <div className="flex items-center justify-between mt-1">
              <p className={`text-xs ${isNearLimit ? "text-warning" : "text-muted-foreground"}`}>
                {charCount} / 4096 characters
                {isNearLimit && " (approaching limit)"}
              </p>
              <p className="text-xs text-muted-foreground">
                Supports WhatsApp formatting
              </p>
            </div>

            {errors.content && (
              <p className="text-sm text-destructive mt-2 flex items-center gap-1">
                <AlertCircle className="size-4" />
                {errors.content}
              </p>
            )}
          </div>

          {/* Variables Helper */}
          <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="size-4 text-brand-primary" />
              <Label className="text-brand-primary mb-0">
                Insert Variables
              </Label>
            </div>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_VARIABLES.map((variable) => (
                <Button
                  key={variable.key}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => insertVariable(variable.key)}
                  className="text-xs"
                >
                  {`{{${variable.key}}}`}
                </Button>
              ))}
            </div>
            {detectedVariables.length > 0 && (
              <div className="mt-3 pt-3 border-t border-brand-primary/20">
                <p className="text-xs text-muted-foreground mb-2">
                  Variables in your message:
                </p>
                <div className="flex flex-wrap gap-2">
                  {detectedVariables.map((variable) => (
                    <Badge key={variable} variant="secondary" className="text-xs">
                      {`{{${variable}}}`}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Media Upload */}
          <div>
            <Label>Media Files (Optional)</Label>
            <p className="text-xs text-muted-foreground mb-3">
              Upload up to 5 files (images, videos, documents, or audio)
            </p>
            <MediaUploadZone
              mediaFiles={mediaFiles}
              onMediaChange={setMediaFiles}
              maxFiles={5}
            />
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
              <p className="text-sm text-destructive flex items-center gap-2">
                <AlertCircle className="size-4" />
                {errors.submit}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : isEditing ? "Update" : "Create"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
