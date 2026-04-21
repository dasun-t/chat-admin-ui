import React, { useState } from "react";
import { Plus, Search, Lock, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import ChatbotCard from "./ChatbotCard";
import { useAgents } from "./AgentsContext";
import { useNavbar } from "./NavbarContext";
import { cn } from "./ui/utils";
import { defaultInternalPersonas } from "../data/mockInternalPersonas";
import type { InternalPersona } from "../types/internal-persona";

// Default avatar images for different agent types
const getDefaultAvatar = (type: string) => {
  const avatars = {
    manual: "https://images.unsplash.com/photo-1615843423179-bea071facf96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhdmF0YXIlMjByb2JvdHxlbnwxfHx8fDE3NTYyMDMyNzd8MA&ixlib=rb-4.1.0&q=80&w=400",
    menu: "https://images.unsplash.com/photo-1593377202145-c5e97fd065f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyb2JvdCUyMGFzc2lzdGFudCUyMEFJfGVufDF8fHx8MTc1NjIwMzI4MHww&ixlib=rb-4.1.0&q=80&w=400",
    websiteScraping: "https://images.unsplash.com/photo-1751448582395-27fc57293f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGF0Ym90JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTYyMDMyODR8MA&ixlib=rb-4.1.0&q=80&w=400",
    knowledge: "https://images.unsplash.com/photo-1617722694908-9be1092d1bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxBSSUyMHZpcnR1YWwlMjBhc3Npc3RhbnR8ZW58MXx8fHwxNzU2MjAzMjg3fDA&ixlib=rb-4.1.0&q=80&w=400",
    other: "https://images.unsplash.com/photo-1684369176170-463e84248b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXNzaXN0YW50JTIwYm90fGVufDF8fHx8MTc1NjIwMzI5MXww&ixlib=rb-4.1.0&q=80&w=400"
  };
  return avatars[type as keyof typeof avatars] || avatars.other;
};

interface MyChatbotsPageProps {
  onCreateAgent?: () => void;
  onViewAgent?: (agentId: string) => void;
}

export default function MyChatbotsPage({ onCreateAgent, onViewAgent }: MyChatbotsPageProps) {
  const { hideNavbar } = useNavbar();
  const { agents, updateAgent } = useAgents();
  const [searchQuery, setSearchQuery] = useState("");
  const [personaFilter, setPersonaFilter] = useState<"all" | "external" | "internal">("all");

  // Simulate top-level enterprise check (in real app, this would come from auth/context)
  const isTopLevelEnterprise = true; // Mock value

  // Get user-created internal personas from agents context (agents with personaType === 'internal')
  const userCreatedInternalPersonas: InternalPersona[] = agents
    .filter(agent => agent.personaType === 'internal')
    .map(agent => ({
      id: agent.id,
      name: agent.name,
      type: 'internal',
      subType: agent.type, // manual, menu, websiteScraping, knowledge
      description: agent.description,
      enterpriseId: 'current-enterprise-id', // In real app, get from context
      isActive: agent.status === 'active',
      avatarUrl: agent.avatar,
      isDefault: false, // User-created personas are not default
      createdAt: new Date(agent.createdAt),
    }));

  // Combine default internal personas with user-created ones
  const allInternalPersonas = [...defaultInternalPersonas, ...userCreatedInternalPersonas];

  // Convert agents to chatbot format for compatibility with existing UI
  // Only include external agents (internal ones are handled separately above)
  const chatbots = agents
    .filter(agent => agent.personaType !== 'internal') // Exclude internal personas from chatbot list
    .map(agent => ({
      id: agent.id,
      name: agent.name,
      title: agent.description,
      image: agent.avatar || getDefaultAvatar(agent.type),
      isActive: agent.status === 'active',
      channels: agent.agentData?.channels || {
        whatsapp: true,
        web: true,
        messenger: false,
        instagram: false,
      },
      type: agent.type,
      createdAt: agent.createdAt,
      analytics: agent.analytics,
      personaType: "external" as const,
    }));

  // Add internal personas to the display
  const internalPersonaCards = allInternalPersonas.map(persona => ({
    id: persona.id,
    name: persona.name,
    title: persona.description,
    image: undefined,
    isActive: persona.isActive,
    channels: {},
    type: persona.subType,
    createdAt: persona.createdAt?.toISOString() || new Date().toISOString(),
    personaType: "internal" as const,
    isDefault: persona.isDefault,
  }));

  // Combine all personas
  const allPersonas = [...chatbots, ...internalPersonaCards];

  // Filter by persona type and search
  const filteredChatbots = allPersonas.filter((chatbot) => {
    const matchesSearch = 
      chatbot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chatbot.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = 
      personaFilter === "all" ||
      (personaFilter === "external" && chatbot.personaType === "external") ||
      (personaFilter === "internal" && chatbot.personaType === "internal");

    return matchesSearch && matchesType;
  });

  const externalCount = allPersonas.filter(p => p.personaType === "external").length;
  const internalCount = allPersonas.filter(p => p.personaType === "internal").length;

  const handleToggleActive = (id: string) => {
    const agent = agents.find(a => a.id === id);
    if (agent) {
      updateAgent(id, {
        status: agent.status === 'active' ? 'inactive' : 'active'
      });
    }
  };

  const handleUpdateChannels = (id: string, channels: any) => {
    // Update the agent's channel data - store in agentData for persistence
    const agent = agents.find(a => a.id === id);
    if (agent) {
      updateAgent(id, {
        agentData: {
          ...agent.agentData,
          channels: channels
        }
      });
    }
  };

  return (
    <div className="flex-1 w-full">
      <div className={cn("w-full p-4 sm:p-6 lg:p-8", hideNavbar && "pt-0")}>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-semibold text-brand-neutral-dark mb-1">
                My Chatbots
              </h1>
              <p className="text-brand-neutral">
                View your created Agents.
              </p>
            </div>
          </div>

          {/* Filter Tabs */}
          {isTopLevelEnterprise && (
            <div className="mb-4">
              <Tabs value={personaFilter} onValueChange={(value) => setPersonaFilter(value as any)}>
                <TabsList className="grid w-full max-w-md grid-cols-3">
                  <TabsTrigger value="all">
                    All ({allPersonas.length})
                  </TabsTrigger>
                  <TabsTrigger value="external" className="gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    External ({externalCount})
                  </TabsTrigger>
                  <TabsTrigger value="internal" className="gap-1.5">
                    <Lock className="h-3.5 w-3.5" />
                    Internal ({internalCount})
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          )}

          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-neutral w-5 h-5" />
            <Input
              type="text"
              placeholder="Search chatbots..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-border focus:border-brand-primary focus:ring-brand-primary/20"
            />
          </div>
        </div>

        {/* Chatbots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Create New Agent Card */}
          <div 
            onClick={onCreateAgent}
            className="bg-gradient-to-br from-brand-primary/5 to-brand-primary/10 rounded-2xl border-2 border-dashed border-brand-primary/30 p-8 flex flex-col items-center justify-center text-center min-h-[280px] hover:border-brand-primary/50 hover:bg-gradient-to-br hover:from-brand-primary/10 hover:to-brand-primary/20 transition-all duration-300 cursor-pointer group"
          >
            <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-primary/20 transition-colors">
              <Plus className="w-8 h-8 text-brand-primary" />
            </div>
            <h3 className="font-semibold text-brand-neutral-dark mb-2">
              Create Agents
            </h3>
            <p className="text-brand-neutral text-sm mb-4">
              Create self-sufficient smart agents
            </p>
            <Button
              variant="outline"
              className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
            >
              Get Started
            </Button>
          </div>

          {/* Chatbot Cards */}
          {filteredChatbots.map((chatbot) => (
            <ChatbotCard
              key={chatbot.id}
              chatbot={chatbot}
              onToggleActive={handleToggleActive}
              onUpdateChannels={handleUpdateChannels}
              onCardClick={onViewAgent}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredChatbots.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-brand-neutral/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-brand-neutral" />
            </div>
            <h3 className="font-semibold text-brand-neutral-dark mb-2">
              No chatbots found
            </h3>
            <p className="text-brand-neutral">
              Try adjusting your search criteria
            </p>
          </div>
        )}
      </div>


    </div>
  );
}