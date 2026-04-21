import React, { useState } from "react";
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
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  groups: string[];
  created: string;
  email?: string;
  notes?: string;
}

interface Group {
  id: string;
  name: string;
  description?: string;
  contactCount: number;
  created: string;
}

export default function ContactsPage() {
  const [activeTab, setActiveTab] = useState("contacts");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [itemsPerPage, setItemsPerPage] = useState("10");
  const [showAddContactDialog, setShowAddContactDialog] =
    useState(false);
  const [showImportDialog, setShowImportDialog] =
    useState(false);
  const [showCreateGroupDialog, setShowCreateGroupDialog] =
    useState(false);

  // Mock data - replace with real data
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: "1",
      name: "John Doe",
      phoneNumber: "+1 234 567 8901",
      groups: ["VIP Customers", "Newsletter"],
      created: "2024-01-15",
      email: "john.doe@example.com",
      notes: "Premium customer",
    },
    {
      id: "2",
      name: "Sarah Smith",
      phoneNumber: "+1 234 567 8902",
      groups: ["Newsletter"],
      created: "2024-01-20",
      email: "sarah.smith@example.com",
    },
    {
      id: "3",
      name: "Mike Johnson",
      phoneNumber: "+1 234 567 8903",
      groups: ["VIP Customers"],
      created: "2024-01-25",
      email: "mike.johnson@example.com",
      notes: "Frequent buyer",
    },
    {
      id: "4",
      name: "Emily Davis",
      phoneNumber: "+1 234 567 8904",
      groups: [],
      created: "2024-02-01",
      email: "emily.davis@example.com",
    },
    {
      id: "5",
      name: "Alex Chen",
      phoneNumber: "+1 234 567 8905",
      groups: ["VIP Customers"],
      created: "2024-02-05",
      email: "alex.chen@example.com",
      notes: "Long-time customer",
    },
  ]);

  const [groups, setGroups] = useState<Group[]>([
    {
      id: "1",
      name: "VIP Customers",
      description: "High-value customers with premium status",
      contactCount: 3,
      created: "2024-01-10",
    },
    {
      id: "2",
      name: "Newsletter",
      description: "Subscribers to our newsletter",
      contactCount: 2,
      created: "2024-01-12",
    },
    {
      id: "3",
      name: "Promotions",
      description: "Customers interested in promotional offers",
      contactCount: 0,
      created: "2024-02-01",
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

  // CSV import state
  const [csvContent, setCsvContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(
    null,
  );

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      contact.phoneNumber.includes(searchQuery);
    const matchesGroup =
      selectedGroup === "all" ||
      contact.groups.includes(selectedGroup);
    return matchesSearch && matchesGroup;
  });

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
  };

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file && file.type === "text/csv") {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setCsvContent((e.target?.result as string) || "");
      };
      reader.readAsText(file);
    }
  };

  const handleCreateGroup = () => {
    if (groupForm.name) {
      const newGroup: Group = {
        id: Date.now().toString(),
        name: groupForm.name,
        description: groupForm.description || undefined,
        contactCount: groupForm.selectedContacts.length,
        created: new Date().toISOString().split("T")[0],
      };

      // Update contacts with new group
      if (groupForm.selectedContacts.length > 0) {
        setContacts(
          contacts.map((contact) => {
            if (
              groupForm.selectedContacts.includes(contact.id)
            ) {
              return {
                ...contact,
                groups: [...contact.groups, groupForm.name],
              };
            }
            return contact;
          }),
        );
      }

      setGroups([...groups, newGroup]);
      setGroupForm({
        name: "",
        description: "",
        selectedContacts: [],
      });
      setShowCreateGroupDialog(false);
    }
  };

  const handleImportCSV = () => {
    if (csvContent) {
      // Simple CSV parsing - in real app, use proper CSV parser
      const lines = csvContent
        .split("\n")
        .filter((line) => line.trim());
      const newContacts: Contact[] = [];

      // Skip header row if it exists
      const dataLines = lines.slice(1);

      dataLines.forEach((line, index) => {
        const [name, phoneNumber] = line
          .split(",")
          .map((s) => s.trim().replace(/"/g, ""));
        if (name && phoneNumber) {
          newContacts.push({
            id: (Date.now() + index).toString(),
            name,
            phoneNumber,
            groups: [],
            created: new Date().toISOString().split("T")[0],
          });
        }
      });

      setContacts([...contacts, ...newContacts]);
      setCsvContent("");
      setSelectedFile(null);
      setShowImportDialog(false);
    }
  };

  const downloadTemplate = () => {
    const csvContent =
      "Name,Phone Number\nJohn Doe,+1234567890\nJane Smith,+0987654321";
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "contacts_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 h-full overflow-hidden">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-brand-neutral-dark">
                Contact Management
              </h1>
              <p className="text-brand-neutral mt-1">
                Manage your contacts and organize them into
                groups for targeted promotions
              </p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-auto scrollbar-thin">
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
                  className="px-4 py-2 data-[state=active]:bg-brand-primary data-[state=active]:text-white"
                >
                  Contacts ({contacts.length})
                </TabsTrigger>
                <TabsTrigger
                  value="groups"
                  className="px-4 py-2 data-[state=active]:bg-brand-primary data-[state=active]:text-white"
                >
                  Groups ({groups.length})
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Contacts Tab */}
            <TabsContent value="contacts" className="space-y-6">
              <div className="bg-background rounded-lg border border-gray-200 overflow-hidden">
                {/* Controls Bar */}
                <div className="border-b border-gray-200 p-6">
                  <div className="flex flex-col lg:flex-row gap-4">
                    {/* Action Buttons */}
                    <div className="flex gap-3">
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
                        <AddContactDialog
                          contactForm={contactForm}
                          setContactForm={setContactForm}
                          groups={groups}
                          onSave={handleAddContact}
                          onCancel={() =>
                            setShowAddContactDialog(false)
                          }
                        />
                      </Dialog>

                      <Dialog
                        open={showImportDialog}
                        onOpenChange={setShowImportDialog}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="border-gray-300 hover:bg-gray-50"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Import CSV
                          </Button>
                        </DialogTrigger>
                        <ImportCSVDialog
                          csvContent={csvContent}
                          setCsvContent={setCsvContent}
                          selectedFile={selectedFile}
                          onFileSelect={handleFileSelect}
                          onImport={handleImportCSV}
                          onCancel={() =>
                            setShowImportDialog(false)
                          }
                          onDownloadTemplate={downloadTemplate}
                        />
                      </Dialog>
                    </div>

                    {/* Search and Filters */}
                    <div className="flex flex-1 gap-3">
                      <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search contacts by name or number..."
                          value={searchQuery}
                          onChange={(e) =>
                            setSearchQuery(e.target.value)
                          }
                          className="pl-10 border-gray-300 focus:border-brand-primary"
                        />
                      </div>

                      <Select
                        value={selectedGroup}
                        onValueChange={setSelectedGroup}
                      >
                        <SelectTrigger className="w-48 border-gray-300">
                          <Filter className="w-4 h-4 mr-2 text-gray-400" />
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
                        value={itemsPerPage}
                        onValueChange={setItemsPerPage}
                      >
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10</SelectItem>
                          <SelectItem value="25">25</SelectItem>
                          <SelectItem value="50">50</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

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
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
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
                            Created
                          </th>
                          <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredContacts.map(
                          (contact, index) => (
                            <tr
                              key={contact.id}
                              className="hover:bg-gray-50 transition-colors"
                            >
                              <td className="py-4 px-6">
                                <div className="flex items-center">
                                  <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center mr-3">
                                    <span className="text-brand-primary font-medium">
                                      {contact.name
                                        .charAt(0)
                                        .toUpperCase()}
                                    </span>
                                  </div>
                                  <div>
                                    <div className="font-medium text-gray-900">
                                      {contact.name}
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
                                  {contact.groups.length > 0 ? (
                                    contact.groups.map(
                                      (group) => (
                                        <Badge
                                          key={group}
                                          variant="secondary"
                                          className="bg-blue-50 text-blue-700 border-blue-200"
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
                              <td className="py-4 px-6 text-gray-500">
                                {new Date(
                                  contact.created,
                                ).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </td>
                              <td className="py-4 px-6">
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
                                      Edit Contact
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
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Groups Tab */}
            <TabsContent value="groups" className="space-y-6">
              <div className="bg-background rounded-lg border border-gray-200 overflow-hidden">
                {/* Controls Bar */}
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        Contact Groups
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Organize your contacts into groups for
                        better management.
                      </p>
                    </div>
                    <Dialog
                      open={showCreateGroupDialog}
                      onOpenChange={setShowCreateGroupDialog}
                    >
                      <DialogTrigger asChild>
                        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white">
                          Create Group
                        </Button>
                      </DialogTrigger>
                      <CreateGroupDialog
                        groupForm={groupForm}
                        setGroupForm={setGroupForm}
                        contacts={contacts}
                        onSave={handleCreateGroup}
                        onCancel={() =>
                          setShowCreateGroupDialog(false)
                        }
                      />
                    </Dialog>
                  </div>

                  {/* Search for groups */}
                  <div className="mt-4">
                    <div className="relative max-w-sm">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search groups by name..."
                        className="pl-10 border-gray-300 focus:border-brand-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Groups Content */}
                <div className="p-6">
                  {groups.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16">
                      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Users className="w-10 h-10 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No groups created yet.
                      </h3>
                      <p className="text-gray-500 text-center max-w-sm mb-4">
                        Create your first group to organize
                        contacts.
                      </p>
                      <Button
                        onClick={() =>
                          setShowCreateGroupDialog(true)
                        }
                        className="bg-brand-primary hover:bg-brand-primary-dark"
                      >
                        Create Group
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {groups.map((group) => (
                        <div
                          key={group.id}
                          className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center mr-3">
                                <Users className="w-5 h-5 text-brand-primary" />
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900">
                                  {group.name}
                                </h4>
                                <p className="text-sm text-gray-500">
                                  {group.contactCount} contacts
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
                                <DropdownMenuItem className="text-red-600 focus:text-red-600">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete Group
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                          {group.description && (
                            <p className="text-sm text-gray-600 mb-4">
                              {group.description}
                            </p>
                          )}
                          <div className="text-xs text-gray-500">
                            Created{" "}
                            {new Date(
                              group.created,
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Add Contact Dialog Component
function AddContactDialog({
  contactForm,
  setContactForm,
  groups,
  onSave,
  onCancel,
}: {
  contactForm: any;
  setContactForm: (form: any) => void;
  groups: Group[];
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">
          Add New Contact
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">
            Name *
          </Label>
          <Input
            id="name"
            placeholder="Enter contact name"
            value={contactForm.name}
            onChange={(e) =>
              setContactForm({
                ...contactForm,
                name: e.target.value,
              })
            }
            className="border-gray-300 focus:border-brand-primary"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="phone"
            className="text-sm font-medium"
          >
            Phone Number *
          </Label>
          <div className="flex gap-2">
            <Select defaultValue="+1">
              <SelectTrigger className="w-24 border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="+1">🇺🇸 +1</SelectItem>
                <SelectItem value="+44">🇬🇧 +44</SelectItem>
                <SelectItem value="+91">🇮🇳 +91</SelectItem>
              </SelectContent>
            </Select>
            <Input
              id="phone"
              placeholder="Enter phone number"
              value={contactForm.phoneNumber}
              onChange={(e) =>
                setContactForm({
                  ...contactForm,
                  phoneNumber: e.target.value,
                })
              }
              className="flex-1 border-gray-300 focus:border-brand-primary"
            />
          </div>
          <p className="text-xs text-gray-500">
            Select your country and enter the phone number
          </p>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-sm font-medium"
          >
            Email (Optional)
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter email address"
            value={contactForm.email}
            onChange={(e) =>
              setContactForm({
                ...contactForm,
                email: e.target.value,
              })
            }
            className="border-gray-300 focus:border-brand-primary"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="notes"
            className="text-sm font-medium"
          >
            Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="Add any additional notes..."
            value={contactForm.notes}
            onChange={(e) =>
              setContactForm({
                ...contactForm,
                notes: e.target.value,
              })
            }
            rows={3}
            className="border-gray-300 focus:border-brand-primary"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-gray-300"
        >
          Cancel
        </Button>
        <Button
          onClick={onSave}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          disabled={
            !contactForm.name || !contactForm.phoneNumber
          }
        >
          Add Contact
        </Button>
      </div>
    </DialogContent>
  );
}

// Create Group Dialog Component
function CreateGroupDialog({
  groupForm,
  setGroupForm,
  contacts,
  onSave,
  onCancel,
}: {
  groupForm: any;
  setGroupForm: (form: any) => void;
  contacts: Contact[];
  onSave: () => void;
  onCancel: () => void;
}) {
  const [searchContacts, setSearchContacts] = useState("");

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name
        .toLowerCase()
        .includes(searchContacts.toLowerCase()) ||
      contact.phoneNumber.includes(searchContacts),
  );

  const handleContactToggle = (contactId: string) => {
    const isSelected =
      groupForm.selectedContacts.includes(contactId);
    if (isSelected) {
      setGroupForm({
        ...groupForm,
        selectedContacts: groupForm.selectedContacts.filter(
          (id: string) => id !== contactId,
        ),
      });
    } else {
      setGroupForm({
        ...groupForm,
        selectedContacts: [
          ...groupForm.selectedContacts,
          contactId,
        ],
      });
    }
  };

  return (
    <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">
          Create New Group
        </DialogTitle>
      </DialogHeader>

      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          {/* Left Side - Group Details */}
          <div className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="groupName"
                className="text-sm font-medium"
              >
                Group Name *
              </Label>
              <Input
                id="groupName"
                placeholder="Enter group name"
                value={groupForm.name}
                onChange={(e) =>
                  setGroupForm({
                    ...groupForm,
                    name: e.target.value,
                  })
                }
                className="border-gray-300 focus:border-brand-primary"
              />
              <p className="text-xs text-gray-500">
                Group name must be 2-50 characters long.
              </p>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="groupDescription"
                className="text-sm font-medium"
              >
                Description (Optional)
              </Label>
              <Textarea
                id="groupDescription"
                placeholder="Add group description..."
                value={groupForm.description}
                onChange={(e) =>
                  setGroupForm({
                    ...groupForm,
                    description: e.target.value,
                  })
                }
                rows={3}
                className="border-gray-300 focus:border-brand-primary"
              />
            </div>
          </div>

          {/* Right Side - Contact Selection */}
          <div className="space-y-4 flex flex-col">
            <div>
              <Label className="text-sm font-medium">
                Selected Contacts
              </Label>
              <p className="text-xs text-gray-500 mb-3">
                {groupForm.selectedContacts.length} contacts
                selected
              </p>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search contacts by name or number..."
                  value={searchContacts}
                  onChange={(e) =>
                    setSearchContacts(e.target.value)
                  }
                  className="pl-10 border-gray-300 focus:border-brand-primary"
                />
              </div>
            </div>

            {/* Contact List */}
            <div className="flex-1 overflow-hidden">
              {contacts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <Users className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm">
                    No contacts found.
                    <br />
                    Select contacts from the list panel to add
                    them to your new group.
                  </p>
                </div>
              ) : (
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="max-h-60 overflow-y-auto scrollbar-thin">
                    {filteredContacts.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 text-sm">
                        No contacts found
                      </div>
                    ) : (
                      <div className="divide-y divide-gray-200">
                        {filteredContacts.map((contact) => (
                          <div
                            key={contact.id}
                            className="p-3 hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <Checkbox
                                checked={groupForm.selectedContacts.includes(
                                  contact.id,
                                )}
                                onCheckedChange={() =>
                                  handleContactToggle(
                                    contact.id,
                                  )
                                }
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-brand-primary/10 rounded-full flex items-center justify-center mr-2">
                                    <span className="text-brand-primary text-sm font-medium">
                                      {contact.name
                                        .charAt(0)
                                        .toUpperCase()}
                                    </span>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 truncate">
                                      {contact.name}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate">
                                      {contact.phoneNumber}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-gray-300"
        >
          Cancel
        </Button>
        <Button
          onClick={onSave}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          disabled={
            !groupForm.name.trim() || groupForm.name.length < 2
          }
        >
          Create Group
        </Button>
      </div>
    </DialogContent>
  );
}

// Import CSV Dialog Component
function ImportCSVDialog({
  csvContent,
  setCsvContent,
  selectedFile,
  onFileSelect,
  onImport,
  onCancel,
  onDownloadTemplate,
}: {
  csvContent: string;
  setCsvContent: (content: string) => void;
  selectedFile: File | null;
  onFileSelect: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  onImport: () => void;
  onCancel: () => void;
  onDownloadTemplate: () => void;
}) {
  return (
    <DialogContent className="sm:max-w-2xl">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">
          Import Contacts from CSV
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">
            CSV Format Requirements
          </h4>
          <div className="text-sm text-blue-700 space-y-1">
            <p>
              • CSV file must contain:{" "}
              <code className="bg-blue-100 px-1 rounded">
                name,phone
              </code>
            </p>
            <p>• Each contact should be on a new line</p>
            <p>
              • Phone numbers should include country code (e.g.,
              +1234567890)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* File Upload Section */}
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium">
                Upload CSV File
              </Label>
              <div className="mt-2 space-y-3">
                <label htmlFor="csv-file" className="block">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-brand-primary transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      Click to choose a CSV file
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum file size: 10MB
                    </p>
                  </div>
                  <input
                    id="csv-file"
                    type="file"
                    accept=".csv"
                    onChange={onFileSelect}
                    className="hidden"
                  />
                </label>

                <Button
                  variant="outline"
                  onClick={onDownloadTemplate}
                  className="w-full border-gray-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
              </div>

              {selectedFile && (
                <div className="mt-3 flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <FileText className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700 flex-1">
                    {selectedFile.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setCsvContent("");
                      const input = document.getElementById(
                        "csv-file",
                      ) as HTMLInputElement;
                      if (input) input.value = "";
                    }}
                    className="h-6 w-6 p-0"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Manual Input Section */}
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="csv-content"
                className="text-sm font-medium"
              >
                Or paste CSV content directly
              </Label>
              <Textarea
                id="csv-content"
                placeholder="name,phone&#10;John Doe,+1234567890&#10;Jane Smith,+0987654321"
                value={csvContent}
                onChange={(e) => setCsvContent(e.target.value)}
                rows={8}
                className="mt-2 font-mono text-sm border-gray-300 focus:border-brand-primary"
              />
            </div>
          </div>
        </div>

        {/* Example Section */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-2">
            Example CSV Format
          </h4>
          <div className="bg-white border border-gray-200 rounded p-3">
            <pre className="text-xs text-gray-700 font-mono">
              {`name,phone
John Doe,+1234567890
Jane Smith,+1234567891
Alex Johnson,+1234567892`}
            </pre>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-gray-300"
        >
          Cancel
        </Button>
        <Button
          onClick={onImport}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white"
          disabled={!csvContent.trim()}
        >
          <Upload className="w-4 h-4 mr-2" />
          Import Contacts
        </Button>
      </div>
    </DialogContent>
  );
}