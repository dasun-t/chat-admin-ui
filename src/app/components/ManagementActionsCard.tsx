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
import { Button } from './ui/button';
import { Trash2, AlertTriangle } from 'lucide-react';

interface ManagementActionsCardProps {
  onDeleteClick: () => void;
  isDeleting?: boolean;
}

export function ManagementActionsCard({
  onDeleteClick,
  isDeleting = false,
}: ManagementActionsCardProps) {
  return (
    <Card className="border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <div className="text-lg text-brand-neutral-dark">Management Actions</div>
            <p className="text-sm text-brand-neutral font-normal mt-1">
              Critical integration settings
            </p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Info message */}
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-800/50 rounded-lg p-4">
          <p className="text-sm text-brand-neutral">
            Deleting your integration will permanently remove all WhatsApp connection data. 
            This action cannot be undone.
          </p>
        </div>

        {/* Delete Button */}
        <Button
          variant="outline"
          onClick={onDeleteClick}
          disabled={isDeleting}
          className="w-full border-red-500/50 text-red-600 hover:bg-red-50 hover:border-red-500"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          {isDeleting ? 'Deleting...' : 'Delete Integration'}
        </Button>
      </CardContent>
    </Card>
  );
}
