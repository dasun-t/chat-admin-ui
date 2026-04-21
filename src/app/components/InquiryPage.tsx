import React, { useState, useMemo } from "react";
import InquiryTable from "./InquiryTable";
import ModernPagination from "./ModernPagination";
import ModernDatePicker from "./ModernDatePicker";
import { useNavbar } from "./NavbarContext";
import { cn } from "./ui/utils";
import { StatCard } from "./StatCard";
import DownloadFieldSelectorModal, {
  DownloadField,
} from "./DownloadFieldSelectorModal";
import {
  Search,
  RotateCcw,
  Download,
  Filter,
  Calendar,
  FileText,
  AlertCircle,
  Clock,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";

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
}

// Mock data
const mockInquiries: Inquiry[] = [
  {
    id: "1",
    name: "dasun",
    channel: "web",
    formName: "Welcome Contact Info Form",
    ticketId: "S3107ZS-005",
    status: "new_inquiry",
    dateTime: "31/07/2025 08:35",
    timestamp: 1722408900000,
    email: "dasun@example.com",
    phone: "+94 77 123 4567",
    message: "I'm interested in learning more about your AI chatbot solutions. Could you provide more details about pricing and features?",
    formFields: [
      { label: "Company Name", value: "Tech Innovations Ltd" },
      { label: "Industry", value: "Technology" },
      { label: "Team Size", value: "50-100 employees" },
    ],
    labels: [
      { label_id: "1", label_name: "High Priority", color: "#ef4444" },
      { label_id: "2", label_name: "Sales", color: "#3b82f6" },
    ],
    notes: [
      {
        id: "n1",
        content: "Customer seems very interested. Follow up within 24 hours.",
        createdBy: "John Doe",
        createdAt: 1722409000000,
      },
    ],
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722408900000, changedBy: "system" }
    ],
  },
  {
    id: "2",
    name: "dasun",
    channel: "whatsapp",
    formName: "Welcome Contact Info Form",
    ticketId: "S2107ZS-004",
    status: "in_progress",
    dateTime: "31/07/2025 08:58",
    timestamp: 1722410280000,
    email: "dasun.perera@example.com",
    phone: "+94 71 987 6543",
    message: "Need support with integration. Experiencing some technical issues.",
    assignedTo: "Sarah Johnson",
    labels: [
      { label_id: "3", label_name: "Support", color: "#f59e0b" },
      { label_id: "4", label_name: "Technical", color: "#8b5cf6" },
    ],
    attachments: [
      {
        id: "a1",
        name: "screenshot.png",
        type: "image",
        url: "screenshot.png",
        size: "2.4 MB",
      },
    ],
    notes: [
      {
        id: "n2",
        content: "Started investigating the integration issue. Waiting for more details from customer.",
        createdBy: "Sarah Johnson",
        createdAt: 1722410500000,
      },
    ],
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722410280000, changedBy: "system" },
      { status: "in_progress", changedAt: 1722410400000, changedBy: "Sarah Johnson" }
    ],
  },
  {
    id: "3",
    name: "dasun",
    channel: "messenger",
    formName: "Welcome Contact Info Form",
    ticketId: "S3107ZS-003",
    status: "completed",
    dateTime: "31/07/2025 08:58",
    timestamp: 1722410280000,
    email: "contact@example.com",
    message: "Just wanted to say thank you for the excellent customer service!",
    assignedTo: "Mike Chen",
    labels: [
      { label_id: "5", label_name: "Feedback", color: "#10b981" },
    ],
    notes: [
      {
        id: "n3",
        content: "Customer was very satisfied with our response time and support quality.",
        createdBy: "Mike Chen",
        createdAt: 1722410550000,
      },
    ],
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722410280000, changedBy: "system" },
      { status: "assigned", changedAt: 1722410400000, changedBy: "Mike Chen" },
      { status: "completed", changedAt: 1722410600000, changedBy: "Mike Chen" }
    ],
  },
  {
    id: "4",
    name: "dasun",
    channel: "instagram",
    formName: "Welcome Contact Info Form",
    ticketId: "S3107ZS-002",
    status: "new_inquiry",
    dateTime: "31/07/2025 08:55",
    timestamp: 1722410100000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722410100000, changedBy: "system" }
    ],
  },
  {
    id: "5",
    name: "dasun",
    channel: "web",
    formName: "Welcome Contact Info Form",
    ticketId: "S3107ZS-001",
    status: "completed",
    dateTime: "31/07/2025 08:55",
    timestamp: 1722410100000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722410100000, changedBy: "system" },
      { status: "completed", changedAt: 1722410500000, changedBy: "agent" }
    ],
  },
  {
    id: "6",
    name: "dasun",
    channel: "whatsapp",
    formName: "Welcome Contact Info Form",
    ticketId: "S3007ZS-013",
    status: "new_inquiry",
    dateTime: "30/07/2025 16:50",
    timestamp: 1722349800000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722349800000, changedBy: "system" }
    ],
  },
  {
    id: "7",
    name: "dasun",
    channel: "web",
    formName: "Welcome Contact Info Form",
    ticketId: "S3007ZS-012",
    status: "assigned",
    dateTime: "30/07/2025 16:33",
    timestamp: 1722349780000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722349780000, changedBy: "system" },
      { status: "assigned", changedAt: 1722349900000, changedBy: "manager" }
    ],
  },
  {
    id: "8",
    name: "dasun",
    channel: "messenger",
    formName: "Welcome Contact Info Form",
    ticketId: "S3007ZS-011",
    status: "completed",
    dateTime: "30/07/2025 16:20",
    timestamp: 1722349200000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722349200000, changedBy: "system" },
      { status: "in_progress", changedAt: 1722349300000, changedBy: "agent" },
      { status: "completed", changedAt: 1722349500000, changedBy: "agent" }
    ],
  },
  {
    id: "9",
    name: "dasun",
    channel: "instagram",
    formName: "Welcome Contact Info Form",
    ticketId: "S3007ZS-010",
    status: "new_inquiry",
    dateTime: "30/07/2025 15:58",
    timestamp: 1722348880000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722348880000, changedBy: "system" }
    ],
  },
  {
    id: "10",
    name: "dasun",
    channel: "web",
    formName: "Welcome Contact Info Form",
    ticketId: "S3007ZS-009",
    status: "completed",
    dateTime: "30/07/2025 13:16",
    timestamp: 1722339360000,
    statusHistory: [
      { status: "new_inquiry", changedAt: 1722339360000, changedBy: "system" },
      { status: "completed", changedAt: 1722339600000, changedBy: "agent" }
    ],
  },
];

