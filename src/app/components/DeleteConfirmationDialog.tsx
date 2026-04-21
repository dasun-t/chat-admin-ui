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
import { AlertTriangle, Trash2, MessageSquare, PhoneOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './ui/utils';

interface DeleteConfirmationDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export function DeleteConfirmationDialog({
  isOpen,
  onOpenChange,
  onConfirm,
  isDeleting,
}: Readonly<DeleteConfirmationDialogProps>) {
  const [confirmText, setConfirmText] = useState('');
  const REQUIRED_TEXT = 'DELETE';
  const isConfirmValid = confirmText.trim().toUpperCase() === REQUIRED_TEXT;

  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setConfirmText('');
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (isConfirmValid && !isDeleting) {
      onConfirm();
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[500px]">
        <AlertDialogHeader>
          {/* Warning Icon with Animation */}
          <div className="flex justify-center mb-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full animate-pulse" />
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20">
                <AlertTriangle className="w-8 h-8 text-red-600" strokeWidth={2} />
              </div>
            </motion.div>
          </div>

          <AlertDialogTitle className="text-center text-2xl">
            Delete WhatsApp Integration
          </AlertDialogTitle>
        </AlertDialogHeader>

        <div className="space-y-4 py-4">
          {/* Critical Warning Banner */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 border-l-4 border-red-600 rounded-r-lg"
          >
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-sm font-semibold text-red-600">
              This action cannot be undone.
            </p>
          </motion.div>

          {/* What will be deleted - Bullet Points */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2 p-4 bg-muted/50 rounded-lg border border-border"
          >
            <p className="text-sm font-medium text-foreground mb-3">
              This will permanently delete:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2.5 text-sm text-brand-neutral">
                <PhoneOff className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>WhatsApp number integration and disconnect from system</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-brand-neutral">
                <MessageSquare className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>All WhatsApp templates associated with this number</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-brand-neutral">
                <Trash2 className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Configuration settings and webhook data</span>
              </li>
            </ul>
          </motion.div>

          {/* Type to Confirm Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3 pt-2"
          >
            <Label htmlFor="confirm-text" className="text-sm font-medium text-foreground">
              To confirm, type <span className="font-bold text-red-600">{REQUIRED_TEXT}</span> below:
            </Label>
            <div className="relative">
              <Input
                id="confirm-text"
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={`Type "${REQUIRED_TEXT}" to confirm`}
                disabled={isDeleting}
                autoComplete="off"
                className={cn(
                  "font-bold text-red-600 placeholder:text-muted-foreground placeholder:font-normal",
                  "border-2 border-red-500 focus-visible:ring-red-500 focus-visible:ring-offset-0",
                  "bg-red-50/50 dark:bg-red-950/10",
                  isDeleting && "opacity-50 cursor-not-allowed"
                )}
              />
              <AnimatePresence>
                {confirmText && !isConfirmValid && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {confirmText && !isConfirmValid && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-600 font-medium"
              >
                Please type "{REQUIRED_TEXT}" exactly as shown
              </motion.p>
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
