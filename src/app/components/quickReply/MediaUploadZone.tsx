import React, { useState, useRef, DragEvent } from "react";
import { QuickReplyMedia } from "@/types/quickReply";
import {
  validateFile,
  formatFileSize,
  getMediaTypeFromMimeType,
} from "@/utils/fileValidation";
import { getMediaIcon, getMediaColor } from "@/utils/richContentConverter";
import { Upload, X, Image, FileText, Music, Video } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface MediaUploadZoneProps {
  mediaFiles: QuickReplyMedia[];
  onMediaChange: (files: QuickReplyMedia[]) => void;
  maxFiles?: number;
}

export const MediaUploadZone: React.FC<MediaUploadZoneProps> = ({
  mediaFiles,
  onMediaChange,
  maxFiles = 5,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = async (files: File[]) => {
    // Check max files limit
    if (mediaFiles.length + files.length > maxFiles) {
      alert(`You can only upload up to ${maxFiles} files per quick reply.`);
      return;
    }

    // Validate and upload each file
    for (const file of files) {
      const validation = validateFile(file);
      
      if (!validation.valid) {
        alert(validation.error);
        continue;
      }

      await uploadFile(file);
    }
  };

  const uploadFile = async (file: File): Promise<void> => {
    const mediaType = getMediaTypeFromMimeType(file.type);
    if (!mediaType) return;

    const fileId = `media-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Simulate upload progress
    setUploadProgress((prev) => ({ ...prev, [fileId]: 0 }));

    // Simulate file upload (replace with actual Supabase upload)
    const simulateUpload = async () => {
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setUploadProgress((prev) => ({ ...prev, [fileId]: progress }));
      }
    };

    await simulateUpload();

    // Create media object
    const newMedia: QuickReplyMedia = {
      id: fileId,
      type: mediaType,
      fileName: file.name,
      fileUrl: URL.createObjectURL(file), // Temporary URL for preview
      fileSize: file.size,
      mimeType: file.type,
      caption: "",
    };

    // Add to media files
    onMediaChange([...mediaFiles, newMedia]);

    // Clear progress
    setUploadProgress((prev) => {
      const newProgress = { ...prev };
      delete newProgress[fileId];
      return newProgress;
    });
  };

  const removeMedia = (mediaId: string) => {
    onMediaChange(mediaFiles.filter((m) => m.id !== mediaId));
  };

  const updateCaption = (mediaId: string, caption: string) => {
    onMediaChange(
      mediaFiles.map((m) => (m.id === mediaId ? { ...m, caption } : m))
    );
  };

  const getMediaPreview = (media: QuickReplyMedia) => {
    if (media.type === "image") {
      return (
        <img
          src={media.fileUrl}
          alt={media.fileName}
          className="w-full h-32 object-cover rounded"
        />
      );
    }

    if (media.type === "video") {
      return (
        <video
          src={media.fileUrl}
          className="w-full h-32 object-cover rounded"
          controls
        />
      );
    }

    // Icon for non-previewable files
    const IconComponent =
      media.type === "document" ? FileText : media.type === "audio" ? Music : FileText;

    return (
      <div className="w-full h-32 bg-muted rounded flex items-center justify-center">
        <IconComponent className="size-12 text-muted-foreground" />
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      {mediaFiles.length < maxFiles && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
            transition-colors
            ${isDragging
              ? "border-brand-primary bg-brand-primary/5"
              : "border-border hover:border-brand-primary/50 hover:bg-muted/50"
            }
          `}
        >
          <Upload className="size-10 mx-auto mb-3 text-muted-foreground" />
          <p className="text-card-foreground mb-1">
            Drag & drop files here, or click to browse
          </p>
          <p className="text-muted-foreground text-sm">
            Images (5MB) • Videos (20MB) • Documents (10MB) • Audio (5MB)
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            {mediaFiles.length} / {maxFiles} files uploaded
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      )}

      {/* Upload Progress */}
      {Object.keys(uploadProgress).length > 0 && (
        <div className="space-y-2">
          {Object.entries(uploadProgress).map(([id, progress]) => (
            <div key={id} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Uploading...</span>
                <span className="text-brand-primary">{progress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Media Files List */}
      {mediaFiles.length > 0 && (
        <div className="space-y-3">
          <Label>Uploaded Files ({mediaFiles.length})</Label>
          {mediaFiles.map((media) => (
            <div
              key={media.id}
              className="border border-border rounded-lg p-3 space-y-3"
            >
              {/* Preview */}
              {getMediaPreview(media)}

              {/* File Info */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-sm ${getMediaColor(media.type)}`}>
                      {media.type.charAt(0).toUpperCase() + media.type.slice(1)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatFileSize(media.fileSize)}
                    </span>
                  </div>
                  <p className="text-sm text-card-foreground truncate">
                    {media.fileName}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeMedia(media.id)}
                  className="shrink-0"
                >
                  <X className="size-4" />
                </Button>
              </div>

              {/* Caption Input */}
              <div>
                <Label htmlFor={`caption-${media.id}`} className="text-xs">
                  Caption (optional)
                </Label>
                <Input
                  id={`caption-${media.id}`}
                  value={media.caption || ""}
                  onChange={(e) => updateCaption(media.id, e.target.value)}
                  placeholder="Add a caption for this file..."
                  className="mt-1"
                  maxLength={1024}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {media.caption?.length || 0} / 1024
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
