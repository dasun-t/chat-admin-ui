import React, { useState, useMemo } from "react";
import {
  Search,
  RotateCcw,
  Download,
  Users,
  TrendingUp,
  Eye,
  Filter,
  Calendar,
  Globe,
  MessageCircle,
  Camera,
  ExternalLink,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { StatCard } from "./StatCard";
import { useNavbar } from "./NavbarContext";
import { cn } from "./ui/utils";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import ModernDatePicker from "./ModernDatePicker";
import ContactDetailsSheet from "./ContactDetailsSheet";
import ModernPagination from "./ModernPagination";

// Helper functions for date parsing and formatting
const parseDateForSort = (dateString: string) => {
  const [datePart, timePart] = dateString.split(" ");
  const [day, month, year] = datePart.split("/");
  return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
};

const formatContactDate = (dateString: string) => {
  return dateString; // Keep original format like "22/08/2025 13:27"
};

const renderContactLabels = (labels: string[], getLabelColor: (label: string) => string) => {
  if (!labels || labels.length === 0) {
    return (
      <span className="text-brand-neutral text-sm">
        —
      </span>
    );
  }

  return (
    <div className="flex flex-wrap gap-1">
      {labels.slice(0, 2).map((label, index) => (
        <Badge
          key={index}
          variant="outline"
          className={`text-xs ${getLabelColor(label)}`}
        >
          {label}
        </Badge>
      ))}
      {labels.length > 2 && (
        <Badge
          variant="outline"
          className="text-xs bg-gray-100 text-gray-600"
        >
          +{labels.length - 2}
        </Badge>
      )}
    </div>
  );
};

const renderSourceBadge = (source: string, getSourceIcon: (source: string) => React.ReactNode, getSourceColor: (source: string) => string) => {
  return (
    <div className="flex justify-center">
      <Badge
        variant="outline"
        className={`flex items-center gap-1 w-fit ${getSourceColor(source)}`}
      >
        {getSourceIcon(source)}
        {source}
      </Badge>
    </div>
  );
};

// ContactsTable Component
interface ContactsTableProps {
  contacts: (typeof mockContacts)[0][];
  onViewContact: (contact: (typeof mockContacts)[0]) => void;
  onSort: (field: string, direction: "asc" | "desc") => void;
  sortField: string;
  sortDirection: "asc" | "desc";
  getSourceIcon: (source: string) => React.ReactNode;
  getSourceColor: (source: string) => string;
  getLabelColor: (label: string) => string;
}

function ContactsTable({
  contacts,
  onViewContact,
  onSort,
  sortField,
  sortDirection,
  getSourceIcon,
  getSourceColor,
  getLabelColor,
}: ContactsTableProps) {
  const handleSort = (field: string) => {
    const newDirection =
      sortField === field && sortDirection === "asc" ? "desc" : "asc";
    onSort(field, newDirection);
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
    <Card className="shadow-sm border-border overflow-hidden bg-background">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-brand-secondary/50 hover:bg-brand-secondary/70 border-b border-border">
              <TableHead className="py-4 text-center">
                <Button
                  variant="ghost"
                  onClick={() => handleSort("date")}
                  className="flex items-center justify-center font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto mx-auto"
                >
                  Date & Time
                  <SortIcon field="date" />
                </Button>
              </TableHead>
              <TableHead className="py-4 text-left">
                <Button
                  variant="ghost"
                  onClick={() => handleSort("name")}
                  className="flex items-center justify-start font-semibold text-brand-neutral-dark hover:text-brand-primary p-0 h-auto"
                >
                  Name
                  <SortIcon field="name" />
                </Button>
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-left">
                Labels
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                Email
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                Contact Number
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                Source
              </TableHead>
              <TableHead className="py-4 font-semibold text-brand-neutral-dark text-center">
                More
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="w-16 h-16 bg-brand-neutral-light/20 rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-brand-neutral-light" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-brand-neutral-dark">
                        No contacts found
                      </h3>
                      <p className="text-brand-neutral max-w-md">
                        There are no contacts to display. Try adjusting your filters or check back later for new contacts.
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              contacts.map((contact) => (
                <TableRow
                  key={contact.id}
                  className="hover:bg-brand-secondary/30 transition-colors border-b border-border/50"
                >
                  <TableCell className="py-4 text-center">
                    <span className="text-brand-neutral pl-2">
                      {formatContactDate(contact.date)}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 text-left">
                    <span className="text-brand-neutral-dark">
                      {contact.name}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 text-left">
                    {renderContactLabels(contact.labels, getLabelColor)}
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    {contact.email ? (
                      <span className="text-brand-neutral-dark">
                        {contact.email}
                      </span>
                    ) : (
                      <span className="text-brand-neutral text-sm">
                        —
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <span className="text-brand-neutral-dark">
                      {contact.phone}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    {renderSourceBadge(contact.source, getSourceIcon, getSourceColor)}
                  </TableCell>

                  <TableCell className="py-4 text-center">
                    <div className="flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewContact(contact)}
                        className="h-8 w-8 p-0 text-brand-neutral hover:text-brand-primary hover:bg-brand-primary/10"
                      >
                        <Eye size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}

// Mock data for contacts and leads
const mockContacts = [
  {
    id: "1",
    name: "testing",
    email: "",
    phone: "C777234567",
    date: "22/08/2025 13:27",
    source: "Web",
    labels: [],
    customFields: {
      tag: "option1",
      Y4JEEEEEEEEEEEEEE: "ARHWRG",
    },
  },
  {
    id: "2",
    name: "test-User",
    email: "",
    phone: "C789085653",
    date: "22/08/2025 13:20",
    source: "Web",
    labels: [],
    customFields: {},
  },
  {
    id: "3",
    name: "deejaan shrimp",
    email: "",
    phone: "C837776656",
    date: "10/08/2025 16:22",
    source: "Web",
    labels: ["urgent"],
    customFields: {},
  },
  {
    id: "4",
    name: "deejaan",
    email: "",
    phone: "C778686866",
    date: "10/08/2025 06:20",
    source: "Web",
    labels: ["follow-up"],
    customFields: {},
  },
  {
    id: "5",
    name: "ree",
    email: "",
    phone: "C769888888",
    date: "25/07/2025 08:01",
    source: "Instagram",
    labels: ["potential", "social", "new"],
    customFields: {},
  },
  {
    id: "6",
    name: "Michan",
    email: "",
    phone: "C769888888",
    date: "23/07/2025 14:09",
    source: "Instagram",
    labels: ["social"],
    customFields: {},
  },
  {
    id: "7",
    name: "deejaan",
    email: "",
    phone: "C837776656",
    date: "17/07/2025 11:06",
    source: "Web",
    labels: [],
    customFields: {},
  },
  {
    id: "8",
    name: "rtt",
    email: "",
    phone: "C778464868",
    date: "17/07/2025 10:12",
    source: "Web",
    labels: [],
    customFields: {},
  },
  {
    id: "9",
    name: "deejaan",
    email: "",
    phone: "C778888888",
    date: "16/07/2025 10:35",
    source: "Web",
    labels: [],
    customFields: {},
  },
];

export default function ContactsLeadsPage() {
  const { hideNavbar } = useNavbar();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSource, setSelectedSource] = useState("all");
  const [startDate, setStartDate] = useState<Date | undefined>(
    undefined,
  );
  const [endDate, setEndDate] = useState<Date | undefined>(
    undefined,
  );
  const [selectedContact, setSelectedContact] = useState<
    (typeof mockContacts)[0] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState<string>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Filter and search logic
  const filteredContacts = useMemo(() => {
    const result = mockContacts.filter((contact) => {
      const matchesSearch =
        !searchTerm ||
        contact.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        contact.phone
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        contact.email
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesSource =
        selectedSource === "all" ||
        contact.source === selectedSource;

      // Simple date filtering (you can enhance this)
      let matchesDate = true;
      if (startDate && endDate) {
        const contactDate = new Date(
          contact.date
            .split(" ")[0]
            .split("/")
            .reverse()
            .join("-"),
        );
        matchesDate =
          contactDate >= startDate && contactDate <= endDate;
      }

      return matchesSearch && matchesSource && matchesDate;
    });

    // Reset to first page when filters change
    setCurrentPage(1);
    return result;
  }, [searchTerm, selectedSource, startDate, endDate]);

  // Sorted contacts with proper data handling
  const sortedContacts = useMemo(() => {
    return [...filteredContacts].sort((a, b) => {
      if (sortField === "date") {
        const dateA = parseDateForSort(a.date);
        const dateB = parseDateForSort(b.date);
        return sortDirection === "asc" 
          ? dateA.getTime() - dateB.getTime()
          : dateB.getTime() - dateA.getTime();
      } else if (sortField === "name") {
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();
        return sortDirection === "asc"
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      }
      return 0;
    });
  }, [filteredContacts, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(
    sortedContacts.length / pageSize,
  );
  const paginatedContacts = sortedContacts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const handleReset = () => {
    setSearchTerm("");
    setSelectedSource("all");
    setStartDate(undefined);
    setEndDate(undefined);
    setShowDateFilter(false);
    setCurrentPage(1); // Reset to first page when filtering
    setSortField("date");
    setSortDirection("desc");
  };

  const handleSort = (field: string, direction: "asc" | "desc") => {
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

  const handleExportCSV = () => {
    // Mock CSV export functionality
    console.log("Exporting CSV...");
  };

  const handleViewContact = (
    contact: (typeof mockContacts)[0],
  ) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const getSourceIcon = (source: string) => {
    switch (source.toLowerCase()) {
      case "web":
        return <Globe className="w-4 h-4" />;
      case "instagram":
        return <Camera className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  const getSourceColor = (source: string) => {
    switch (source.toLowerCase()) {
      case "web":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "instagram":
        return "bg-pink-100 text-pink-800 border-pink-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getLabelColor = (label: string) => {
    switch (label.toLowerCase()) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200";
      case "follow-up":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "potential":
        return "bg-green-100 text-green-800 border-green-200";
      case "social":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "new":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Statistics
  const totalContacts = mockContacts.length;
  const webContacts = mockContacts.filter(
    (c) => c.source === "Web",
  ).length;
  const socialContacts = mockContacts.filter(
    (c) => c.source === "Instagram",
  ).length;
  const withLabels = mockContacts.filter(
    (c) => c.labels && c.labels.length > 0,
  ).length;

  // Stats for StatCard component
  const stats = [
    {
      id: "total",
      title: "Total Contacts",
      value: totalContacts,
      icon: Users,
      bgColor: "bg-gradient-to-br from-[#006489]/10 to-[#004d6b]/10",
      color: "text-[#006489]",
      glowStyle: "0px 4px 16px 0px rgba(0,100,137,0.15), 0px 1px 4px 0px rgba(0,100,137,0.08)",
    },
    {
      id: "web",
      title: "Web Contacts",
      value: webContacts,
      icon: Globe,
      bgColor: "bg-gradient-to-br from-[#3b82f6]/10 to-[#2563eb]/10",
      color: "text-[#3b82f6]",
      glowStyle: "0px 4px 16px 0px rgba(59,130,246,0.15), 0px 1px 4px 0px rgba(59,130,246,0.08)",
    },
    {
      id: "social",
      title: "Social Contacts",
      value: socialContacts,
      icon: Camera,
      bgColor: "bg-gradient-to-br from-[#ec4899]/10 to-[#db2777]/10",
      color: "text-[#ec4899]",
      glowStyle: "0px 4px 16px 0px rgba(236,72,153,0.15), 0px 1px 4px 0px rgba(236,72,153,0.08)",
    },
    {
      id: "labeled",
      title: "Labeled Contacts",
      value: withLabels,
      icon: TrendingUp,
      bgColor: "bg-gradient-to-br from-[#10b981]/10 to-[#059669]/10",
      color: "text-[#10b981]",
      glowStyle: "0px 4px 16px 0px rgba(16,185,129,0.15), 0px 1px 4px 0px rgba(16,185,129,0.08)",
    },
  ];

  return (
    <div className="flex-1 w-full overflow-auto">
      <div className={cn("w-full space-y-6 p-4 sm:p-6 lg:p-8", hideNavbar && "pt-0")}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-2">
              Contacts & Leads
            </h1>
            <p className="text-brand-neutral">
              Stay updated with all your received contacts &
              leads.
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  Filter Contacts & Leads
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
                  value={selectedSource}
                  onValueChange={setSelectedSource}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      All Sources
                    </SelectItem>
                    <SelectItem value="Web">Web</SelectItem>
                    <SelectItem value="Instagram">
                      Instagram
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-6">
                <Input
                  placeholder="Search contacts by name, phone, or email..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="bg-background border-border"
                />
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  onClick={() =>
                    setShowDateFilter(!showDateFilter)
                  }
                  className={`flex-1 flex items-center justify-center gap-2 ${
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
                  className="flex-1 flex items-center justify-center gap-2 border-brand-primary/30 text-brand-primary bg-brand-primary/5 hover:border-brand-primary hover:bg-brand-primary/10 dark:bg-brand-primary/10 dark:hover:bg-brand-primary/15"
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
              (selectedSource && selectedSource !== "all") ||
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
                {selectedSource && selectedSource !== "all" && (
                  <Badge
                    variant="secondary"
                    className="bg-brand-primary/10 text-brand-primary"
                  >
                    Source: {selectedSource}
                  </Badge>
                )}
                {(startDate || endDate) && (
                  <Badge
                    variant="secondary"
                    className="bg-brand-primary/10 text-brand-primary"
                  >
                    Date Range
                  </Badge>
                )}
              </div>
            )}
          </div>
        </Card>

        {/* Data Table */}
        <ContactsTable
          contacts={paginatedContacts}
          onViewContact={handleViewContact}
          onSort={handleSort}
          sortField={sortField}
          sortDirection={sortDirection}
          getSourceIcon={getSourceIcon}
          getSourceColor={getSourceColor}
          getLabelColor={getLabelColor}
        />

        {/* Pagination */}
        <ModernPagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={sortedContacts.length}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />

        {/* Contact Details Modal */}
        <ContactDetailsSheet
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          contact={selectedContact}
        />
      </div>
    </div>
  );
}