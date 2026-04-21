import React, { useState, useMemo } from "react";
import {
  Search,
  Users,
  UserCheck,
  Star,
  Clock,
  Filter,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronRight,
  X,
  AlertCircle,
  TrendingUp,
  MessageSquare,
  Eye,
  Zap,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  email?: string;
  lastSeen: string;
  status: "online" | "offline";
  groups: string[];
  isFavorite?: boolean;
  responseRate?: number;
  lastCampaign?: string;
  isEligible: boolean;
  notes?: string;
}

export interface ContactGroup {
  id: string;
  name: string;
  description: string;
  contactCount: number;
  memberIds: string[];
  type: "static" | "dynamic";
  criteria?: string;
  responseRate?: number;
  lastUsed?: string;
}

interface EnhancedContactSelectionProps {
  contacts: Contact[];
  groups: ContactGroup[];
  selectedContacts: Contact[];
  onContactsChange: (contacts: Contact[]) => void;
  campaignType?: "promotional" | "transactional" | "newsletter";
}

export function EnhancedContactSelection({
  contacts,
  groups,
  selectedContacts,
  onContactsChange,
  campaignType = "promotional",
}: EnhancedContactSelectionProps) {
  const [activeTab, setActiveTab] = useState("contacts");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [showGroupMembers, setShowGroupMembers] = useState<string | null>(null);
  const [bulkSelectMode, setBulkSelectMode] = useState(false);

  // Filter and sort contacts
  const filteredContacts = useMemo(() => {
    let filtered = contacts.filter((contact) => {
      const matchesSearch =
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.phone.includes(searchQuery) ||
        contact.email?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFilter = (() => {
        switch (filterBy) {
          case "eligible":
            return contact.isEligible;
          case "favorites":
            return contact.isFavorite;
          case "recent":
            return Date.now() - new Date(contact.lastSeen).getTime() < 7 * 24 * 60 * 60 * 1000;
          case "high-response":
            return (contact.responseRate || 0) > 70;
          default:
            return true;
        }
      })();

      return matchesSearch && matchesFilter;
    });

    // Sort contacts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "recent":
          return new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime();
        case "response-rate":
          return (b.responseRate || 0) - (a.responseRate || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [contacts, searchQuery, filterBy, sortBy]);

  // Helper functions
  const isContactSelected = (contactId: string) =>
    selectedContacts.some((c) => c.id === contactId);

  const toggleContact = (contact: Contact) => {
    if (isContactSelected(contact.id)) {
      onContactsChange(selectedContacts.filter((c) => c.id !== contact.id));
    } else {
      onContactsChange([...selectedContacts, contact]);
    }
  };

  const selectGroup = (group: ContactGroup) => {
    const groupContacts = contacts.filter((c) => group.memberIds.includes(c.id));
    const newSelected = [...selectedContacts];
    
    groupContacts.forEach((contact) => {
      if (!newSelected.some((c) => c.id === contact.id)) {
        newSelected.push(contact);
      }
    });
    
    onContactsChange(newSelected);
  };

  const bulkSelectFiltered = () => {
    const eligibleContacts = filteredContacts.filter((c) => c.isEligible);
    const newSelected = [...selectedContacts];
    
    eligibleContacts.forEach((contact) => {
      if (!newSelected.some((c) => c.id === contact.id)) {
        newSelected.push(contact);
      }
    });
    
    onContactsChange(newSelected);
  };

  const clearSelection = () => {
    onContactsChange([]);
  };

  const removeContact = (contactId: string) => {
    onContactsChange(selectedContacts.filter((c) => c.id !== contactId));
  };

  const getContactInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const eligibleSelectedCount = selectedContacts.filter((c) => c.isEligible).length;
  const estimatedReach = eligibleSelectedCount;
  const avgResponseRate = selectedContacts.length > 0 
    ? selectedContacts.reduce((sum, c) => sum + (c.responseRate || 0), 0) / selectedContacts.length 
    : 0;

  return (
    <TooltipProvider>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
        {/* Selection Panel */}
        <div className="lg:col-span-2">
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Select Audience
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setBulkSelectMode(!bulkSelectMode)}
                    className={bulkSelectMode ? "bg-brand-primary text-white" : ""}
                  >
                    <CheckSquare className="w-4 h-4 mr-1" />
                    Bulk Select
                  </Button>
                  {filteredContacts.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={bulkSelectFiltered}
                    >
                      Select All Eligible ({filteredContacts.filter(c => c.isEligible).length})
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col space-y-4">
              {/* Search and Filters */}
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                  <Input
                    placeholder="Search by name, phone, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Select value={filterBy} onValueChange={setFilterBy}>
                    <SelectTrigger className="w-40">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Contacts</SelectItem>
                      <SelectItem value="eligible">Eligible Only</SelectItem>
                      <SelectItem value="favorites">Favorites</SelectItem>
                      <SelectItem value="recent">Recent Activity</SelectItem>
                      <SelectItem value="high-response">High Response Rate</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Sort by Name</SelectItem>
                      <SelectItem value="recent">Recent Activity</SelectItem>
                      <SelectItem value="response-rate">Response Rate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Content Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                <TabsList className="inline-flex w-auto">
                  <TabsTrigger value="contacts">
                    Individual Contacts ({filteredContacts.length})
                  </TabsTrigger>
                  <TabsTrigger value="groups">
                    Groups ({groups.length})
                  </TabsTrigger>
                </TabsList>

                {/* Individual Contacts */}
                <TabsContent value="contacts" className="flex-1 flex flex-col mt-4">
                  <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2">
                    {filteredContacts.length > 0 ? (
                      filteredContacts.map((contact) => (
                        <div
                          key={contact.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${
                            isContactSelected(contact.id)
                              ? "border-brand-primary bg-brand-primary/5"
                              : "border-border"
                          } ${!contact.isEligible ? "opacity-60" : ""}`}
                          onClick={() => contact.isEligible && toggleContact(contact)}
                        >
                          <div className="flex items-center gap-3">
                            {bulkSelectMode && (
                              <Checkbox
                                checked={isContactSelected(contact.id)}
                                onCheckedChange={() => contact.isEligible && toggleContact(contact)}
                                disabled={!contact.isEligible}
                              />
                            )}
                            
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={contact.avatar} />
                              <AvatarFallback className="text-xs">
                                {getContactInitials(contact.name)}
                              </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-sm truncate">
                                  {contact.name}
                                </p>
                                {contact.isFavorite && (
                                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                )}
                                {!contact.isEligible && (
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <AlertCircle className="w-3 h-3 text-orange-500" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>Contact not eligible for this campaign type</p>
                                    </TooltipContent>
                                  </Tooltip>
                                )}
                              </div>
                              <p className="text-xs text-brand-neutral">{contact.phone}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs text-brand-neutral-light flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {contact.lastSeen}
                                </span>
                                {contact.responseRate && (
                                  <span className="text-xs text-green-600 flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" />
                                    {contact.responseRate}% response
                                  </span>
                                )}
                              </div>
                            </div>

                            {isContactSelected(contact.id) && (
                              <div className="w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center">
                                <UserCheck className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                          <Users className="w-12 h-12 text-brand-neutral mx-auto mb-2" />
                          <p className="text-brand-neutral">No contacts found</p>
                          <p className="text-sm text-brand-neutral-light">
                            Try adjusting your search or filters
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>

                {/* Groups */}
                <TabsContent value="groups" className="flex-1 flex flex-col mt-4">
                  <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2">
                    {groups.map((group) => (
                      <div key={group.id} className="border border-border rounded-lg">
                        <div className="p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() =>
                                  setShowGroupMembers(
                                    showGroupMembers === group.id ? null : group.id
                                  )
                                }
                              >
                                {showGroupMembers === group.id ? (
                                  <ChevronDown className="w-4 h-4" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" />
                                )}
                              </Button>
                              
                              <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                                <Users className="w-4 h-4 text-brand-primary" />
                              </div>
                              
                              <div>
                                <p className="font-medium text-sm">{group.name}</p>
                                <p className="text-xs text-brand-neutral">{group.description}</p>
                                <div className="flex items-center gap-3 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {group.contactCount} contacts
                                  </Badge>
                                  {group.responseRate && (
                                    <span className="text-xs text-green-600 flex items-center gap-1">
                                      <TrendingUp className="w-3 h-3" />
                                      {group.responseRate}% avg response
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      setShowGroupMembers(
                                        showGroupMembers === group.id ? null : group.id
                                      )
                                    }
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Preview group members</p>
                                </TooltipContent>
                              </Tooltip>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => selectGroup(group)}
                                className="bg-brand-primary text-white hover:bg-brand-primary-dark"
                              >
                                <Zap className="w-4 h-4 mr-1" />
                                Select Group
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Group Members Preview */}
                        {showGroupMembers === group.id && (
                          <div className="border-t border-border p-3 bg-gray-50">
                            <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin">
                              {contacts
                                .filter((c) => group.memberIds.includes(c.id))
                                .slice(0, 5)
                                .map((contact) => (
                                  <div
                                    key={contact.id}
                                    className="flex items-center gap-2 text-sm"
                                  >
                                    <Avatar className="w-6 h-6">
                                      <AvatarImage src={contact.avatar} />
                                      <AvatarFallback className="text-xs">
                                        {getContactInitials(contact.name)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{contact.name}</span>
                                    <span className="text-brand-neutral">{contact.phone}</span>
                                    {!contact.isEligible && (
                                      <AlertCircle className="w-3 h-3 text-orange-500" />
                                    )}
                                  </div>
                                ))}
                              {group.contactCount > 5 && (
                                <p className="text-xs text-brand-neutral-light">
                                  +{group.contactCount - 5} more contacts
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Selected Audience Panel */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="w-5 h-5" />
                Selected Audience
              </CardTitle>
              <div className="text-sm text-brand-neutral">
                {selectedContacts.length} contact{selectedContacts.length !== 1 ? "s" : ""} selected
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col space-y-4">
              {/* Campaign Stats */}
              {selectedContacts.length > 0 && (
                <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-neutral">Estimated Reach:</span>
                      <span className="font-medium text-brand-primary">{estimatedReach}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-neutral">Avg Response Rate:</span>
                      <span className="font-medium text-green-600">{avgResponseRate.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-neutral">Eligible Contacts:</span>
                      <span className="font-medium">{eligibleSelectedCount}/{selectedContacts.length}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Selected Contacts List */}
              {selectedContacts.length > 0 ? (
                <>
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-sm">Selected Contacts</h4>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearSelection}
                      className="text-red-600 hover:text-red-700"
                    >
                      Clear All
                    </Button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2">
                    {selectedContacts.map((contact) => (
                      <div
                        key={contact.id}
                        className={`p-2 rounded-lg border ${
                          contact.isEligible 
                            ? "bg-brand-primary/5 border-brand-primary/20" 
                            : "bg-orange-50 border-orange-200"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={contact.avatar} />
                            <AvatarFallback className="text-xs">
                              {getContactInitials(contact.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{contact.name}</p>
                            <p className="text-xs text-brand-neutral">{contact.phone}</p>
                          </div>
                          {!contact.isEligible && (
                            <Tooltip>
                              <TooltipTrigger>
                                <AlertCircle className="w-3 h-3 text-orange-500" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Not eligible for this campaign</p>
                              </TooltipContent>
                            </Tooltip>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeContact(contact.id)}
                            className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <UserCheck className="w-12 h-12 text-brand-neutral mx-auto mb-2" />
                    <p className="text-brand-neutral">No contacts selected</p>
                    <p className="text-sm text-brand-neutral-light">
                      Select contacts or groups to build your audience
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
}