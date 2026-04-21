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
import React, { useState, useEffect } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
} from './ui/alert-dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { AlertTriangle, MessageSquare, Zap, Building2, FileText, ShieldAlert, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './ui/utils';

interface DeleteConfirmationDialogVariant4Props {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export function DeleteConfirmationDialogVariant4({
  isOpen,
  onOpenChange,
  onConfirm,
  isDeleting,
}: Readonly<DeleteConfirmationDialogVariant4Props>) {
  const [confirmText, setConfirmText] = useState('');
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const REQUIRED_TEXT = 'DELETE INTEGRATION';
  const isConfirmValid = confirmText.trim() === REQUIRED_TEXT && isCheckboxChecked;

  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setConfirmText('');
      setIsCheckboxChecked(false);
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (isConfirmValid && !isDeleting) {
      onConfirm();
    }
  };

  // Combine all impacts into one array
  const allImpacts = [
    {
      icon: MessageSquare,
      text: "All active customer conversations end",
      highlight: "immediately",
      suffix: "- No warning to customers"
    },
    {
      icon: Zap,
      text: "Automated workflows stop",
      highlight: "instantly",
      suffix: "- Customers won't receive responses"
    },
    {
      icon: Building2,
      text: "Business verification and profile",
      highlight: "permanently deleted"
    },
    {
      icon: FileText,
      text: "All message templates lost - Must recreate from",
      highlight: "scratch"
    }
  ];

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[600px] p-0 rounded-xl max-h-[90dvh] overflow-y-auto scrollbar-extra-thin">
        {/* Danger Header with Gradient */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-red-500/10 to-red-600/10 p-6 border-b border-red-500/20"
        >
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex-shrink-0"
            >
              <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center border border-red-500/20">
                <AlertTriangle className="w-8 h-8 text-red-600" strokeWidth={2.5} />
              </div>
            </motion.div>
            <div className="flex-1">
              <AlertDialogTitle className="text-foreground text-2xl mb-1">
                Delete WhatsApp Integration
              </AlertDialogTitle>
              <p className="text-brand-neutral text-sm">
                Critical action requiring confirmation
              </p>
            </div>
          </div>
        </motion.div>

        <div className="p-6 space-y-5">
          {/* Permanent Warning Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center gap-2 py-2 px-4 bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-800/50 rounded-full w-fit mx-auto"
          >
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span className="text-xs font-bold text-red-600">
              <strong>PERMANENT</strong> • <strong>IRREVERSIBLE</strong> • <strong>NO RECOVERY</strong>
            </span>
          </motion.div>

          {/* All Impacts - Combined Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <h4 className="font-bold text-foreground flex items-center gap-2 text-sm text-red-600">
              <AlertTriangle className="w-5 h-5" />
              CONSEQUENCES OF DELETION
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {allImpacts.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-start gap-3 p-3 bg-red-50/50 dark:bg-red-950/10 border border-red-200/30 dark:border-red-900/20 rounded-lg"
                  >
                    <Icon className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                    <span className="text-sm text-brand-neutral">
                      {item.text}{' '}
                      <span className="font-bold text-red-600">{item.highlight}</span>
                      {item.suffix && <span> {item.suffix}</span>}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Separation Line */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-4 text-xs font-bold text-red-600">
                CONFIRMATION REQUIRED
              </span>
            </div>
          </div>

          {/* Confirmation Steps */}
          <div className="space-y-4">
            {/* Step 1: Checkbox */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-red-600">
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                  'bg-red-500/20 text-red-600',
                )}>
                  1
                </div>
                STEP 1: ACKNOWLEDGE THE CONSEQUENCES
              </div>
              <div className="flex items-start gap-3 p-4 border border-border rounded-xl bg-muted/30">
                <Checkbox
                  id="confirm-understand-v4"
                  checked={isCheckboxChecked}
                  onCheckedChange={(checked) => setIsCheckboxChecked(checked as boolean)}
                  disabled={isDeleting}
                  className="mt-0.5"
                />
                <label
                  htmlFor="confirm-understand-v4"
                  className="text-sm font-medium text-foreground cursor-pointer select-none leading-tight"
                >
                  I understand this is a permanent action and all data listed above will be lost{' '}
                  <span className="font-bold text-red-600">forever</span> with{' '}
                  <span className="font-bold text-red-600">no possibility of recovery</span>
                </label>
              </div>
            </div>

            {/* Step 2: Type to Confirm */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-red-600">
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                  'bg-red-500/20 text-red-600',
                )}>
                  2
                </div>
                STEP 2: TYPE TO CONFIRM DELETION
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-text-v4" className="text-sm font-medium text-foreground">
                  Type the following exactly: <code className="px-2 py-1 bg-red-50 dark:bg-red-950/20 text-red-600 rounded-md font-mono text-xs font-bold border border-red-500/20">{REQUIRED_TEXT}</code>
                </Label>
                <Input
                  id="confirm-text-v4"
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={`Type "${REQUIRED_TEXT}"`}
                  disabled={isDeleting || !isCheckboxChecked}
                  autoComplete="off"
                  className={cn(
                    "font-bold text-red-600 placeholder:text-muted-foreground placeholder:font-normal",
                    "border-2 border-red-500/50 focus-visible:ring-red-400 focus-visible:ring-1 focus-visible:border-red-500",
                    "bg-red-50/50 dark:bg-red-950/10",
                    (isDeleting || !isCheckboxChecked) && "opacity-50 cursor-not-allowed"
                  )}
                />
                {isCheckboxChecked && confirmText && confirmText.trim() !== REQUIRED_TEXT && (
                  <p className="text-xs text-red-600 font-medium">
                    Text doesn't match. Type exactly as shown above.
                  </p>
                )}
                {isCheckboxChecked && confirmText.trim() === REQUIRED_TEXT && (
                  <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    Confirmed. You can now proceed with deletion.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <AlertDialogFooter className="bg-muted/30 p-6 gap-2 sm:gap-2">
          <AlertDialogCancel disabled={isDeleting} className="sm:w-auto">
            Cancel
          </AlertDialogCancel>
          <Button
            onClick={handleConfirm}
            disabled={!isConfirmValid || isDeleting}
            className={cn(
              "sm:w-auto",
              isConfirmValid && !isDeleting
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-muted text-muted-foreground cursor-not-allowed hover:bg-muted"
            )}
          >
            {isDeleting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full"
                />
                Deleting...
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 mr-2" />
                Delete Permanently
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
