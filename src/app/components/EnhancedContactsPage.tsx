import React, { useState, useMemo } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import {
  Search,
  Plus,
  Upload,
  MoreHorizontal,
  Edit,
  Trash2,
  UserPlus,
  Users,
  Download,
  FileText,
  X,
  Filter,
  Star,
  Clock,
  TrendingUp,
  AlertCircle,
  Eye,
  CheckSquare,
  Square,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  groups: string[];
  created: string;
  email?: string;
  notes?: string;
  lastSeen?: string;
  status?: "online" | "offline" | "away";
  isFavorite?: boolean;
  responseRate?: number;
  lastCampaign?: string;
  isEligible?: boolean;
}

interface Group {
  id: string;
  name: string;
  description?: string;
  contactCount: number;
  created: string;
  memberIds: string[];
  type: "static" | "dynamic";
  responseRate?: number;
  lastUsed?: string;
}

export default function EnhancedContactsPage() {
  const [activeTab, setActiveTab] = useState("contacts");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [filterBy, setFilterBy] = useState("all");
  const [viewMode, setViewMode] = useState<"table" | "grid">(
    "table",
  );
  const [selectedContacts, setSelectedContacts] = useState<
    string[]
  >([]);
  const [bulkSelectMode, setBulkSelectMode] = useState(false);
  const [showAddContactDialog, setShowAddContactDialog] =
    useState(false);
  const [showImportDialog, setShowImportDialog] =
    useState(false);
  const [showCreateGroupDialog, setShowCreateGroupDialog] =
    useState(false);

  // Enhanced mock data
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: "1",
      name: "John Doe",
      phoneNumber: "+1 234 567 8901",
      groups: ["VIP Customers", "Newsletter"],
      created: "2024-01-15",
      email: "john.doe@example.com",
      notes: "Premium customer",
      lastSeen: "2 hours ago",
      status: "online",
      isFavorite: true,
      responseRate: 85,
      lastCampaign: "2024-01-20",
      isEligible: true,
    },
    {
      id: "2",
      name: "Sarah Smith",
      phoneNumber: "+1 234 567 8902",
      groups: ["Newsletter"],
      created: "2024-01-20",
      email: "sarah.smith@example.com",
      lastSeen: "5 minutes ago",
      status: "online",
      responseRate: 92,
      isEligible: true,
    },
    {
      id: "3",
      name: "Mike Johnson",
      phoneNumber: "+1 234 567 8903",
      groups: ["VIP Customers"],
      created: "2024-01-25",
      email: "mike.johnson@example.com",
      notes: "Frequent buyer",
      lastSeen: "1 day ago",
      status: "offline",
      responseRate: 78,
      isEligible: true,
    },
    {
      id: "4",
      name: "Emily Davis",
      phoneNumber: "+1 234 567 8904",
      groups: [],
      created: "2024-02-01",
      email: "emily.davis@example.com",
      lastSeen: "3 hours ago",
      status: "away",
      responseRate: 45,
      isEligible: false,
    },
    {
      id: "5",
      name: "Alex Chen",
      phoneNumber: "+1 234 567 8905",
      groups: ["VIP Customers"],
      created: "2024-02-05",
      email: "alex.chen@example.com",
      notes: "Long-time customer",
      lastSeen: "30 minutes ago",
      status: "online",
      isFavorite: true,
      responseRate: 88,
      isEligible: true,
    },
  ]);

  const [groups, setGroups] = useState<Group[]>([
    {
      id: "1",
      name: "VIP Customers",
      description: "High-value customers with premium status",
      contactCount: 3,
      created: "2024-01-10",
      memberIds: ["1", "3", "5"],
      type: "static",
      responseRate: 84,
      lastUsed: "2024-01-22",
    },
    {
      id: "2",
      name: "Newsletter",
      description: "Subscribers to our newsletter",
      contactCount: 2,
      created: "2024-01-12",
      memberIds: ["1", "2"],
      type: "static",
      responseRate: 88,
      lastUsed: "2024-01-20",
    },
    {
      id: "3",
      name: "Promotions",
      description: "Customers interested in promotional offers",
      contactCount: 0,
      created: "2024-02-01",
      memberIds: [],
      type: "dynamic",
    },
  ]);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    groups: [] as string[],
    notes: "",
  });

  // Group form state
  const [groupForm, setGroupForm] = useState({
    name: "",
    description: "",
    selectedContacts: [] as string[],
  });

  // Filter and sort contacts
  const filteredContacts = useMemo(() => {
    let filtered = contacts.filter((contact) => {
      const matchesSearch =
        contact.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        contact.phoneNumber.includes(searchQuery) ||
        contact.email
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesGroup =
        selectedGroup === "all" ||
        contact.groups.includes(selectedGroup);

      const matchesFilter = (() => {
        switch (filterBy) {
          case "favorites":
            return contact.isFavorite;
          case "recent":
            return (
              contact.lastSeen &&
              Date.now() - new Date(contact.created).getTime() <
                7 * 24 * 60 * 60 * 1000
            );
          case "high-response":
            return (contact.responseRate || 0) > 70;
          case "eligible":
            return contact.isEligible;
          default:
            return true;
        }
      })();

      return matchesSearch && matchesGroup && matchesFilter;
    });

    // Sort contacts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "recent":
          return (
            new Date(b.created).getTime() -
            new Date(a.created).getTime()
          );
        case "response-rate":
          return (b.responseRate || 0) - (a.responseRate || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [contacts, searchQuery, selectedGroup, filterBy, sortBy]);

  // Helper functions
  const getContactInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const toggleContactSelection = (contactId: string) => {
    setSelectedContacts((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId],
    );
  };

  const selectAllFiltered = () => {
    const eligibleIds = filteredContacts
      .filter((c) => c.isEligible)
      .map((c) => c.id);
    setSelectedContacts([
      ...new Set([...selectedContacts, ...eligibleIds]),
    ]);
  };

  // Calculate selection state for the header checkbox
  const getHeaderCheckboxState = () => {
    const eligibleContacts = filteredContacts.filter(
      (c) => c.isEligible,
    );
    const selectedEligibleContacts = eligibleContacts.filter(
      (c) => selectedContacts.includes(c.id),
    );

    if (eligibleContacts.length === 0) {
      return { checked: false, indeterminate: false };
    }

    const allSelected =
      selectedEligibleContacts.length ===
      eligibleContacts.length;
    const someSelected = selectedEligibleContacts.length > 0;

    return {
      checked: allSelected,
      indeterminate: someSelected && !allSelected,
    };
  };

  // Toggle all/none selection for eligible contacts
  const toggleAllSelection = () => {
    const eligibleContacts = filteredContacts.filter(
      (c) => c.isEligible,
    );
    const eligibleIds = eligibleContacts.map((c) => c.id);
    const selectedEligibleIds = eligibleIds.filter((id) =>
      selectedContacts.includes(id),
    );

    if (selectedEligibleIds.length === eligibleIds.length) {
      // All are selected, so deselect all eligible contacts
      setSelectedContacts(
        selectedContacts.filter(
          (id) => !eligibleIds.includes(id),
        ),
      );
    } else {
      // Not all are selected, so select all eligible contacts
      setSelectedContacts([
        ...new Set([...selectedContacts, ...eligibleIds]),
      ]);
    }
  };

  const clearSelection = () => {
    setSelectedContacts([]);
  };

  const toggleFavorite = (contactId: string) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === contactId
          ? { ...contact, isFavorite: !contact.isFavorite }
          : contact,
      ),
    );
  };

  const handleAddContact = () => {
    if (contactForm.name && contactForm.phoneNumber) {
      const newContact: Contact = {
        id: Date.now().toString(),
        name: contactForm.name,
        phoneNumber: contactForm.phoneNumber,
        groups: contactForm.groups,
        created: new Date().toISOString().split("T")[0],
        email: contactForm.email || undefined,
        notes: contactForm.notes || undefined,
        lastSeen: "Just now",
        status: "online",
        isEligible: true,
      };

      setContacts([...contacts, newContact]);
      setContactForm({
        name: "",
        phoneNumber: "",
        email: "",
        groups: [],
        notes: "",
      });
      setShowAddContactDialog(false);
    }
  };

  const handleDeleteContact = (contactId: string) => {
    setContacts(contacts.filter((c) => c.id !== contactId));
    setSelectedContacts(
      selectedContacts.filter((id) => id !== contactId),
    );
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "online":
        return (
          <div className="w-2 h-2 bg-green-500 rounded-full" />
        );
      case "away":
        return (
          <div className="w-2 h-2 bg-yellow-500 rounded-full" />
        );
      default:
        return (
          <div className="w-2 h-2 bg-gray-300 rounded-full" />
        );
    }
  };

  return (
    <TooltipProvider>
      <div className="flex-1 w-full h-full relative">
        <div className="w-full relative z-10 h-full flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-6 lg:p-8 pb-0">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-brand-neutral-dark">
                  Contact Management
                </h1>
                <p className="text-brand-neutral mt-1">
                  Manage your contacts and organize them into
                  groups for targeted campaigns
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-brand-primary/5 py-2 px-2 border border-brand-primary/30 text-brand-primary">
                  {contacts.length} Total Contacts
                </Badge>
                <Badge className="bg-emerald-100 py-2 px-2 text-emerald-500 border border-emerald-500 ">
                  {contacts.filter((c) => c.isEligible).length}{" "}
                  Eligible
                </Badge>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 pt-0 overflow-auto scrollbar-thin">
            {/* Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <div className="flex items-center justify-between mb-6">
                <TabsList className="bg-background p-1">
                  <TabsTrigger
                    value="contacts"
                    className="px-4 py-2 "
                  >
                    Contacts ({contacts.length})
                  </TabsTrigger>
                  <TabsTrigger
                    value="groups"
                    className="px-4 py-2"
                  >
                    Groups ({groups.length})
                  </TabsTrigger>
                </TabsList>

                {/* Bulk Actions */}
                {selectedContacts.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Badge className="bg-slate-600 hover:bg-slate-700 text-white border-0 shadow-sm">
                      {selectedContacts.length} selected
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearSelection}
                    >
                      Clear Selection
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                    >
                      Delete Selected
                    </Button>
                  </div>
                )}
              </div>

              {/* Contacts Tab */}
              <TabsContent
                value="contacts"
                className="space-y-6"
              >
                <Card>
                  {/* Enhanced Controls Bar */}
                  <CardHeader className="pb-4">
                    <div className="flex flex-col lg:flex-row gap-4 justify-between">
                      {/* Action Buttons */}
                      <div className="flex gap-3 ">
                        <Dialog
                          open={showAddContactDialog}
                          onOpenChange={setShowAddContactDialog}
                        >
                          <DialogTrigger asChild>
                            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white">
                              <Plus className="w-4 h-4 mr-2" />
                              Add Contact
                            </Button>
                          </DialogTrigger>
                        </Dialog>

                        <Button
                          variant="outline"
                          className="border-gray-300 hover:bg-muted/50"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Import CSV
                        </Button>

                        <Button
                          variant="outline"
                          onClick={() =>
                            setBulkSelectMode(!bulkSelectMode)
                          }
                          className={
                            bulkSelectMode
                              ? "bg-brand-primary text-white"
                              : ""
                          }
                        >
                          <CheckSquare className="w-4 h-4 mr-2" />
                          Bulk Select
                        </Button>
                      </div>

                      {/* Search and Filters */}
                      <div className="flex  gap-3">
                        <div className="relative flex-1 max-w-sm">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input
                            placeholder="Search contacts..."
                            value={searchQuery}
                            onChange={(e) =>
                              setSearchQuery(e.target.value)
                            }
                            className="pl-10 border-gray-300 focus:border-brand-primary"
                          />
                        </div>

                        <Select
                          value={filterBy}
                          onValueChange={setFilterBy}
                        >
                          <SelectTrigger className="w-40">
                            <Filter className="w-4 h-4 mr-2" />
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">
                              All Contacts
                            </SelectItem>
                            <SelectItem value="favorites">
                              Favorites
                            </SelectItem>
                            <SelectItem value="recent">
                              Recent
                            </SelectItem>
                            <SelectItem value="high-response">
                              High Response
                            </SelectItem>
                            <SelectItem value="eligible">
                              Eligible
                            </SelectItem>
                          </SelectContent>
                        </Select>

                        <Select
                          value={selectedGroup}
                          onValueChange={setSelectedGroup}
                        >
                          <SelectTrigger className="w-48">
                            <SelectValue placeholder="All Groups" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">
                              All Groups
                            </SelectItem>
                            {groups.map((group) => (
                              <SelectItem
                                key={group.id}
                                value={group.name}
                              >
                                {group.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Select
                          value={sortBy}
                          onValueChange={setSortBy}
                        >
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="name">
                              Sort by Name
                            </SelectItem>
                            <SelectItem value="recent">
                              Recent
                            </SelectItem>
                            <SelectItem value="response-rate">
                              Response Rate
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    {/* Table */}
                    <div className="overflow-x-auto">
                      {filteredContacts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16">
                          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <UserPlus className="w-10 h-10 text-gray-400" />
                          </div>
                          <h3 className="text-lg font-medium text-gray-900 mb-2">
                            No contacts found
                          </h3>
                          <p className="text-gray-500 text-center max-w-sm">
                            {searchQuery
                              ? "Try adjusting your search terms or filters."
                              : "Get started by adding your first contact."}
                          </p>
                          {!searchQuery && (
                            <Button
                              onClick={() =>
                                setShowAddContactDialog(true)
                              }
                              className="mt-4 bg-brand-primary hover:bg-brand-primary-dark"
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Add Your First Contact
                            </Button>
                          )}
                        </div>
                      ) : (
                        <table className="w-full">
                          <thead className="bg-muted/50 border-b border-gray-200">
                            <tr>
                              {bulkSelectMode && (
                                <th className="text-left py-4 px-6 w-12">
                                  <Checkbox
                                    checked={
                                      getHeaderCheckboxState()
                                        .checked
                                    }
                                    indeterminate={
                                      getHeaderCheckboxState()
                                        .indeterminate
                                    }
                                    onCheckedChange={
                                      toggleAllSelection
                                    }
                                  />
                                </th>
                              )}
                              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Contact
                              </th>
                              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Phone Number
                              </th>
                              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Groups
                              </th>
                              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Performance
                              </th>
                              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {filteredContacts.map((contact) => (
                              <tr
                                key={contact.id}
                                className={`hover:bg-muted/50 transition-colors ${
                                  selectedContacts.includes(
                                    contact.id,
                                  )
                                    ? "bg-brand-primary/5"
                                    : ""
                                } ${!contact.isEligible ? "opacity-60" : ""}`}
                              >
                                {bulkSelectMode && (
                                  <td className="py-4 px-6">
                                    <Checkbox
                                      checked={selectedContacts.includes(
                                        contact.id,
                                      )}
                                      onCheckedChange={() =>
                                        toggleContactSelection(
                                          contact.id,
                                        )
                                      }
                                      disabled={
                                        !contact.isEligible
                                      }
                                    />
                                  </td>
                                )}
                                <td className="py-4 px-6">
                                  <div className="flex items-center">
                                    <Avatar className="w-10 h-10 mr-3">
                                      <AvatarFallback>
                                        {getContactInitials(
                                          contact.name,
                                        )}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <div className="font-medium text-gray-900">
                                          {contact.name}
                                        </div>
                                        {contact.isFavorite && (
                                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                        )}
                                        {!contact.isEligible && (
                                          <Tooltip>
                                            <TooltipTrigger>
                                              <AlertCircle className="w-3 h-3 text-orange-500" />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                              <p>
                                                Not eligible for
                                                campaigns
                                              </p>
                                            </TooltipContent>
                                          </Tooltip>
                                        )}
                                      </div>
                                      {contact.email && (
                                        <div className="text-sm text-gray-500">
                                          {contact.email}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="py-4 px-6 text-gray-900">
                                  {contact.phoneNumber}
                                </td>
                                <td className="py-4 px-6">
                                  <div className="flex flex-wrap gap-1">
                                    {contact.groups.length >
                                    0 ? (
                                      contact.groups.map(
                                        (group) => (
                                          <Badge
                                            key={group}
                                            className="bg-blue-100 p-1 px-2 text-blue-500 border-0 "
                                          >
                                            {group}
                                          </Badge>
                                        ),
                                      )
                                    ) : (
                                      <span className="text-gray-400 text-sm">
                                        No groups
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="py-4 px-6">
                                  <div className="flex items-center gap-2">
                                    {getStatusBadge(
                                      contact.status,
                                    )}
                                    <span className="text-sm text-gray-500 flex items-center gap-1">
                                      <Clock className="w-3 h-3" />
                                      {contact.lastSeen}
                                    </span>
                                  </div>
                                </td>
                                <td className="py-4 px-6">
                                  {contact.responseRate && (
                                    <div className="flex items-center gap-1">
                                      <TrendingUp className="w-3 h-3 text-green-600" />
                                      <span className="text-sm text-green-600">
                                        {contact.responseRate}%
                                      </span>
                                    </div>
                                  )}
                                </td>
                                <td className="py-4 px-6">
                                  <div className="flex items-center gap-2">
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() =>
                                            toggleFavorite(
                                              contact.id,
                                            )
                                          }
                                          className="h-8 w-8 p-0"
                                        >
                                          <Star
                                            className={`w-4 h-4 ${
                                              contact.isFavorite
                                                ? "text-yellow-500 fill-current"
                                                : "text-gray-400"
                                            }`}
                                          />
                                        </Button>
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          {contact.isFavorite
                                            ? "Remove from"
                                            : "Add to"}{" "}
                                          favorites
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>

                                    <DropdownMenu>
                                      <DropdownMenuTrigger
                                        asChild
                                      >
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          className="h-8 w-8 p-0"
                                        >
                                          <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                        <DropdownMenuItem>
                                          <Edit className="w-4 h-4 mr-2" />
                                          Edit Contact
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                          <Eye className="w-4 h-4 mr-2" />
                                          View Details
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                          onClick={() =>
                                            handleDeleteContact(
                                              contact.id,
                                            )
                                          }
                                          className="text-red-600 focus:text-red-600"
                                        >
                                          <Trash2 className="w-4 h-4 mr-2" />
                                          Delete Contact
                                        </DropdownMenuItem>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Groups Tab - Simplified for now */}
              <TabsContent value="groups" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Contact Groups</CardTitle>
                      <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Group
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {groups.map((group) => (
                        <Card
                          key={group.id}
                          className="hover:shadow-md transition-shadow"
                        >
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                                  <Users className="w-5 h-5 text-brand-primary" />
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900">
                                    {group.name}
                                  </h4>
                                  <p className="text-sm text-gray-500">
                                    {group.contactCount}{" "}
                                    contacts
                                  </p>
                                </div>
                              </div>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0"
                                  >
                                    <MoreHorizontal className="w-4 h-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Group
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Members
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-red-600 focus:text-red-600">
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete Group
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                            {group.description && (
                              <p className="text-sm text-gray-600 mb-3">
                                {group.description}
                              </p>
                            )}
                            <div className="flex items-center justify-between">
                              <Badge
                                variant="outline"
                                className={
                                  group.type === "dynamic"
                                    ? "border-blue-500 text-blue-700"
                                    : ""
                                }
                              >
                                {group.type}
                              </Badge>
                              {group.responseRate && (
                                <span className="text-sm text-green-600 flex items-center gap-1">
                                  <TrendingUp className="w-3 h-3" />
                                  {group.responseRate}%
                                </span>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}