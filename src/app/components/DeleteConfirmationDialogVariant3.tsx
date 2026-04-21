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
import { AlertTriangle, XCircle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './ui/utils';

interface DeleteConfirmationDialogVariant3Props {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export function DeleteConfirmationDialogVariant3({
  isOpen,
  onOpenChange,
  onConfirm,
  isDeleting,
}: Readonly<DeleteConfirmationDialogVariant3Props>) {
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
      <AlertDialogContent className="sm:max-w-[520px]">
        <AlertDialogHeader>
          {/* Intense Warning Icon */}
          <div className="flex justify-center mb-3">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-red-500/30 blur-2xl rounded-full"
              />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-red-500/10 to-red-600/10 flex items-center justify-center border-2 border-red-500/20">
                <AlertTriangle className="w-10 h-10 text-red-600" strokeWidth={2.5} />
              </div>
            </motion.div>
          </div>

          <AlertDialogTitle className="text-center text-2xl font-bold">
            Delete WhatsApp Integration
          </AlertDialogTitle>
        </AlertDialogHeader>

        <div className="space-y-4 py-4">
          {/* Prominent Warning */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-red-500/10 p-4 rounded-xl text-center border border-red-500/20"
          >
            <p className="text-red-600 font-bold text-base leading-tight">
              This action is permanent and irreversible
            </p>
            <p className="text-red-600/80 text-xs mt-1.5 font-medium">
              NO RECOVERY • NO UNDO • CANNOT BE RESTORED
            </p>
          </motion.div>

          {/* Compact Consequences List */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 rounded-xl p-4"
          >
            <p className="text-brand-neutral font-semibold text-sm mb-3 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-500" />
              All of this will be lost forever:
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-brand-neutral">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span>Conversation history</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-neutral">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span>Active conversations</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-neutral">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span>Automated responses</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-neutral">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span>Quality ratings & limits</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-neutral">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span>Business profile</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-neutral">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span>All templates</span>
              </div>
            </div>
          </motion.div>

          {/* Compact Confirmation */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4 p-4 border border-border rounded-xl bg-muted/30"
          >
            {/* Checkbox */}
            <div className="flex items-start gap-3">
              <Checkbox
                id="confirm-understand-v3"
                checked={isCheckboxChecked}
                onCheckedChange={(checked) => setIsCheckboxChecked(checked as boolean)}
                disabled={isDeleting}
                className="mt-0.5"
              />
              <label
                htmlFor="confirm-understand-v3"
                className="text-sm font-medium text-foreground cursor-pointer select-none leading-tight"
              >
                I understand all data will be permanently deleted with no way to recover it
              </label>
            </div>

            {/* Type to Confirm */}
            <div className="space-y-2">
              <Label htmlFor="confirm-text-v3" className="text-sm font-medium text-foreground">
                Type <span className="text-red-600 bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded-md font-mono text-xs border border-red-500/20">{REQUIRED_TEXT}</span>:
              </Label>
              <div className="relative">
                <Input
                  id="confirm-text-v3"
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="Type here to confirm..."
                  disabled={isDeleting || !isCheckboxChecked}
                  autoComplete="off"
                  className={cn(
                    "font-bold text-red-600 placeholder:text-muted-foreground placeholder:font-normal",
                    "border-2 border-red-500/50 focus-visible:ring-red-500 focus-visible:ring-offset-0 focus-visible:border-red-500",
                    "bg-red-50/50 dark:bg-red-950/10 text-center",
                    (isDeleting || !isCheckboxChecked) && "opacity-50 cursor-not-allowed"
                  )}
                />
                <AnimatePresence>
                  {confirmText.trim().toUpperCase() === REQUIRED_TEXT && (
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
            </div>
          </motion.div>
        </div>

        <AlertDialogFooter className="gap-2 sm:gap-2 pt-2">
          <AlertDialogCancel disabled={isDeleting} className="sm:flex-1">
            Cancel
          </AlertDialogCancel>
          <Button
            onClick={handleConfirm}
            disabled={!isConfirmValid || isDeleting}
            className={cn(
              "sm:flex-1",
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