import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./ui/utils";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Building, 
  Building2, 
  Search, 
  X, 
  Users, 
  Shield,
  UserCheck,
  ChevronDown
} from "lucide-react";

// Mock Data Types
interface MockEnterprise {
  _id: string;
  name: string;
  umbrella_org_id: string;
}

interface MockUser {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  umbrella_org_id: string;
  user_group: "ADMIN" | "AGENT";
}

// Mock Data
const mockEnterprises: MockEnterprise[] = [
  { _id: "ent_001", name: "Acme Corporation", umbrella_org_id: "org_001" },
  { _id: "ent_002", name: "TechStart Solutions", umbrella_org_id: "org_001" },
  { _id: "ent_003", name: "Global Innovations Ltd", umbrella_org_id: "org_001" },
  { _id: "ent_004", name: "Digital Dynamics Inc", umbrella_org_id: "org_001" },
  { _id: "ent_005", name: "Smart Systems Co", umbrella_org_id: "org_001" },
  { _id: "ent_006", name: "Future Tech Partners", umbrella_org_id: "org_001" },
];

const mockUsers: MockUser[] = [
  { _id: "user_001", name: "John Anderson", email: "john.anderson@acme.com", user_group: "ADMIN", umbrella_org_id: "org_001" },
  { _id: "user_002", name: "Sarah Chen", email: "sarah.chen@acme.com", user_group: "ADMIN", umbrella_org_id: "org_001" },
  { _id: "user_003", name: "Michael Brooks", email: "michael.brooks@acme.com", user_group: "ADMIN", umbrella_org_id: "org_001" },
  { _id: "user_004", name: "Emily Rodriguez", email: "emily.rodriguez@acme.com", user_group: "ADMIN", umbrella_org_id: "org_001" },
  { _id: "user_005", name: "David Kim", email: "david.kim@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_006", name: "Lisa Thompson", email: "lisa.thompson@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_007", name: "James Wilson", email: "james.wilson@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_008", name: "Maria Garcia", email: "maria.garcia@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_009", name: "Robert Taylor", email: "robert.taylor@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_010", name: "Jennifer Lee", email: "jennifer.lee@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_011", name: "Daniel Martinez", email: "daniel.martinez@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
  { _id: "user_012", name: "Amanda White", email: "amanda.white@acme.com", user_group: "AGENT", umbrella_org_id: "org_001" },
];

type ScopeType = "this-enterprise" | "all-enterprises";
type RoleType = "ADMIN" | "AGENT" | "ALL";

interface InternalPersonaConfigProps {
  onChange?: (config: InternalAccessConfig | null) => void;
  defaultValues?: Partial<InternalAccessConfig>;
}

interface InternalAccessConfig {
  enterprises: string[];
  user_groups: string[];
  users: string[];
}

export default function InternalPersonaConfig({ 
  onChange,
  defaultValues 
}: InternalPersonaConfigProps) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [scope, setScope] = useState<ScopeType>("this-enterprise");
  const [allEnterprisesSelected, setAllEnterprisesSelected] = useState(true);
  const [selectedEnterprises, setSelectedEnterprises] = useState<string[]>([]);
  const [enterpriseSearch, setEnterpriseSearch] = useState("");
  const [role, setRole] = useState<RoleType>("ALL");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [enterpriseDropdownOpen, setEnterpriseDropdownOpen] = useState(false);

  // Get initials from name
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Filter enterprises based on search
  const filteredEnterprises = useMemo(() => {
    return mockEnterprises.filter(ent =>
      ent.name.toLowerCase().includes(enterpriseSearch.toLowerCase())
    );
  }, [enterpriseSearch]);

  // Filter users based on role and search
  const filteredUsers = useMemo(() => {
    let users = mockUsers;
    
    // Filter by role
    if (role !== "ALL") {
      users = users.filter(user => user.user_group === role);
    }
    
    // Filter by search
    if (userSearch) {
      users = users.filter(user =>
        user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(userSearch.toLowerCase())
      );
    }
    
    return users;
  }, [role, userSearch]);

  // Group users by role when "ALL" is selected
  const groupedUsers = useMemo(() => {
    if (role !== "ALL") return null;
    
    const admins = filteredUsers.filter(u => u.user_group === "ADMIN");
    const agents = filteredUsers.filter(u => u.user_group === "AGENT");
    
    return { admins, agents };
  }, [role, filteredUsers]);

  // Count users by role
  const userCounts = useMemo(() => {
    const admins = mockUsers.filter(u => u.user_group === "ADMIN").length;
    const agents = mockUsers.filter(u => u.user_group === "AGENT").length;
    return { admins, agents, all: admins + agents };
  }, []);

  // Handle master toggle
  const handleToggle = (checked: boolean) => {
    setIsEnabled(checked);
    if (!checked) {
      onChange?.(null);
    }
  };

  // Handle enterprise selection
  const toggleEnterprise = (enterpriseId: string) => {
    setSelectedEnterprises(prev => {
      const newSelection = prev.includes(enterpriseId)
        ? prev.filter(id => id !== enterpriseId)
        : [...prev, enterpriseId];
      return newSelection;
    });
  };

  // Handle user selection
  const toggleUser = (userId: string) => {
    setSelectedUsers(prev => {
      const newSelection = prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId];
      return newSelection;
    });
  };

  // Select all visible users
  const handleSelectAll = () => {
    const visibleUserIds = filteredUsers.map(u => u._id);
    setSelectedUsers(prev => {
      const newIds = visibleUserIds.filter(id => !prev.includes(id));
      return [...prev, ...newIds];
    });
  };

  // Clear all selections
  const handleClearAll = () => {
    setSelectedUsers([]);
  };

  // Get selected user objects
  const selectedUserObjects = useMemo(() => {
    return mockUsers.filter(u => selectedUsers.includes(u._id));
  }, [selectedUsers]);

  // Get selected enterprise objects
  const selectedEnterpriseObjects = useMemo(() => {
    return mockEnterprises.filter(e => selectedEnterprises.includes(e._id));
  }, [selectedEnterprises]);

  // Update config when values change
  React.useEffect(() => {
    if (!isEnabled) {
      onChange?.(null);
      return;
    }

    const config: InternalAccessConfig = {
      enterprises: scope === "this-enterprise" 
        ? ["CURRENT"] 
        : allEnterprisesSelected 
          ? ["ALL"] 
          : selectedEnterprises,
      user_groups: role === "ALL" ? ["ADMIN", "AGENT"] : [role],
      users: selectedUsers
    };

    onChange?.(config);
  }, [isEnabled, scope, allEnterprisesSelected, selectedEnterprises, role, selectedUsers, onChange]);

  return (
    <div className="space-y-6">
      {/* Master Toggle */}
      <Card className="p-6 border-2 border-brand-primary/20 bg-gradient-to-br from-brand-primary/5 to-transparent">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label htmlFor="internal-toggle" className="text-lg font-semibold text-brand-neutral-dark dark:text-brand-neutral-light">
              Make this an Internal Persona
            </Label>
            <p className="text-sm text-brand-neutral dark:text-brand-neutral-light">
              Enable internal consultation access for selected users across your organization
            </p>
          </div>
          <Switch
            id="internal-toggle"
            checked={isEnabled}
            onCheckedChange={handleToggle}
            className="data-[state=checked]:bg-brand-primary"
          />
        </div>
      </Card>

      {/* Configuration Sections */}
      <AnimatePresence>
        {isEnabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="space-y-6 overflow-hidden"
          >
            {/* Availability Scope */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <Card className="p-6">
                <Label className="text-base font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-4 block">
                  Availability Scope
                </Label>
                <p className="text-sm text-brand-neutral dark:text-brand-neutral-light mb-4">
                  Choose where this internal persona will be available
                </p>
                
                <div className="inline-flex items-center bg-brand-secondary/30 dark:bg-slate-800/50 rounded-lg p-1 gap-1 w-full">
                  <button
                    onClick={() => setScope("this-enterprise")}
                    className={cn(
                      "flex items-center justify-center gap-2 px-6 py-3 rounded-md transition-all duration-200 flex-1 font-medium",
                      scope === "this-enterprise"
                        ? "bg-white dark:bg-slate-700 text-brand-primary shadow-md"
                        : "text-brand-neutral dark:text-brand-neutral-light hover:text-brand-primary dark:hover:text-brand-primary"
                    )}
                  >
                    <Building className="w-5 h-5" />
                    <span>This Enterprise Only</span>
                  </button>
                  <button
                    onClick={() => setScope("all-enterprises")}
                    className={cn(
                      "flex items-center justify-center gap-2 px-6 py-3 rounded-md transition-all duration-200 flex-1 font-medium",
                      scope === "all-enterprises"
                        ? "bg-white dark:bg-slate-700 text-brand-primary shadow-md"
                        : "text-brand-neutral dark:text-brand-neutral-light hover:text-brand-primary dark:hover:text-brand-primary"
                    )}
                  >
                    <Building2 className="w-5 h-5" />
                    <span>All Enterprises</span>
                  </button>
                </div>
              </Card>
            </motion.div>

            {/* Enterprise Selection - Only when "All Enterprises" is selected */}
            <AnimatePresence>
              {scope === "all-enterprises" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                >
                  <Card className="p-6">
                    <Label className="text-base font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-4 block">
                      Select Enterprises
                    </Label>
                    <p className="text-sm text-brand-neutral dark:text-brand-neutral-light mb-4">
                      Choose which enterprises can access this persona
                    </p>

                    {/* All Enterprises Toggle */}
                    <div className="flex items-center gap-3 mb-4 p-3 bg-brand-secondary/20 dark:bg-slate-800/30 rounded-lg">
                      <Checkbox
                        id="all-enterprises"
                        checked={allEnterprisesSelected}
                        onCheckedChange={(checked) => setAllEnterprisesSelected(checked as boolean)}
                        className="border-brand-primary data-[state=checked]:bg-brand-primary"
                      />
                      <Label htmlFor="all-enterprises" className="flex-1 cursor-pointer font-medium">
                        All Enterprises
                      </Label>
                      <Badge variant="outline" className="bg-white dark:bg-slate-700">
                        {mockEnterprises.length} enterprises
                      </Badge>
                    </div>

                    {/* Specific Enterprise Selection */}
                    <AnimatePresence>
                      {!allEnterprisesSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3"
                        >
                          {/* Selected Pills */}
                          {selectedEnterprises.length > 0 && (
                            <div className="flex flex-wrap gap-2 p-3 bg-brand-secondary/10 dark:bg-slate-800/20 rounded-lg border border-brand-primary/20">
                              <AnimatePresence>
                                {selectedEnterpriseObjects.map((enterprise) => (
                                  <motion.div
                                    key={enterprise._id}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                  >
                                    <Badge
                                      variant="outline"
                                      className="bg-brand-primary/10 border-brand-primary/30 text-brand-primary pl-3 pr-2 py-1.5 gap-2"
                                    >
                                      {enterprise.name}
                                      <button
                                        onClick={() => toggleEnterprise(enterprise._id)}
                                        className="hover:bg-brand-primary/20 rounded-full p-0.5 transition-colors"
                                      >
                                        <X className="w-3 h-3" />
                                      </button>
                                    </Badge>
                                  </motion.div>
                                ))}
                              </AnimatePresence>
                            </div>
                          )}

                          {/* Dropdown */}
                          <div className="relative">
                            <button
                              onClick={() => setEnterpriseDropdownOpen(!enterpriseDropdownOpen)}
                              className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-800 border border-border rounded-lg hover:border-brand-primary transition-colors"
                            >
                              <span className="text-sm text-brand-neutral dark:text-brand-neutral-light">
                                {selectedEnterprises.length > 0
                                  ? `${selectedEnterprises.length} enterprise${selectedEnterprises.length > 1 ? 's' : ''} selected`
                                  : "Select enterprises..."
                                }
                              </span>
                              <ChevronDown className={cn(
                                "w-4 h-4 transition-transform",
                                enterpriseDropdownOpen && "rotate-180"
                              )} />
                            </button>

                            <AnimatePresence>
                              {enterpriseDropdownOpen && (
                                <motion.div
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -10 }}
                                  transition={{ duration: 0.15 }}
                                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-border rounded-lg shadow-lg z-10 overflow-hidden"
                                >
                                  {/* Search */}
                                  <div className="p-3 border-b border-border">
                                    <div className="relative">
                                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                                      <Input
                                        placeholder="Search enterprises..."
                                        value={enterpriseSearch}
                                        onChange={(e) => setEnterpriseSearch(e.target.value)}
                                        className="pl-9"
                                      />
                                    </div>
                                  </div>

                                  {/* List */}
                                  <ScrollArea className="max-h-64">
                                    <div className="p-2">
                                      {filteredEnterprises.map((enterprise) => (
                                        <div
                                          key={enterprise._id}
                                          onClick={() => toggleEnterprise(enterprise._id)}
                                          className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-colors",
                                            selectedEnterprises.includes(enterprise._id)
                                              ? "bg-brand-primary/10 text-brand-primary"
                                              : "hover:bg-brand-secondary/50 dark:hover:bg-slate-700"
                                          )}
                                        >
                                          <Checkbox
                                            checked={selectedEnterprises.includes(enterprise._id)}
                                            onCheckedChange={() => toggleEnterprise(enterprise._id)}
                                            className="border-brand-primary data-[state=checked]:bg-brand-primary"
                                          />
                                          <Building className="w-4 h-4" />
                                          <div className="flex-1">
                                            <div className="font-medium text-sm">{enterprise.name}</div>
                                            <div className="text-xs text-brand-neutral dark:text-brand-neutral-light">
                                              ID: {enterprise._id}
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </ScrollArea>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Access Control - Role Selection */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.3 }}
            >
              <Card className="p-6">
                <Label className="text-base font-semibold text-brand-neutral-dark dark:text-brand-neutral-light mb-4 block">
                  Access Control
                </Label>
                <p className="text-sm text-brand-neutral dark:text-brand-neutral-light mb-4">
                  Select which user roles can access this persona
                </p>

                <div className="grid grid-cols-3 gap-2 bg-brand-secondary/30 dark:bg-slate-800/50 rounded-lg p-1">
                  <button
                    onClick={() => setRole("ADMIN")}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 px-4 py-4 rounded-md transition-all duration-200 font-medium",
                      role === "ADMIN"
                        ? "bg-white dark:bg-slate-700 text-brand-primary shadow-md"
                        : "text-brand-neutral dark:text-brand-neutral-light hover:text-brand-primary dark:hover:text-brand-primary"
                    )}
                  >
                    <Shield className="w-5 h-5" />
                    <span>Admins</span>
                    <Badge variant="outline" className={cn(
                      "text-xs",
                      role === "ADMIN" && "bg-brand-primary/10 border-brand-primary/30"
                    )}>
                      {userCounts.admins}
                    </Badge>
                  </button>

                  <button
                    onClick={() => setRole("AGENT")}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 px-4 py-4 rounded-md transition-all duration-200 font-medium",
                      role === "AGENT"
                        ? "bg-white dark:bg-slate-700 text-brand-primary shadow-md"
                        : "text-brand-neutral dark:text-brand-neutral-light hover:text-brand-primary dark:hover:text-brand-primary"
                    )}
                  >
                    <UserCheck className="w-5 h-5" />
                    <span>Agents</span>
                    <Badge variant="outline" className={cn(
                      "text-xs",
                      role === "AGENT" && "bg-brand-primary/10 border-brand-primary/30"
                    )}>
                      {userCounts.agents}
                    </Badge>
                  </button>

                  <button
                    onClick={() => setRole("ALL")}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 px-4 py-4 rounded-md transition-all duration-200 font-medium",
                      role === "ALL"
                        ? "bg-white dark:bg-slate-700 text-brand-primary shadow-md"
                        : "text-brand-neutral dark:text-brand-neutral-light hover:text-brand-primary dark:hover:text-brand-primary"
                    )}
                  >
                    <Users className="w-5 h-5" />
                    <span>All</span>
                    <Badge variant="outline" className={cn(
                      "text-xs",
                      role === "ALL" && "bg-brand-primary/10 border-brand-primary/30"
                    )}>
                      {userCounts.all}
                    </Badge>
                  </button>
                </div>
              </Card>
            </motion.div>

            {/* User Selection */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Label className="text-base font-semibold text-brand-neutral-dark dark:text-brand-neutral-light block">
                      Select Users
                    </Label>
                    <p className="text-sm text-brand-neutral dark:text-brand-neutral-light mt-1">
                      Choose specific users who can access this persona
                    </p>
                  </div>
                  {selectedUsers.length > 0 && (
                    <Badge variant="outline" className="bg-brand-primary/10 border-brand-primary/30 text-brand-primary">
                      {selectedUsers.length} selected
                    </Badge>
                  )}
                </div>

                {/* Selected User Pills */}
                {selectedUsers.length > 0 && (
                  <div className="mb-4 p-4 bg-brand-secondary/10 dark:bg-slate-800/20 rounded-lg border border-brand-primary/20">
                    <div className="flex flex-wrap gap-2">
                      <AnimatePresence>
                        {selectedUserObjects.map((user) => (
                          <motion.div
                            key={user._id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <Badge
                              variant="outline"
                              className="bg-white dark:bg-slate-700 border-brand-primary/30 pl-2 pr-2 py-1.5 gap-2 hover:bg-brand-primary/5 transition-colors"
                            >
                              <Avatar className="w-5 h-5">
                                <AvatarFallback className="text-xs bg-brand-primary/20 text-brand-primary">
                                  {getInitials(user.name)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm">{user.name}</span>
                              <button
                                onClick={() => toggleUser(user._id)}
                                className="hover:bg-brand-primary/20 rounded-full p-0.5 transition-colors ml-1"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </Badge>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* Search */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>

                {/* User List */}
                <ScrollArea className="h-80 border border-border rounded-lg">
                  <div className="p-2">
                    {role === "ALL" && groupedUsers ? (
                      <>
                        {/* Admins Group */}
                        {groupedUsers.admins.length > 0 && (
                          <div className="mb-4">
                            <div className="px-3 py-2 bg-brand-secondary/20 dark:bg-slate-800/30 rounded-md mb-2">
                              <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-brand-primary" />
                                <span className="font-semibold text-sm text-brand-neutral-dark dark:text-brand-neutral-light">
                                  ADMINS
                                </span>
                                <Badge variant="outline" className="text-xs ml-auto">
                                  {groupedUsers.admins.length}
                                </Badge>
                              </div>
                            </div>
                            {groupedUsers.admins.map((user) => (
                              <UserListItem
                                key={user._id}
                                user={user}
                                selected={selectedUsers.includes(user._id)}
                                onToggle={() => toggleUser(user._id)}
                                getInitials={getInitials}
                              />
                            ))}
                          </div>
                        )}

                        {/* Agents Group */}
                        {groupedUsers.agents.length > 0 && (
                          <div>
                            <div className="px-3 py-2 bg-brand-secondary/20 dark:bg-slate-800/30 rounded-md mb-2">
                              <div className="flex items-center gap-2">
                                <UserCheck className="w-4 h-4 text-brand-primary" />
                                <span className="font-semibold text-sm text-brand-neutral-dark dark:text-brand-neutral-light">
                                  AGENTS
                                </span>
                                <Badge variant="outline" className="text-xs ml-auto">
                                  {groupedUsers.agents.length}
                                </Badge>
                              </div>
                            </div>
                            {groupedUsers.agents.map((user) => (
                              <UserListItem
                                key={user._id}
                                user={user}
                                selected={selectedUsers.includes(user._id)}
                                onToggle={() => toggleUser(user._id)}
                                getInitials={getInitials}
                              />
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      // Single role list
                      filteredUsers.map((user) => (
                        <UserListItem
                          key={user._id}
                          user={user}
                          selected={selectedUsers.includes(user._id)}
                          onToggle={() => toggleUser(user._id)}
                          getInitials={getInitials}
                        />
                      ))
                    )}

                    {/* Empty state */}
                    {filteredUsers.length === 0 && (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Users className="w-12 h-12 text-brand-neutral/30 mb-3" />
                        <p className="text-sm text-brand-neutral dark:text-brand-neutral-light">
                          No users found
                        </p>
                        {userSearch && (
                          <p className="text-xs text-brand-neutral/70 mt-1">
                            Try adjusting your search
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Quick Actions */}
                <div className="flex items-center gap-3 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                    className="flex-1"
                    disabled={filteredUsers.length === 0}
                  >
                    Select All Visible
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleClearAll}
                    className="flex-1"
                    disabled={selectedUsers.length === 0}
                  >
                    Clear Selection
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// User List Item Component
interface UserListItemProps {
  user: MockUser;
  selected: boolean;
  onToggle: () => void;
  getInitials: (name: string) => string;
}

function UserListItem({ user, selected, onToggle, getInitials }: UserListItemProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onToggle}
      className={cn(
        "flex items-center gap-3 px-3 py-3 rounded-md cursor-pointer transition-all duration-200 mb-1",
        selected
          ? "bg-brand-primary/10 border border-brand-primary/30"
          : "hover:bg-brand-secondary/50 dark:hover:bg-slate-800/50 border border-transparent"
      )}
    >
      <Checkbox
        checked={selected}
        onCheckedChange={onToggle}
        className="border-brand-primary data-[state=checked]:bg-brand-primary"
      />
      <Avatar className="w-9 h-9">
        <AvatarFallback className={cn(
          "text-sm font-medium",
          selected ? "bg-brand-primary/20 text-brand-primary" : "bg-brand-secondary text-brand-neutral-dark dark:text-brand-neutral-light"
        )}>
          {getInitials(user.name)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className={cn(
          "font-medium text-sm truncate",
          selected ? "text-brand-primary" : "text-brand-neutral-dark dark:text-brand-neutral-light"
        )}>
          {user.name}
        </div>
        <div className="text-xs text-brand-neutral dark:text-brand-neutral-light truncate">
          {user.email}
        </div>
      </div>
      <Badge
        variant="outline"
        className={cn(
          "text-xs",
          user.user_group === "ADMIN"
            ? "bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800"
            : "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800"
        )}
      >
        {user.user_group}
      </Badge>
    </motion.div>
  );
}