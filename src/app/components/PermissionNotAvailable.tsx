/*
 * (C) Copyright 2010-2025 year hSenid Mobile Solutions (Pvt) Limited.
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
import React from "react";
import { motion } from "motion/react";
import { ShieldAlert, ArrowLeft, HelpCircle, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface PermissionNotAvailableProps {
  feature?: string;
  onBack?: () => void;
  onContactSupport?: () => void;
}

export default function PermissionNotAvailable({
  feature = "this feature",
  onBack,
  onContactSupport,
}: PermissionNotAvailableProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="relative overflow-hidden border-border shadow-xl">
          {/* Decorative gradient background */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary" />
          
          <div className="p-12 text-center">
            {/* Animated Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative inline-block mb-8"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-destructive/20 blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              <div className="relative w-24 h-24 bg-gradient-to-br from-destructive/10 via-destructive/5 to-transparent rounded-full flex items-center justify-center border border-destructive/20">
                <ShieldAlert className="w-12 h-12 text-destructive" strokeWidth={1.5} />
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-semibold text-foreground mb-3"
            >
              Permission Not Available
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed"
            >
              You do not have the required permissions to access {feature}.
            </motion.p>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-muted/50 rounded-xl p-6 mb-8 text-left max-w-lg mx-auto"
            >
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm text-foreground mb-2">
                    Why am I seeing this?
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This feature requires special permissions that have not been granted to your account. 
                    Please contact your administrator or support team to request access.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {onBack && (
                <Button
                  onClick={onBack}
                  variant="outline"
                  className="min-w-[160px] border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Go Back
                </Button>
              )}
              
              <Button
                onClick={onContactSupport}
                className="min-w-[160px] bg-brand-primary hover:bg-brand-primary-dark text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 pt-6 border-t border-border"
            >
              <p className="text-sm text-muted-foreground">
                Need immediate assistance? Contact your system administrator or{" "}
                <span className="text-brand-primary hover:text-brand-primary-dark cursor-pointer font-medium transition-colors">
                  visit our help center
                </span>
              </p>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
