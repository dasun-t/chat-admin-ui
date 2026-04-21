import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import {
  Eye,
  Users,
  Calendar,
  ChevronDown,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Send,
  User,
  X,
  Phone,
  RotateCcw,
  FileText,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import ModernPagination from "./ModernPagination";
import { cn } from "./ui/utils";

interface Campaign {
  id: string;
  name: string;
  date: string;
  time: string;
  template: string;
  contacts: number;
  awareness: number;
  engagement: number;
  conversion: number;
  status: "completed" | "active" | "scheduled" | "draft";
}

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Summer Sale Campaign",
    date: "03-09-2025",
    time: "01:51 PM",
    template: "Preview",
    contacts: 1,
    awareness: 0,
    engagement: 0,
    conversion: 0,
    status: "completed",
  },
  {
    id: "2",
    name: "Product Launch Alert",
    date: "03-09-2025",
    time: "11:57 AM",
    template: "Preview",
    contacts: 1,
    awareness: 0,
    engagement: 0,
    conversion: 0,
    status: "completed",
  },
  {
    id: "3",
    name: "Welcome Series - Part 1",
    date: "02-09-2025",
    time: "09:14 PM",
    template: "Preview",
    contacts: 1,
    awareness: 0,
    engagement: 0,
    conversion: 0,
    status: "completed",
  },
  {
    id: "4",
    name: "Flash Sale Notification",
    date: "02-09-2025",
    time: "07:18 PM",
    template: "Preview",
    contacts: 1,
    awareness: 0,
    engagement: 0,
    conversion: 0,
    status: "active",
  },
  {
    id: "5",
    name: "Customer Feedback Request",
    date: "02-09-2025",
    time: "05:21 AM",
    template: "Preview",
    contacts: 1,
    awareness: 0,
    engagement: 0,
    conversion: 0,
    status: "completed",
  },
];

const mockContacts = [
  {
    id: "1",
    name: "sprout.hari",
    phone: "+94796716116",
  },
  {
    id: "2",
    name: "John Doe",
    phone: "+1234567890",
  },
  {
    id: "3",
    name: "Jane Smith",
    phone: "+0987654321",
  },
];

