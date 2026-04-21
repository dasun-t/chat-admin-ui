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
import { AlertTriangle, XCircle, Lock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './ui/utils';

interface DeleteConfirmationDialogEnhancedProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export function DeleteConfirmationDialogEnhanced({
  isOpen,
  onOpenChange,
  onConfirm,
  isDeleting,
}: Readonly<DeleteConfirmationDialogEnhancedProps>) {
  const [confirmText, setConfirmText] = useState('');
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const REQUIRED_TEXT = 'DELETE INTEGRATION';
  const isConfirmValid = confirmText.trim().toUpperCase() === REQUIRED_TEXT && isCheckboxChecked;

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

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[550px]">
        
        <AlertDialogHeader>
          {/* Warning Icon with Pulse Animation */}
          <div className="flex justify-center mb-4 mt-2">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="relative"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full"
              />
              <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20">
                <AlertTriangle className="w-10 h-10 text-red-600" strokeWidth={2.5} />
              </div>
            </motion.div>
          </div>

          <AlertDialogTitle className="text-center text-2xl">
            Delete WhatsApp Integration
          </AlertDialogTitle>
          <p className="text-center text-sm text-brand-neutral pt-2">
            This action is <span className="font-bold text-red-600">permanent</span> and <span className="font-bold text-red-600">irreversible</span>
          </p>
        </AlertDialogHeader>

        <div className="space-y-5 py-4">
          {/* Critical Consequences Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3 p-5 bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 rounded-xl"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-red-600 text-sm">
                What You'll Lose Forever:
              </h4>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-3 text-sm text-brand-neutral">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>All conversation history - Cannot be recovered</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-neutral">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>Active customer conversations - Will be terminated immediately</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-neutral">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>Automated responses - Will stop working instantly</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-neutral">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>Phone number quality & limits - All metrics lost</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-neutral">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>Business profile & settings - Must be reconfigured</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-neutral">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>Message templates - All templates will be deleted</span>
              </li>
            </ul>
          </motion.div>

          {/* No Undo Warning Box */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/20 rounded-xl"
          >
            <Lock className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-red-600">
                No recovery possible
              </p>
              <p className="text-xs text-brand-neutral">
                Once deleted, this integration cannot be restored. You will need to completely reconfigure everything from scratch.
              </p>
            </div>
          </motion.div>

          {/* Mandatory Checkbox */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-start gap-3 p-4 border border-border rounded-xl bg-muted/30"
          >
            <Checkbox
              id="confirm-understand"
              checked={isCheckboxChecked}
              onCheckedChange={(checked) => setIsCheckboxChecked(checked as boolean)}
              disabled={isDeleting}
              className="mt-0.5"
            />
            <label
              htmlFor="confirm-understand"
              className="text-sm font-medium text-foreground cursor-pointer select-none leading-tight"
            >
              I understand this action is permanent and all data will be lost forever
            </label>
          </motion.div>

          {/* Type to Confirm Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-3 pt-1"
          >
            <Label htmlFor="confirm-text" className="text-sm font-medium text-foreground">
              Type <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-500/10 text-red-600 text-xs font-bold border border-red-500/20">{REQUIRED_TEXT}</span> below to confirm:
            </Label>
            <div className="relative">
              <Input
                id="confirm-text"
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={`Type "${REQUIRED_TEXT}"`}
                disabled={isDeleting || !isCheckboxChecked}
                autoComplete="off"
                className={cn(
                  "font-bold text-red-600 placeholder:text-muted-foreground placeholder:font-normal",
                  "border-2 border-red-500/50 focus-visible:ring-red-500 focus-visible:ring-offset-0 focus-visible:border-red-500",
                  "bg-red-50/50 dark:bg-red-950/10",
                  (isDeleting || !isCheckboxChecked) && "opacity-50 cursor-not-allowed"
                )}
              />
              <AnimatePresence>
                {confirmText && confirmText.trim().toUpperCase() === REQUIRED_TEXT && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {!isCheckboxChecked && (
              <p className="text-xs text-amber-600 font-medium">
                Please check the box above first
              </p>
            )}
          </motion.div>
        </div>

        <AlertDialogFooter className="gap-2 sm:gap-2">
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
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Permanently
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}