"use client";

import React from "react";
import { InternalPersonaSelector } from "./InternalPersonaSelector";
import { defaultInternalPersonas } from "../../data/mockInternalPersonas";
import { useAgents } from "../AgentsContext";
import type { InternalPersona } from "../../types/internal-persona";

interface SidebarInternalSupportProps {
  isCollapsed?: boolean;
  onSelectPersona: (persona: InternalPersona) => void;
}

export function SidebarInternalSupport({
  isCollapsed = false,
  onSelectPersona,
}: SidebarInternalSupportProps) {
  const { agents } = useAgents();
  
  // Get user-created internal personas from agents context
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

  return (
    <InternalPersonaSelector
      personas={allInternalPersonas}
      onSelectPersona={onSelectPersona}
      isCollapsed={isCollapsed}
    />
  );
}