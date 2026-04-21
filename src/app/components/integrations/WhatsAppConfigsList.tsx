/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { MessageSquare, Phone, Mail, Plus, ArrowRight, Trash2 } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { cn } from "../ui/utils";

interface ProfilePicture {
  url: string;
  size?: number;
}

interface EnterpriseWhatsappConfig {
  _id: string;
  name: string;
  verifiedName: string;
  displayPhoneNumber: string;
  status: string;
  email?: string;
  about?: string;
  profilePicture?: string | ProfilePicture;
}

interface TryWhatsappConfig {
  name: string;
  whatsappLink: string;
}

interface WhatsAppConfigsListProps {
  configs: EnterpriseWhatsappConfig[];
  onConfigSelect: (config: EnterpriseWhatsappConfig) => void;
  onAddNew: () => void;
  onDelete?: (configId: string) => void;
  tryWhatsappConfig: TryWhatsappConfig;
  WhatsappQRandLink: React.ComponentType<{ data: TryWhatsappConfig }>;
  wabaCount: number;
  appName?: string;
}

export function WhatsAppConfigsList({
  configs,
  onConfigSelect,
  onAddNew,
  onDelete,
  tryWhatsappConfig,
  WhatsappQRandLink,
  wabaCount,
  appName = "App"
}: Readonly<WhatsAppConfigsListProps>) {
  const hasConfigs = configs && configs.length > 0;
  const hasReachedLimit = configs.length >= wabaCount;

  const handleAddNew = () => {
    if (hasReachedLimit && wabaCount > 0) {
      toast.warning(`You've reached the maximum limit of ${wabaCount} WhatsApp number${wabaCount > 1 ? 's' : ''}`);
      return;
    }
    onAddNew();
  };

  return (
    <div className="space-y-6">
      {/* Test Bot Section - Only show if NO numbers are integrated */}
      {!hasConfigs && tryWhatsappConfig && (
        <Card className="p-6 border border-border">
          <h3 className="text-brand-primary mb-4">
            Test Your AI Agent on WhatsApp
          </h3>
          <div className="flex flex-col items-start">
            <p className="text-brand-neutral mb-4">
              {`Scan to test your ${tryWhatsappConfig.name} bot in ${appName}'s WhatsApp`}
            </p>
            <div className="mb-4">
              {/* QR Code Placeholder */}
              <div className="bg-white p-6 rounded-xl border-2 border-border shadow-sm">
                <div className="w-48 h-48 bg-muted flex items-center justify-center text-brand-neutral">
                  QR Code Component
                </div>
              </div>
            </div>
            <p className="text-brand-neutral mb-3">OR</p>
            <a href={tryWhatsappConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full">
              <Button className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white">
                <MessageSquare className="w-4 h-4 mr-2" />
                Open in WhatsApp
              </Button>
            </a>
          </div>
        </Card>
      )}

      {/* WhatsApp Configurations Section */}
      <Card className="p-6 border border-border">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-brand-primary">
              Your WhatsApp Business Numbers
            </h3>
            <p className="text-brand-neutral mt-1">
              {hasConfigs ? `${configs.length} number${configs.length > 1 ? 's' : ''} connected` : 'Connect your WhatsApp Business Account'}
            </p>
          </div>
          {hasConfigs && (
            <Button
              onClick={handleAddNew}
              className="border border-brand-primary text-brand-primary bg-brand-primary/10 hover:text-background transition-all duration-300"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Number
            </Button>
          )}
        </div>

        {!hasConfigs && (
          <div className="bg-gradient-to-br from-brand-secondary/30 to-brand-secondary/50 rounded-lg p-12 text-center border-2 border-dashed border-border">
            <div className="relative w-20 h-20 mx-auto mb-4">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
                <FontAwesomeIcon 
                  icon={faWhatsapp}
                  size="3x" 
                  className="text-green-600"
                />
              </div>
            </div>
            <h4 className="text-brand-neutral-dark mb-2">No WhatsApp Numbers Connected</h4>
            <p className="text-brand-neutral mb-6 max-w-md mx-auto">
              Connect your WhatsApp Business Account to start managing conversations directly from your dashboard.
            </p>
            <Button
              onClick={handleAddNew}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Connect Your First Number
            </Button>
          </div>
        )}

        {hasConfigs && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {configs.map((config) => (
              <WhatsAppConfigCard
                key={config._id}
                config={config}
                onClick={() => onConfigSelect(config)}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function WhatsAppConfigCard({
  config,
  onClick,
  onDelete
}: Readonly<{
  config: EnterpriseWhatsappConfig;
  onClick: () => void;
  onDelete?: (configId: string) => void;
}>) {
  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case 'ACTIVE':
        return 'bg-green-500/20 text-green-700 border border-green-500/30';
      case 'INACTIVE':
        return 'bg-gray-500/20 text-gray-700 border border-gray-500/30';
      case 'ERROR':
        return 'bg-red-500/20 text-red-700 border border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-700 border border-gray-500/30';
    }
  };

  const getProfilePictureUrl = (profilePicture?: string | ProfilePicture): string | undefined => {
    if (!profilePicture) return undefined;
    if (typeof profilePicture === 'string') {
      return `/adminv4/uploads/${profilePicture}`;
    }
    return profilePicture.url;
  };

  const profilePictureUrl = getProfilePictureUrl(config.profilePicture);

  return (
    <Card
      onClick={onClick}
      className="p-6 group border border-border hover:shadow-lg hover:ring-2 hover:ring-brand-primary/30 transition-all cursor-pointer relative"
    >
      {/* Delete Button - Top Right */}
      {onDelete && (
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 text-red-600 hover:text-red-700 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(config._id);
          }}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      )}

      <div className="flex flex-col justify-between" onClick={onClick}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            {profilePictureUrl ? (
              <img
                src={profilePictureUrl}
                alt={config.name}
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
            ) : (
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mr-3">
                <FontAwesomeIcon 
                  icon={faWhatsapp}
                  size="xl" 
                  className="text-green-600"
                />
              </div>
            )}
            <div>
              <h4 className="text-brand-neutral-dark">{config.name}</h4>
              <p className="text-brand-neutral">{config.verifiedName}</p>
            </div>
          </div>
          <Badge className={cn(getStatusColor(config.status), 'px-2')}>
            {config.status}
          </Badge>
        </div>

        <CardContent className="p-0 space-y-2">
          <div className="flex items-center">
            <Phone className="w-4 h-4 mr-2 text-brand-neutral" />
            <span className="text-brand-neutral-dark">{config.displayPhoneNumber}</span>
          </div>

          {config.email && (
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-brand-neutral" />
              <span className="text-brand-neutral">{config.email}</span>
            </div>
          )}

          {config.about && (
            <p className="text-brand-neutral mt-2 line-clamp-2">{config.about}</p>
          )}
        </CardContent>
      </div>

      <div className="mt-4 pt-4 border-t border-border" onClick={onClick}>
        <button className="text-brand-primary flex items-center cursor-pointer">
          View Details
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </Card>
  );
}