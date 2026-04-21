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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Phone, CheckCircle2, Mail, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactSalesModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const FEATURES = [
  {
    icon: Phone,
    title: 'Voice Calling',
    description: 'Enable customers to call you directly through WhatsApp',
  },
  {
    icon: CheckCircle2,
    title: 'Custom Business Hours',
    description: 'Set specific times when you want to receive calls',
  },
  {
    icon: Sparkles,
    title: 'Automated Callbacks',
    description: 'Automatically call back customers who request it',
  },
];

export function ContactSalesModal({
  isOpen,
  onOpenChange,
}: ContactSalesModalProps) {
  const handleContactSales = () => {
    // In real implementation, this would open a contact form or email client
    window.location.href = 'mailto:sales@yourcompany.com?subject=WhatsApp Calling Feature Inquiry';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 p-6 border-b border-brand-primary/20">
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex-shrink-0"
            >
              <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center border border-brand-primary/20">
                <Phone className="w-8 h-8 text-brand-primary" strokeWidth={2} />
              </div>
            </motion.div>
            <div className="flex-1">
              <DialogTitle className="text-2xl text-brand-neutral-dark mb-1">
                Unlock WhatsApp Calling
              </DialogTitle>
              <p className="text-sm text-brand-neutral">
                Premium feature for enhanced customer engagement
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Feature List */}
          <div className="space-y-4">
            <h3 className="font-semibold text-brand-neutral-dark">What you'll get:</h3>
            <div className="space-y-3">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 bg-brand-secondary/30 rounded-lg"
                  >
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-brand-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-brand-neutral-dark text-sm">{feature.title}</p>
                      <p className="text-xs text-brand-neutral mt-0.5">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Call to action message */}
          <div className="bg-brand-accent/5 border border-brand-accent/20 rounded-lg p-4">
            <p className="text-sm text-brand-neutral text-center">
              Our sales team will help you upgrade your plan and get started with WhatsApp Calling
            </p>
          </div>
        </div>

        <DialogFooter className="p-6 pt-0 gap-2 sm:gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="sm:w-auto"
          >
            Maybe Later
          </Button>
          <Button
            onClick={handleContactSales}
            className="sm:w-auto bg-brand-primary hover:bg-brand-primary-dark text-white"
          >
            <Mail className="w-4 h-4 mr-2" />
            Contact Sales Team
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
