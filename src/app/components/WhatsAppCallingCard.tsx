/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { Phone, Info, Clock } from 'lucide-react';

interface WhatsAppCallingCardProps {
  isEnabled: boolean;
  hasPermission: boolean;
  operatingHours?: string; // e.g., "Mon-Fri, 9:00 AM - 5:00 PM PST"
  onEnableClick: () => void;
  onDisableClick: () => void;
  onContactSalesClick: () => void;
  isLoading?: boolean;
}

export function WhatsAppCallingCard({
  isEnabled,
  hasPermission,
  operatingHours,
  onEnableClick,
  onDisableClick,
  onContactSalesClick,
  isLoading = false,
}: WhatsAppCallingCardProps) {
  const getStatusBadge = () => {
    if (isEnabled) {
      return (
        <Badge className="bg-green-100 text-green-800 border-green-300">
          ENABLED
        </Badge>
      );
    }
    return (
      <Badge className="bg-gray-100 text-gray-600 border-gray-300">
        DISABLED
      </Badge>
    );
  };

  const renderActionButton = () => {
    if (!hasPermission) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="w-full">
              <Button
                disabled
                className="w-full bg-gray-100 text-gray-400 cursor-not-allowed hover:bg-gray-100"
              >
                <Phone className="w-4 h-4 mr-2" />
                Enable Calling
              </Button>
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-xs">
            <p className="text-xs mb-2">
              WhatsApp Calling is a premium feature. Contact sales to upgrade your plan.
            </p>
          </TooltipContent>
        </Tooltip>
      );
    }

    if (isEnabled) {
      return (
        <Button
          variant="outline"
          onClick={onDisableClick}
          disabled={isLoading}
          className="w-full border-destructive/50 text-destructive hover:bg-destructive/10"
        >
          <Phone className="w-4 h-4 mr-2" />
          {isLoading ? 'Disabling...' : 'Disable Calling'}
        </Button>
      );
    }

    return (
      <Button
        onClick={onEnableClick}
        disabled={isLoading}
        className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white"
      >
        <Phone className="w-4 h-4 mr-2" />
        {isLoading ? 'Loading...' : 'Enable Calling'}
      </Button>
    );
  };

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-brand-primary" />
            </div>
            <div className="flex-1">
              <div className="text-lg text-brand-neutral-dark">WhatsApp Calling</div>
              <p className="text-sm text-brand-neutral font-normal mt-1">
                Allow customers to call your business
              </p>
            </div>
          </CardTitle>
          {getStatusBadge()}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Description */}
        <div className="flex items-start gap-3 p-4 bg-brand-secondary/30 rounded-lg">
          <Info className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
          <div className="text-sm text-brand-neutral">
            <p className="mb-2">
              Enable voice calling to let customers reach you directly through WhatsApp during your business hours.
            </p>
            {!hasPermission && (
              <p className="text-amber-600 font-medium">
                This feature requires the WHATSAPP_CALLS permission.
              </p>
            )}
          </div>
        </div>

        {/* Operating Hours Display (if enabled) */}
        {isEnabled && operatingHours && (
          <div className="flex items-center justify-between py-3 px-4 bg-brand-secondary/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-brand-neutral" />
              <span className="text-brand-neutral font-medium">Call Accepted Times</span>
            </div>
            <span className="text-brand-neutral-dark text-sm">{operatingHours}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {renderActionButton()}
          
          {!hasPermission && (
            <Button
              variant="outline"
              onClick={onContactSalesClick}
              className="w-full border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10"
            >
              Contact Sales Team
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
