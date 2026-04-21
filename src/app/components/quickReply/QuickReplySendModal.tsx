import React, { useState, useEffect } from "react";
import { QuickReply, AVAILABLE_VARIABLES } from "@/types/quickReply";
import { extractVariables, replaceVariables, formatWhatsAppMarkdownToHtml } from "@/utils/quickReplyFormatter";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Send, AlertCircle, Image, Video, FileText, Music } from "lucide-react";

interface QuickReplySendModalProps {
  open: boolean;
  onClose: () => void;
  quickReply: QuickReply | null;
  onSend: (processedMessage: string | undefined, mediaFiles: QuickReply["mediaFiles"]) => void;
}

export const QuickReplySendModal: React.FC<QuickReplySendModalProps> = ({
  open,
  onClose,
  quickReply,
  onSend,
}) => {
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Extract variables from message
  const messageVariables = quickReply?.message ? extractVariables(quickReply.message) : [];

  // Reset when quick reply changes
  useEffect(() => {
    if (quickReply) {
      setVariableValues({});
      setErrors({});
    }
  }, [quickReply]);

  const handleVariableChange = (key: string, value: string) => {
    setVariableValues((prev) => ({ ...prev, [key]: value }));
    
    // Clear error for this variable
    if (errors[key]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const validateVariables = (): boolean => {
    const newErrors: Record<string, string> = {};

    messageVariables.forEach((variable) => {
      // Skip auto-filled variables (date, time)
      if (variable === "date" || variable === "time") {
        return;
      }

      const value = variableValues[variable];
      if (!value || !value.trim()) {
        newErrors[variable] = "This field is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSend = () => {
    if (!quickReply) return;

    // Validate if there are variables
    if (messageVariables.length > 0 && !validateVariables()) {
      return;
    }

    // Process message with variables
    const processedMessage = quickReply.message
      ? replaceVariables(quickReply.message, variableValues)
      : undefined;

    onSend(processedMessage, quickReply.mediaFiles);
    onClose();
  };

  const handleClose = () => {
    onClose();
    setVariableValues({});
    setErrors({});
  };

  if (!quickReply) return null;

  // Preview message with replaced variables
  const previewMessage = quickReply.message
    ? replaceVariables(quickReply.message, variableValues)
    : "";
  const previewHtml = formatWhatsAppMarkdownToHtml(previewMessage);

  const hasMedia = quickReply.mediaFiles && quickReply.mediaFiles.length > 0;
  const hasMessage = quickReply.message && quickReply.message.trim().length > 0;

  // Get variable info
  const getVariableInfo = (variableKey: string) => {
    return AVAILABLE_VARIABLES.find((v) => v.key === variableKey);
  };

  const getMediaIcon = (type: string) => {
    const icons: Record<string, React.ReactNode> = {
      image: <Image className="size-5" />,
      video: <Video className="size-5" />,
      document: <FileText className="size-5" />,
      audio: <Music className="size-5" />,
    };
    return icons[type] || <FileText className="size-5" />;
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Send Quick Reply</DialogTitle>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="outline" className="font-mono">
              {quickReply.shortcut}
            </Badge>
            {quickReply.title && (
              <span className="text-sm text-muted-foreground">{quickReply.title}</span>
            )}
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Variable Inputs */}
          {messageVariables.length > 0 && (
            <div className="space-y-4">
              <div>
                <Label className="text-base">Fill in Variables</Label>
                <p className="text-sm text-muted-foreground">
                  Complete the following fields to personalize your message
                </p>
              </div>

              {messageVariables.map((variable) => {
                const info = getVariableInfo(variable);
                const isAutoFilled = variable === "date" || variable === "time";

                return (
                  <div key={variable}>
                    <Label htmlFor={`var-${variable}`}>
                      {info?.label || variable}
                      {!isAutoFilled && <span className="text-destructive ml-1">*</span>}
                    </Label>
                    <Input
                      id={`var-${variable}`}
                      value={isAutoFilled ? info?.example || "" : variableValues[variable] || ""}
                      onChange={(e) => handleVariableChange(variable, e.target.value)}
                      placeholder={info?.placeholder || `Enter ${variable}`}
                      disabled={isAutoFilled}
                      className={errors[variable] ? "border-destructive" : ""}
                    />
                    {errors[variable] && (
                      <p className="text-sm text-destructive mt-1 flex items-center gap-1">
                        <AlertCircle className="size-4" />
                        {errors[variable]}
                      </p>
                    )}
                    {info?.example && !isAutoFilled && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Example: {info.example}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Preview Section */}
          <div className="space-y-3">
            <div>
              <Label className="text-base">Preview</Label>
              <p className="text-sm text-muted-foreground">
                This is how your message will appear in the chat
              </p>
            </div>

            {/* Chat Bubble Preview */}
            <div className="border border-border rounded-lg p-4 bg-muted/30 space-y-4">
              {/* Media Files */}
              {hasMedia && (
                <div className="space-y-3">
                  {quickReply.mediaFiles!.map((media) => (
                    <div
                      key={media.id}
                      className="bg-card border border-border rounded p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="shrink-0 text-brand-primary">
                          {getMediaIcon(media.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-card-foreground truncate">
                            {media.fileName}
                          </p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {media.type}
                          </p>
                        </div>
                      </div>
                      {media.caption && (
                        <p className="text-sm text-card-foreground mt-2 pl-8">
                          {media.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Text Message */}
              {hasMessage && (
                <div className="bg-brand-primary/10 rounded-lg p-3">
                  <div
                    className="text-sm text-card-foreground whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{
                      __html: previewHtml || "<p class='text-muted-foreground'>Empty message</p>",
                    }}
                  />
                </div>
              )}

              {!hasMedia && !hasMessage && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No content to preview
                </p>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="button" onClick={handleSend}>
            <Send className="size-4 mr-2" />
            Send Message
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