export default function InquiryPage() {
  const { hideNavbar } = useNavbar();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState<
    "asc" | "desc"
  >("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChannel, setSelectedChannel] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [inquiries, setInquiries] = useState<Inquiry[]>(mockInquiries);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  // Helper functions for status management
  const getStatusColor = (status: Inquiry["status"]) => {
    switch (status) {
      case "new_inquiry":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "in_progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "assigned":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusLabel = (status: Inquiry["status"]) => {
    switch (status) {
      case "new_inquiry":
        return "New Inquiry";
      case "in_progress":
        return "In Progress";
      case "assigned":
        return "Assigned";
      case "completed":
        return "Completed";
      default:
        return status;
    }
  };

  const handleStatusChange = (inquiryId: string, newStatus: Inquiry["status"]) => {
    setInquiries(prev => 
      prev.map(inquiry => {
        if (inquiry.id === inquiryId) {
          const statusHistory = inquiry.statusHistory || [];
          return {
            ...inquiry,
            status: newStatus,
            statusHistory: [
              ...statusHistory,
              {
                status: newStatus,
                changedAt: Date.now(),
                changedBy: "current_user" // In real app, this would be the logged-in user
              }
            ]
          };
        }
        return inquiry;
      })
    );
  };

  // Filter and sort data
  const filteredData = useMemo(() => {
    let result = [...inquiries];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (inquiry) =>
          inquiry.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          inquiry.ticketId
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          inquiry.formName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      );
    }

    // Apply channel filter
    if (selectedChannel && selectedChannel !== "all") {
      result = result.filter(
        (inquiry) => inquiry.channel === selectedChannel,
      );
    }

    // Apply status filter
    if (selectedStatus && selectedStatus !== "all") {
      result = result.filter(
        (inquiry) => inquiry.status === selectedStatus,
      );
    }

    // Apply date filters
    if (startDate || endDate) {
      result = result.filter((inquiry) => {
        const inquiryDate = new Date(inquiry.timestamp);
        const start = startDate
          ? new Date(startDate)
          : new Date(0);
        const end = endDate ? new Date(endDate) : new Date();
        return inquiryDate >= start && inquiryDate <= end;
      });
    }

    // Apply sorting
    if (sortField) {
      result.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        switch (sortField) {
          case "name":
            aValue = a.name;
            bValue = b.name;
            break;
          case "ticketId":
            aValue = a.ticketId;
            bValue = b.ticketId;
            break;
          case "dateTime":
            aValue = a.timestamp;
            bValue = b.timestamp;
            break;
          default:
            return 0;
        }

        if (typeof aValue === "string") {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (sortDirection === "asc") {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }

    return result;
  }, [
    inquiries,
    searchTerm,
    selectedChannel,
    selectedStatus,
    startDate,
    endDate,
    sortField,
    sortDirection,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const handleReset = () => {
    setSearchTerm("");
    setSelectedChannel("all");
    setSelectedStatus("all");
    setStartDate(undefined);
    setEndDate(undefined);
    setShowDateFilter(false);
    setCurrentPage(1);
  };

  // Generate downloadable fields from inquiry data
  const downloadableFields = useMemo((): DownloadField[] => {
    const fields: DownloadField[] = [];

    // Table fields - always available
    fields.push(
      { id: "name", label: "Name", category: "table", selected: true },
      { id: "channel", label: "Channel", category: "table", selected: true },
      { id: "formName", label: "Form Name", category: "table", selected: true },
      { id: "ticketId", label: "Ticket ID", category: "table", selected: true },
      { id: "status", label: "Status", category: "table", selected: true },
      { id: "dateTime", label: "Date and Time", category: "table", selected: true },
      { id: "assignedTo", label: "Assigned To", category: "table", selected: true }
    );

    // Customer detail fields
    fields.push(
      { id: "email", label: "Email", category: "customer", selected: true },
      { id: "phone", label: "Phone", category: "customer", selected: true },
      { id: "message", label: "Message", category: "customer", selected: true }
    );

    // Collect all unique form fields from filtered data
    const formFieldLabels = new Set<string>();
    filteredData.forEach((inquiry) => {
      inquiry.formFields?.forEach((field) => {
        formFieldLabels.add(field.label);
      });
    });

    // Add form fields
    formFieldLabels.forEach((label) => {
      fields.push({
        id: `form_${label.toLowerCase().replace(/\s+/g, "_")}`,
        label,
        category: "form",
        selected: true,
      });
    });

    return fields;
  }, [filteredData]);

  const handleOpenDownloadModal = () => {
    setShowDownloadModal(true);
  };

  const handleDownload = (selectedFields: DownloadField[]) => {
    console.log("Downloading with selected fields:", selectedFields);

    // Create headers from selected fields
    const headers = selectedFields.map((field) => field.label);

    // Generate CSV rows
    const rows = filteredData.map((inquiry) => {
      return selectedFields.map((field) => {
        // Handle table fields
        if (field.category === "table") {
          switch (field.id) {
            case "name":
              return inquiry.name || "";
            case "channel":
              return inquiry.channel || "";
            case "formName":
              return inquiry.formName || "";
            case "ticketId":
              return inquiry.ticketId || "";
            case "status":
              return getStatusLabel(inquiry.status);
            case "dateTime":
              return inquiry.dateTime || "";
            case "assignedTo":
              return inquiry.assignedTo || "";
            default:
              return "";
          }
        }

        // Handle customer detail fields
        if (field.category === "customer") {
          switch (field.id) {
            case "email":
              return inquiry.email || "";
            case "phone":
              return inquiry.phone || "";
            case "message":
              return inquiry.message || "";
            default:
              return "";
          }
        }

        // Handle form fields
        if (field.category === "form") {
          const formField = inquiry.formFields?.find(
            (f) => f.label === field.label
          );
          return formField ? formField.value : "";
        }

        return "";
      });
    });

    // Escape CSV values (handle commas and quotes)
    const escapeCSV = (value: string) => {
      if (value.includes(",") || value.includes('"') || value.includes("\n")) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    };

    // Create CSV content
    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    // Generate timestamp for filename
    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, "-")
      .slice(0, -5);

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inquiries_${timestamp}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    // Close modal
    setShowDownloadModal(false);
  };

  const handleExportCSV = () => {
    handleOpenDownloadModal();
  };

  const handleSort = (
    field: string,
    direction: "asc" | "desc",
  ) => {
    setSortField(field);
    setSortDirection(direction);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  // Calculate stats from existing data
  const stats = useMemo(() => {
    const today = new Date();
    const todayString = today.toLocaleDateString('en-GB'); // Format: DD/MM/YYYY
    
    const totalInquiries = inquiries.length;
    const newInquiries = inquiries.filter(inquiry => inquiry.status === "new_inquiry").length;
    const activeInquiries = inquiries.filter(inquiry => 
      inquiry.status === "in_progress" || inquiry.status === "assigned"
    ).length;
    
    // Count inquiries completed today
    const completedToday = inquiries.filter(inquiry => {
      if (inquiry.status === "completed") {
        const inquiryDateString = inquiry.dateTime.split(' ')[0]; // Get date part
        return inquiryDateString === todayString;
      }
      return false;
    }).length;

    return [
      {
        id: "new",
        title: "New Inquiries",
        value: newInquiries,
        icon: AlertCircle,
        bgColor: "bg-gradient-to-br from-[#f59e0b]/10 to-[#d97706]/10",
        color: "text-[#f59e0b]",
        glowStyle: "0px 4px 16px 0px rgba(245,158,11,0.15), 0px 1px 4px 0px rgba(245,158,11,0.08)",
        valueColor: "text-[#f59e0b]",
      },
      {
        id: "active",
        title: "Active Inquiries",
        value: activeInquiries,
        icon: Clock,
        bgColor: "bg-gradient-to-br from-[#3b82f6]/10 to-[#2563eb]/10",
        color: "text-[#3b82f6]",
        glowStyle: "0px 4px 16px 0px rgba(59,130,246,0.15), 0px 1px 4px 0px rgba(59,130,246,0.08)",
        valueColor: "text-[#3b82f6]",
      },
      {
        id: "total",
        title: "Total Inquiries",
        value: totalInquiries,
        icon: FileText,
        bgColor: "bg-gradient-to-br from-[#006489]/10 to-[#004d6b]/10",
        color: "text-[#006489]",
        glowStyle: "0px 4px 16px 0px rgba(0,100,137,0.15), 0px 1px 4px 0px rgba(0,100,137,0.08)",
      },
      {
        id: "completed-today",
        title: "Completed Today",
        value: completedToday,
        icon: CheckCircle,
        bgColor: "bg-gradient-to-br from-[#10b981]/10 to-[#059669]/10",
        color: "text-[#10b981]",
        glowStyle: "0px 4px 16px 0px rgba(16,185,129,0.15), 0px 1px 4px 0px rgba(16,185,129,0.08)",
        valueColor: "text-[#10b981]",
      },
    ];
  }, [inquiries]);

  return (
    <div className="flex-1 w-full min-h-screen">
      <div className={cn("w-full p-4 sm:p-6 lg:p-8", hideNavbar && "pt-0")}>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-brand-neutral-dark">
                Inquiry Manager
              </h1>
              <p className="text-brand-neutral">
                Streamline and track all your inquiries with
                ease.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6 shadow-sm border-border bg-background">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-brand-primary" />
                <h3 className="font-semibold text-brand-neutral-dark">
                  Filter Inquiries
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={handleExportCSV}
                  className="flex items-center gap-2 text-brand-primary border-brand-primary/30 hover:bg-brand-primary/10"
                >
                  <Download className="w-4 h-4" />
                  Download List
                </Button>
              </div>
            </div>

            {/* Main Filter Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-2">
                <Select
                  value={selectedChannel}
                  onValueChange={setSelectedChannel}
                >
                  <SelectTrigger className="bg-white border-border w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      All Channels
                    </SelectItem>
                    <SelectItem value="web">Web</SelectItem>
                    <SelectItem value="whatsapp">
                      WhatsApp
                    </SelectItem>
                    <SelectItem value="messenger">
                      Messenger
                    </SelectItem>
                    <SelectItem value="instagram">
                      Instagram
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Select
                  value={selectedStatus}
                  onValueChange={setSelectedStatus}
                >
                  <SelectTrigger className="bg-white border-border w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      All Status
                    </SelectItem>
                    <SelectItem value="new_inquiry">
                      New Inquiry
                    </SelectItem>
                    <SelectItem value="in_progress">
                      In Progress
                    </SelectItem>
                    <SelectItem value="assigned">
                      Assigned
                    </SelectItem>
                    <SelectItem value="completed">
                      Completed
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-5">
                <Input
                  placeholder="Search by name, ticket ID, or form..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="bg-white border-border w-full"
                />
              </div>

              <div className="md:col-span-3 flex gap-2">
                <Button
                  variant="outline"
                  onClick={() =>
                    setShowDateFilter(!showDateFilter)
                  }
                  className={`flex items-center gap-2 flex-1 ${
                    showDateFilter
                      ? "bg-brand-primary/10 text-brand-primary border-brand-primary/30"
                      : ""
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  {showDateFilter
                    ? "Hide Date Filter"
                    : "Show Date Filter"}
                </Button>

                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="flex items-center gap-2 flex-1 border-border hover:bg-brand-secondary"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
              </div>
            </div>

            {/* Advanced Date Filter */}
            {showDateFilter && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                    Start Date
                  </label>
                  <ModernDatePicker
                    value={startDate}
                    onChange={setStartDate}
                    placeholder="Select start date..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                    End Date
                  </label>
                  <ModernDatePicker
                    value={endDate}
                    onChange={setEndDate}
                    placeholder="Select end date..."
                  />
                </div>
              </div>
            )}

            {/* Active filters display */}
            {(searchTerm ||
              (selectedChannel && selectedChannel !== "all") ||
              (selectedStatus && selectedStatus !== "all") ||
              startDate ||
              endDate) && (
              <div className="flex items-center gap-2 text-sm text-brand-neutral pt-2 border-t border-border">
                <span>Active filters:</span>
                {searchTerm && (
                  <Badge
                    variant="secondary"
                    className="bg-brand-primary/10 text-brand-primary"
                  >
                    Search: {searchTerm}
                  </Badge>
                )}
                {selectedChannel &&
                  selectedChannel !== "all" && (
                    <Badge
                      variant="secondary"
                      className="bg-brand-primary/10 text-brand-primary"
                    >
                      Channel: {selectedChannel.charAt(0).toUpperCase() + selectedChannel.slice(1)}
                    </Badge>
                  )}
                {selectedStatus && selectedStatus !== "all" && (
                  <Badge
                    variant="secondary"
                    className="bg-brand-primary/10 text-brand-primary"
                  >
                    Status: {getStatusLabel(selectedStatus as Inquiry["status"])}
                  </Badge>
                )}
                {(startDate || endDate) && (
                  <Badge
                    variant="secondary"
                    className="bg-brand-primary/10 text-brand-primary"
                  >
                    {startDate && endDate
                      ? `${startDate.toLocaleDateString('en-GB')} - ${endDate.toLocaleDateString('en-GB')}`
                      : startDate
                      ? `From: ${startDate.toLocaleDateString('en-GB')}`
                      : `Until: ${endDate?.toLocaleDateString('en-GB')}`}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </Card>

        {/* Inquiry Table */}
        <InquiryTable
          data={paginatedData}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onSort={handleSort}
          onStatusChange={handleStatusChange}
        />

        {/* Pagination */}
        <ModernPagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredData.length}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>

      {/* Download Field Selector Modal */}
      <DownloadFieldSelectorModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
        onDownload={handleDownload}
        fields={downloadableFields}
      />
    </div>
  );
}