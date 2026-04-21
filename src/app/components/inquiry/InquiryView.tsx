import React, { useState, useRef, useEffect } from "react";
import { cn } from "../ui/utils";
import { Sheet, SheetContent } from "../ui/sheet";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { X, Plus, Globe, MessageCircle, Instagram, Send } from "lucide-react";
import { FileViewPopup } from "./FileViewPopup";

interface Inquiry {
  id: string;
  name: string;
  channel: "web" | "whatsapp" | "messenger" | "instagram";
  formName: string;
  ticketId: string;
  status: "new_inquiry" | "in_progress" | "assigned" | "completed";
  dateTime: string;
  timestamp: number;
  statusHistory?: Array<{
    status: Inquiry["status"];
    changedAt: number;
    changedBy?: string;
  }>;
  // Additional fields for detailed view
  email?: string;
  phone?: string;
  message?: string;
  formFields?: Array<{
    label: string;
    value: string;
  }>;
  labels?: Array<{
    label_id: string;
    label_name: string;
    color: string;
  }>;
  attachments?: Array<{
    id: string;
    name: string;
    type: "image" | "video" | "audio" | "document";
    url: string;
    size?: string;
  }>;
  notes?: Array<{
    id: string;
    content: string;
    createdBy: string;
    createdAt: number;
  }>;
  assignedTo?: string;
  consumerId?: string;
  consumerName?: string;
}

interface InquiryViewProps {
  inquiry: Inquiry | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange?: (inquiryId: string, newStatus: Inquiry["status"]) => void;
}

// Mock label data - replace with real data from API
const availableLabels = [
  { label_id: "1", label_name: "High Priority", color: "#ef4444" },
  { label_id: "2", label_name: "Sales", color: "#3b82f6" },
  { label_id: "3", label_name: "Support", color: "#f59e0b" },
  { label_id: "4", label_name: "Technical", color: "#8b5cf6" },
  { label_id: "5", label_name: "Feedback", color: "#10b981" },
  { label_id: "6", label_name: "Urgent", color: "#dc2626" },
  { label_id: "7", label_name: "Follow Up", color: "#06b6d4" },
];

const statusConfigs = {
  new_inquiry: {
    label: "New Inquiry",
    className:
      "bg-orange-600/10 text-orange-700 border-orange-600/20 dark:bg-orange-600/10 dark:text-orange-400 dark:border-orange-600/20",
  },
  in_progress: {
    label: "In Progress",
    className:
      "bg-blue-600/10 text-blue-700 border-blue-600/20 dark:bg-blue-600/10 dark:text-blue-400 dark:border-blue-600/20",
  },
  assigned: {
    label: "Assigned",
    className:
      "bg-purple-600/10 text-purple-700 border-purple-600/20 dark:bg-purple-600/10 dark:text-purple-400 dark:border-purple-600/20",
  },
  completed: {
    label: "Completed",
    className:
      "bg-green-600/10 text-green-700 border-green-600/20 dark:bg-green-600/10 dark:text-green-400 dark:border-green-600/20",
  },
};

const getChannelIcon = (channel: Inquiry["channel"]) => {
  const iconProps = { className: "w-4 h-4" };
  switch (channel) {
    case "web":
      return <Globe {...iconProps} />;
    case "whatsapp":
      return <MessageCircle {...iconProps} />;
    case "messenger":
      return <Send {...iconProps} />;
    case "instagram":
      return <Instagram {...iconProps} />;
    default:
      return <Globe {...iconProps} />;
  }
};

