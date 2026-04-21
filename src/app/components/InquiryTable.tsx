import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Globe,
  MessageCircle,
  Instagram,
  Eye,
  FileX,
} from "lucide-react";
import { cn } from "./ui/utils";
import { InquiryView } from "./inquiry/InquiryView";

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
}

interface InquiryTableProps {
  data: Inquiry[];
  currentPage: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSort: (field: string, direction: "asc" | "desc") => void;
  onStatusChange?: (inquiryId: string, newStatus: Inquiry["status"]) => void;
}

const channelConfigs = {
  web: {
    label: "Web",
    icon: Globe,
    className:
      "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/50 dark:text-gray-400 dark:border-gray-800",
  },
  whatsapp: {
    label: "WhatsApp",
    icon: MessageCircle,
    className:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800",
  },
  messenger: {
    label: "Messenger",
    icon: MessageCircle,
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800",
  },
  instagram: {
    label: "Instagram",
    icon: Instagram,
    className:
      "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/50 dark:text-pink-400 dark:border-pink-800",
  },
};

const statusConfigs = {
  new_inquiry: {
    label: "New Inquiry",
    className:
      "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800",
  },
  in_progress: {
    label: "In Progress",
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800",
  },
  assigned: {
    label: "Assigned",
    className:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800",
  },
  completed: {
    label: "Completed",
    className:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800",
  },
};

export default function InquiryTable({
  data,
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onSort,
  onStatusChange,
}: InquiryTableProps) {
  const [sortField, setSortField] = useState<string>("");
  const [sortDirection, setSortDirection] = useState<
    "asc" | "desc"
  >("asc");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const handleSort = (field: string) => {
    const newDirection =
      sortField === field && sortDirection === "asc"
        ? "desc"
        : "asc";
    setSortField(field);
    setSortDirection(newDirection);
    onSort(field, newDirection);
  };

  const handleViewInquiry = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setIsViewOpen(true);
  };

  const handleCloseView = () => {
    setIsViewOpen(false);
    // Delay clearing selected inquiry to allow animation to complete
    setTimeout(() => setSelectedInquiry(null), 300);
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) {
      return (
        <ArrowUpDown className="ml-2 h-4 w-4 text-brand-neutral-light" />
      );
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="ml-2 h-4 w-4 text-brand-primary" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4 text-brand-primary" />
    );
  };

  return (
    <>
      <Card className="shadow-sm border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
          <TableHeader>
            <TableRow className="bg-brand-secondary/50 hover:bg-brand-secondary/70 border-b border-border">
              <TableHead className="py-4 text-center">
                <Button
                  variant="ghost"
                  onClick={() => handleSort("name")}
                  className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                >
                  Name
                  <SortIcon field="name" />
                </Button>
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                Channel
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                Form Name
              </TableHead>
              <TableHead className="py-4 text-center">
                <Button
                  variant="ghost"
                  onClick={() => handleSort("ticketId")}
                  className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                >
                  Ticket ID
                  <SortIcon field="ticketId" />
                </Button>
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                Status
              </TableHead>
              <TableHead className="py-4 text-center">
                <Button
                  variant="ghost"
                  onClick={() => handleSort("dateTime")}
                  className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                >
                  Date and Time
                  <SortIcon field="dateTime" />
                </Button>
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                More
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="w-16 h-16 bg-brand-neutral-light/20 rounded-full flex items-center justify-center">
                      <FileX className="w-8 h-8 text-brand-neutral-light" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-brand-neutral-dark">
                        No inquiries found
                      </h3>
                      <p className="text-brand-neutral max-w-md">
                        There are no inquiries to display. Try adjusting your filters or check back later for new inquiries.
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              data.map((inquiry) => {
                const ChannelConfig = channelConfigs[inquiry.channel];

                return (
                  <TableRow
                    key={inquiry.id}
                    className="hover:bg-brand-secondary/30 transition-colors border-b border-border/50"
                  >
                    <TableCell className="py-4 text-center">
                      <div className="font-medium text-brand-neutral-dark">
                        {inquiry.name}
                      </div>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="flex items-center justify-start gap-2">
                        <div
                          className={cn(
                            "p-2 rounded-lg",
                            ChannelConfig.className,
                          )}
                        >
                          <ChannelConfig.icon size={16} />
                        </div>
                        <span className="text-sm text-brand-neutral capitalize">
                          {inquiry.channel}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="py-4 text-center">
                      <span className="text-brand-neutral-dark">
                        {inquiry.formName}
                      </span>
                    </TableCell>

                    <TableCell className="py-4 text-center">
                      <code className="px-2 py-1 bg-brand-secondary rounded text-sm text-brand-primary font-mono">
                        {inquiry.ticketId}
                      </code>
                    </TableCell>

                    <TableCell className="py-4 text-center">
                      <div className="flex justify-center">
                        {onStatusChange ? (
                          <Select
                            value={inquiry.status}
                            onValueChange={(newStatus: Inquiry["status"]) =>
                              onStatusChange(inquiry.id, newStatus)
                            }
                          >
                            <SelectTrigger className="w-auto h-auto p-1 border-none bg-transparent hover:bg-transparent focus:ring-0 focus:ring-offset-0">
                              <div className="flex items-center gap-1">
                                <Badge
                                  variant="secondary"
                                  className={cn(
                                    "font-medium border cursor-pointer hover:opacity-80 transition-opacity",
                                    statusConfigs[inquiry.status].className,
                                  )}
                                >
                                  {statusConfigs[inquiry.status].label}
                                </Badge>
                              </div>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new_inquiry">
                                <Badge
                                  variant="secondary"
                                  className={cn(
                                    "font-medium border",
                                    statusConfigs.new_inquiry.className,
                                  )}
                                >
                                  {statusConfigs.new_inquiry.label}
                                </Badge>
                              </SelectItem>
                              <SelectItem value="in_progress">
                                <Badge
                                  variant="secondary"
                                  className={cn(
                                    "font-medium border",
                                    statusConfigs.in_progress.className,
                                  )}
                                >
                                  {statusConfigs.in_progress.label}
                                </Badge>
                              </SelectItem>
                              <SelectItem value="assigned">
                                <Badge
                                  variant="secondary"
                                  className={cn(
                                    "font-medium border",
                                    statusConfigs.assigned.className,
                                  )}
                                >
                                  {statusConfigs.assigned.label}
                                </Badge>
                              </SelectItem>
                              <SelectItem value="completed">
                                <Badge
                                  variant="secondary"
                                  className={cn(
                                    "font-medium border",
                                    statusConfigs.completed.className,
                                  )}
                                >
                                  {statusConfigs.completed.label}
                                </Badge>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <Badge
                            variant="secondary"
                            className={cn(
                              "font-medium border",
                              statusConfigs[inquiry.status].className,
                            )}
                          >
                            {statusConfigs[inquiry.status].label}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell className="py-4 text-center">
                      <span className="text-brand-neutral">
                        {inquiry.dateTime}
                      </span>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="flex items-center justify-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewInquiry(inquiry)}
                          className="h-8 w-8 p-0 text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/10"
                          title="View inquiry details"
                        >
                          <Eye size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </Card>

    {/* Inquiry View Sheet */}
    <InquiryView
      inquiry={selectedInquiry}
      isOpen={isViewOpen}
      onClose={handleCloseView}
      onStatusChange={onStatusChange}
    />
  </>
  );
}