import React from "react";
import { cn } from "../ui/utils";
import { X, Download } from "lucide-react";

interface FileViewPopupProps {
  file: {
    type: string;
    url: string;
  } | null;
  onClose: () => void;
}

export function FileViewPopup({ file, onClose }: FileViewPopupProps) {
  if (!file) return null;

  const getFileName = () => {
    return file.url?.split("/").pop() || "File";
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6">
      <div className="bg-background rounded-2xl relative overflow-hidden w-full max-w-[90%] max-h-[95%] flex flex-col shadow-2xl border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-xl font-semibold text-brand-neutral-dark">
            File Preview
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-secondary text-brand-neutral hover:text-brand-neutral-dark transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 bg-brand-secondary/20 flex items-center justify-center">
          {file.type === "video" ? (
            <video
              controls
              className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
              preload="metadata"
            >
              <source src={`/content/${file.url}`} />
              Your browser does not support the video tag.
            </video>
          ) : file.type === "audio" ? (
            <div className="w-full max-w-md p-8 bg-background rounded-2xl border border-border shadow-lg">
              <div className="flex flex-col items-center gap-4">
                <div className="text-6xl">🎵</div>
                <div className="text-center">
                  <p className="text-brand-neutral-dark font-medium mb-1">
                    Audio File
                  </p>
                  <p className="text-sm text-brand-neutral truncate max-w-full px-4">
                    {getFileName()}
                  </p>
                </div>
                <audio controls className="w-full mt-2" preload="metadata">
                  <source src={`/content/${file.url}`} />
                  Your browser does not support the audio tag.
                </audio>
              </div>
            </div>
          ) : file.type === "document" ? (
            <div className="flex flex-col items-center gap-6 p-8 bg-background rounded-2xl border border-border shadow-lg max-w-md">
              <div className="text-6xl">📄</div>
              <div className="text-center">
                <p className="text-brand-neutral-dark font-medium mb-2">
                  Document
                </p>
                <p className="text-sm text-brand-neutral break-all px-4">
                  {getFileName()}
                </p>
              </div>
              <a
                href={`/content/${file.url}`}
                download
                className="inline-flex items-center gap-2 px-6 py-2 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Document
              </a>
            </div>
          ) : (
            <img
              src={`/content/${file.url}`}
              className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
              alt="File preview"
            />
          )}
        </div>

        {/* Footer - Download button for non-document types */}
        {file.type !== "document" && (
          <div className="px-6 py-4 border-t border-border bg-background flex items-center justify-center">
            <a
              href={file ? `/content/${file.url}` : "#"}
              download
              className="inline-flex items-center gap-2 px-6 py-2 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              {file.type === "video" && "Download Video"}
              {file.type === "audio" && "Download Audio"}
              {file.type === "image" && "Download Image"}
              {!file.type && "Download"}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