export function InquiryView({
  inquiry,
  isOpen,
  onClose,
  onStatusChange,
}: InquiryViewProps) {
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [showLabelDropdown, setShowLabelDropdown] = useState(false);
  const [currentLabels, setCurrentLabels] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<{
    type: string;
    url: string;
  } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const maxLength = 100;

  useEffect(() => {
    if (inquiry?.labels) {
      setCurrentLabels(inquiry.labels.map((l) => l.label_id));
    }
  }, [inquiry]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowLabelDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!inquiry) return null;

  const truncate = (str: string) => {
    if (!str || str.length <= maxLength) return str;
    return `${str.slice(0, maxLength)}...`;
  };

  const handleAddLabel = (labelId: string) => {
    setCurrentLabels([...currentLabels, labelId]);
    setShowLabelDropdown(false);
    // In real app, call API to update labels
    console.log("Adding label:", labelId);
  };

  const handleRemoveLabel = (labelId: string) => {
    setCurrentLabels(currentLabels.filter((id) => id !== labelId));
    // In real app, call API to remove label
    console.log("Removing label:", labelId);
  };

  const formatDateTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatHistoryAction = (action: string) => {
    // Format history action similar to old design
    const parts = action.split(":");
    if (parts[0] === "StatusChange" && parts.length === 3) {
      return `Status change: From [${parts[1]}] To [${parts[2]}]`;
    }
    return action;
  };

  const displayLabels = availableLabels.filter((label) =>
    currentLabels.includes(label.label_id)
  );

  const availableToAdd = availableLabels.filter(
    (label) => !currentLabels.includes(label.label_id)
  );

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent
          side="right"
          className="w-full sm:w-[50%] sm:max-w-[50%] p-0 flex flex-col rounded-l-2xl"
        >
          {/* Header with close button */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-brand-neutral-dark">
                {inquiry.formName}
                <span className="text-sm text-brand-neutral font-normal ml-2">
                  ({inquiry.ticketId})
                </span>
              </h2>text-sm text-brand-neutral mt-1
              <p className="">
                {inquiry.dateTime}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 rounded-full hover:bg-brand-secondary flex-shrink-0"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-auto scrollbar-thin px-6 py-4">
            <div className="space-y-6">
              {/* Labels Section */}
              <div>
                <div className="relative flex flex-wrap items-center gap-2">
                  <div className="relative" ref={dropdownRef}>
                    <Button
                      onClick={() => setShowLabelDropdown(!showLabelDropdown)}
                      disabled={availableToAdd.length === 0}
                      size="sm"
                      className={cn(
                        "h-8 gap-2",
                        availableToAdd.length === 0
                          ? "bg-gray-600/10 text-gray-700 cursor-not-allowed hover:bg-gray-600/10"
                          : "bg-brand-primary hover:bg-brand-primary-dark text-white"
                      )}
                    >
                      <Plus className="w-4 h-4" />
                      Add Label
                    </Button>

                    {/* Label Dropdown */}
                    {showLabelDropdown && availableToAdd.length > 0 && (
                      <div className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg z-50">
                        <ul className="list-none p-2">
                          {availableToAdd.map((label) => (
                            <li
                              key={label.label_id}
                              className="p-2 hover:bg-brand-secondary cursor-pointer text-sm rounded flex items-center gap-2"
                              onClick={() => handleAddLabel(label.label_id)}
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: label.color }}
                              />
                              {label.label_name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Display current labels */}
                  {displayLabels.map((label) => (
                    <div
                      key={label.label_id}
                      className="flex items-center text-xs px-3 py-1.5 rounded-lg text-white"
                      style={{ backgroundColor: label.color }}
                    >
                      <span className="mr-2">{label.label_name}</span>
                      <button
                        onClick={() => handleRemoveLabel(label.label_id)}
                        className="hover:opacity-70 focus:outline-none"
                        aria-label="Remove label"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Details Section */}
              <div className="space-y-2">
                <div className="text-brand-neutral-dark font-semibold">
                  Customer Details
                </div>
                <div className="text-sm text-brand-neutral">
                  <div className="flex justify-between py-2 px-4 border-b last:border-none">
                    <span className="font-medium">Customer Number</span>
                    <span className="font-semibold text-brand-neutral-dark">
                      {inquiry.consumerId || inquiry.id}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 px-4 border-b last:border-none">
                    <span className="font-medium">Customer Name</span>
                    <span className="font-semibold text-brand-neutral-dark">
                      {inquiry.consumerName || inquiry.name}
                    </span>
                  </div>
                  {inquiry.email && (
                    <div className="flex justify-between py-2 px-4 border-b last:border-none">
                      <span className="font-medium">Email</span>
                      <span className="font-semibold text-brand-neutral-dark">
                        {inquiry.email}
                      </span>
                    </div>
                  )}
                  {inquiry.phone && (
                    <div className="flex justify-between py-2 px-4 border-b last:border-none">
                      <span className="font-medium">Phone</span>
                      <span className="font-semibold text-brand-neutral-dark">
                        {inquiry.phone}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 px-4 border-b last:border-none">
                    <span className="font-medium">Channel</span>
                    <span className="font-semibold text-brand-neutral-dark capitalize flex items-center gap-2">
                      {getChannelIcon(inquiry.channel)}
                      {inquiry.channel}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 px-4 border-b last:border-none items-center">
                    <span className="font-medium">Status</span>
                    <div className="flex justify-end">
                      <Select
                        value={inquiry.status}
                        onValueChange={(newStatus: Inquiry["status"]) => {
                          setUpdatingStatus(true);
                          onStatusChange && onStatusChange(inquiry.id, newStatus);
                          // Simulate async update
                          setTimeout(() => setUpdatingStatus(false), 500);
                        }}
                        disabled={updatingStatus}
                      >
                        <SelectTrigger className="w-auto h-auto p-1 border-none bg-transparent hover:bg-transparent focus:ring-0 focus:ring-offset-0">
                          <div className="flex items-center gap-1">
                            <Badge
                              variant="secondary"
                              className={cn(
                                "font-medium border cursor-pointer hover:opacity-80 transition-opacity",
                                statusConfigs[inquiry.status].className,
                                updatingStatus && "opacity-50 cursor-not-allowed"
                              )}
                            >
                              {updatingStatus ? "Updating..." : statusConfigs[inquiry.status].label}
                            </Badge>
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(statusConfigs).map(([key, config]) => (
                            <SelectItem key={key} value={key}>
                              <Badge
                                variant="secondary"
                                className={cn("font-medium border", config.className)}
                              >
                                {config.label}
                              </Badge>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  {inquiry.assignedTo && (
                    <div className="flex justify-between py-2 px-4 border-b last:border-none">
                      <span className="font-medium">Assigned To</span>
                      <span className="font-semibold text-brand-neutral-dark">
                        {inquiry.assignedTo}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Form Details Section */}
              <div className="space-y-2">
                <div className="text-brand-neutral-dark font-semibold">
                  Form Details
                </div>
                <div className="text-sm text-brand-neutral">
                  {inquiry.message && (
                    <div className="flex justify-between py-2 px-4 border-b last:border-none">
                      <span className="font-medium">Message</span>
                      <span className="font-semibold text-brand-neutral-dark whitespace-normal break-words max-w-[50%] text-right">
                        <pre className="whitespace-pre-wrap font-sans">
                          {expanded ? inquiry.message : truncate(inquiry.message)}
                        </pre>
                        {inquiry.message.length > maxLength && (
                          <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-brand-primary underline text-sm block ml-auto mt-1"
                          >
                            {expanded ? "Read less" : "Read more"}
                          </button>
                        )}
                      </span>
                    </div>
                  )}

                  {inquiry.formFields && inquiry.formFields.length > 0 ? (
                    inquiry.formFields.map((field, index) => (
                      <div
                        key={index}
                        className="flex justify-between py-2 px-4 border-b last:border-none"
                      >
                        <span className="font-medium">{field.label}</span>
                        <span className="font-semibold text-brand-neutral-dark max-w-[50%] text-right break-words">
                          {field.value}
                        </span>
                      </div>
                    ))
                  ) : (
                    !inquiry.message && (
                      <div className="py-4 text-center text-brand-neutral">
                        No form details available.
                      </div>
                    )
                  )}

                  {/* Attachments */}
                  {inquiry.attachments && inquiry.attachments.length > 0 && (
                    <div className="py-2 px-4 border-b last:border-none">
                      <span className="font-medium block mb-2">Attachments</span>
                      <div className="flex overflow-x-auto gap-2 pb-2">
                        {inquiry.attachments.map((file) => (
                          <div
                            key={file.id}
                            className="shrink-0 cursor-pointer"
                            onClick={() =>
                              setSelectedFile({ type: file.type, url: file.url })
                            }
                          >
                            {file.type === "image" ? (
                              <img
                                src={`/content/${file.url}`}
                                alt={file.name}
                                className="h-20 aspect-auto object-cover rounded-md border border-border hover:border-brand-primary"
                              />
                            ) : file.type === "video" ? (
                              <video
                                src={`/content/${file.url}`}
                                className="h-20 aspect-auto object-cover rounded-md border border-border hover:border-brand-primary"
                              />
                            ) : file.type === "audio" ? (
                              <div className="w-24">
                                <div className="h-20 flex items-center justify-center bg-brand-secondary border border-border rounded-md hover:border-brand-primary text-xs text-brand-neutral-dark">
                                  🎵
                                </div>
                                <p className="text-xs text-center mt-1 truncate">
                                  {file.name}
                                </p>
                              </div>
                            ) : (
                              <div className="w-24">
                                <div className="h-20 flex items-center justify-center bg-brand-secondary border border-border rounded-md hover:border-brand-primary text-xs text-brand-neutral-dark">
                                  📄
                                </div>
                                <p className="text-xs text-center mt-1 truncate">
                                  {file.name}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes Section */}
              {inquiry.notes && inquiry.notes.length > 0 && (
                <div className="space-y-2">
                  <div className="text-brand-neutral-dark font-semibold">
                    Notes
                  </div>
                  <div className="text-sm space-y-2">
                    {inquiry.notes.map((note) => (
                      <div
                        key={note.id}
                        className="p-3 bg-brand-secondary/50 rounded-lg border border-border"
                      >
                        <p className="text-brand-neutral-dark whitespace-pre-wrap">
                          {note.content}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-brand-neutral">
                          <span>{note.createdBy}</span>
                          <span>•</span>
                          <span>{formatDateTime(note.createdAt)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* History Section - Collapsible */}
              <div className="space-y-2">
                <div className="flex justify-between items-center pl-1 pr-4">
                  <div className="text-brand-neutral-dark font-semibold">
                    History
                  </div>
                  <button
                    onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
                    className="text-brand-primary hover:text-brand-primary-dark text-sm font-medium focus:outline-none"
                  >
                    {isHistoryExpanded ? "Hide" : "Show"}
                  </button>
                </div>

                {isHistoryExpanded && (
                  <div className="text-sm text-brand-neutral">
                    {inquiry.statusHistory && inquiry.statusHistory.length > 0 ? (
                      inquiry.statusHistory
                        .slice()
                        .reverse()
                        .map((entry, index) => (
                          <div
                            key={index}
                            className="border-b-2 border-brand-neutral-dark last:border-none mb-3 last:mb-0 pb-3 last:pb-0"
                          >
                            <div className="flex justify-between py-2 px-4 border-b last:border-none">
                              <span className="font-medium">User</span>
                              <span className="font-semibold text-brand-neutral-dark">
                                {entry.changedBy || "System"}
                              </span>
                            </div>
                            <div className="flex justify-between py-2 px-4 border-b last:border-none">
                              <span className="font-medium">Action</span>
                              <span className="font-semibold text-brand-neutral-dark">
                                Status: {entry.status.replace("_", " ")}
                              </span>
                            </div>
                            <div className="flex justify-between py-2 px-4 border-b last:border-none">
                              <span className="font-medium">Time</span>
                              <span className="font-semibold text-brand-neutral-dark">
                                {formatDateTime(entry.changedAt)}
                              </span>
                            </div>
                          </div>
                        ))
                    ) : (
                      <div className="py-4 text-center">No history available.</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* File View Popup */}
      {selectedFile && (
        <FileViewPopup
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
        />
      )}
    </>
  );
}