export default function BroadcasterReportsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState<
    "asc" | "desc"
  >("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [selectedCampaign, setSelectedCampaign] =
    useState<Campaign | null>(null);

  // Filter and sort data
  const filteredData = useMemo(() => {
    let result = [...mockCampaigns];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (campaign) =>
          campaign.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          campaign.id
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      );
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
          case "date":
            aValue = new Date(a.date + " " + a.time);
            bValue = new Date(b.date + " " + b.time);
            break;
          case "contacts":
            aValue = a.contacts;
            bValue = b.contacts;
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
  }, [searchTerm, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const handleReset = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const handleExportCSV = () => {
    // Create CSV content
    const headers = [
      "Campaign Name",
      "Date/Time",
      "Contacts",
      "Awareness",
      "Engagement",
      "Conversion",
    ];
    const csvContent = [
      headers.join(","),
      ...filteredData.map((campaign) =>
        [
          campaign.name,
          campaign.date + " " + campaign.time,
          campaign.contacts,
          campaign.awareness + "/" + campaign.contacts,
          campaign.engagement,
          campaign.conversion,
        ].join(","),
      ),
    ].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "campaigns.csv";
    a.click();
    window.URL.revokeObjectURL(url);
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
    setCurrentPage(1);
  };

  const handlePreview = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowPreview(true);
  };

  const handleViewContacts = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowContacts(true);
  };

  const CampaignDataTable = () => {
    const [tableSortField, setTableSortField] =
      useState<string>("");
    const [tableSortDirection, setTableSortDirection] =
      useState<"asc" | "desc">("asc");

    const handleTableSort = (field: string) => {
      const newDirection =
        tableSortField === field && tableSortDirection === "asc"
          ? "desc"
          : "asc";
      setTableSortField(field);
      setTableSortDirection(newDirection);
      handleSort(field, newDirection);
    };

    const SortIcon = ({ field }: { field: string }) => {
      if (tableSortField !== field) {
        return (
          <ArrowUpDown className="ml-2 h-4 w-4 text-brand-neutral-light" />
        );
      }
      return tableSortDirection === "asc" ? (
        <ArrowUp className="ml-2 h-4 w-4 text-brand-primary" />
      ) : (
        <ArrowDown className="ml-2 h-4 w-4 text-brand-primary" />
      );
    };

    return (
      <Card className="shadow-sm border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-brand-secondary/50 hover:bg-brand-secondary/70 border-b border-border">
                <TableHead className="py-4 text-center">
                  <Button
                    variant="ghost"
                    onClick={() => handleTableSort("name")}
                    className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                  >
                    Campaign Name
                    <SortIcon field="name" />
                  </Button>
                </TableHead>
                <TableHead className="py-4 text-center">
                  <Button
                    variant="ghost"
                    onClick={() => handleTableSort("date")}
                    className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                  >
                    Date/Time
                    <SortIcon field="date" />
                  </Button>
                </TableHead>
                <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                  Template
                </TableHead>
                <TableHead className="py-4 text-center">
                  <Button
                    variant="ghost"
                    onClick={() => handleTableSort("contacts")}
                    className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                  >
                    Contacts
                    <SortIcon field="contacts" />
                  </Button>
                </TableHead>
                <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                  Awareness
                </TableHead>
                <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                  Engagement
                </TableHead>
                <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                  Conversion
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((campaign) => (
                <TableRow
                  key={campaign.id}
                  className="hover:bg-brand-secondary/30 transition-colors border-b border-border/50"
                >
                  <TableCell className="py-4 text-center">
                    <div className="font-medium text-brand-neutral-dark">
                      {campaign.name}
                    </div>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-brand-neutral-dark">
                        {campaign.date}
                      </span>
                      <span className="text-xs text-brand-neutral">
                        {campaign.time}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePreview(campaign)}
                      className="h-8 px-3 text-brand-primary border-brand-primary/30 hover:bg-brand-primary hover:text-white"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Preview
                    </Button>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleViewContacts(campaign)
                      }
                      className="h-8 px-3 text-brand-primary border-brand-primary/30 hover:bg-brand-primary hover:text-white"
                    >
                      <Users className="h-3 w-3 mr-1" />
                      View ({campaign.contacts})
                    </Button>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <span className="text-brand-neutral">
                      {campaign.awareness} / {campaign.contacts}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <span className="text-brand-neutral">
                      {campaign.engagement}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <span className="text-brand-neutral">
                      {campaign.conversion}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    );
  };

  return (
    <div className="flex-1 w-full min-h-screen">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-brand-neutral-dark">
                Campaign Reports
              </h1>
              <p className="text-brand-neutral">
                View and analyze your campaign performance data.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                  <Send className="h-6 w-6 text-brand-primary" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    24
                  </p>
                  <p className="text-sm text-brand-neutral">
                    Total Campaigns
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    1,247
                  </p>
                  <p className="text-sm text-brand-neutral">
                    Total Contacts
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    89.2%
                  </p>
                  <p className="text-sm text-brand-neutral">
                    Open Rate
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-brand-neutral-dark">
                    12.4%
                  </p>
                  <p className="text-sm text-brand-neutral">
                    Click Rate
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6 shadow-sm border-border bg-background">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-brand-primary" />
                <h3 className="font-semibold text-brand-neutral-dark">
                  Filter Campaigns
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={handleExportCSV}
                  className="flex items-center gap-2 text-brand-primary border-brand-primary/30 hover:bg-brand-primary/10"
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </Button>
              </div>
            </div>

            {/* Filter Row */}
            <div className="flex gap-3 items-end w-full">
              <div className="flex-1">
                <Input
                  placeholder="Search campaigns by name..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="bg-background border-border w-full"
                />
              </div>
              <div className="flex-shrink-0">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="border-border hover:bg-brand-secondary px-3"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
            </div>

            {/* Active filters display */}
            {searchTerm && (
              <div className="flex items-center gap-2 text-sm text-brand-neutral pt-2 border-t border-border">
                <span>Active filters:</span>
                <Badge
                  variant="secondary"
                  className="bg-brand-primary/10 text-brand-primary"
                >
                  Search: {searchTerm}
                </Badge>
              </div>
            )}
          </div>
        </Card>

        {/* Data Table */}
        <CampaignDataTable />

        {/* Pagination */}
        <ModernPagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredData.length}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />

        {/* Template Preview Modal */}
        <Dialog
          open={showPreview}
          onOpenChange={setShowPreview}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle>Template Preview</DialogTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPreview(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DialogHeader>
            <div className="py-6">
              <div className="text-center text-red-600">
                <p className="font-medium">
                  Failed to load template
                </p>
                <p className="text-sm mt-1">
                  Template content could not be displayed
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Campaign Contacts Modal */}
        <Dialog
          open={showContacts}
          onOpenChange={setShowContacts}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle>Campaign Contacts</DialogTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowContacts(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DialogHeader>
            <div className="py-4">
              <div className="mb-4">
                <Input
                  placeholder="Search by number or name..."
                  className="w-full"
                />
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {mockContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-brand-secondary/50"
                  >
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-brand-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-brand-neutral-dark">
                        {contact.name}
                      </p>
                      <p className="text-sm text-brand-neutral flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {contact.phone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}