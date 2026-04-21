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
import { MessageCircle, Mail, ArrowRight, Clock, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface ChatHistoryNotEnabledProps {
  salesAdminEmail?: string;
  onContactSales?: () => void;
}

export default function ChatHistoryNotEnabled({
  salesAdminEmail = process.env.NEXT_PUBLIC_SALES_ADMIN_EMAIL || "sales@example.com",
  onContactSales,
}: ChatHistoryNotEnabledProps) {
  const handleContactSales = () => {
    if (onContactSales) {
      onContactSales();
    } else {
      window.location.href = `mailto:${salesAdminEmail}`;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <div className="p-6 pt-8 md:p-10 border-b border-border bg-gradient-to-r from-background to-muted/20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Conversations
          </h2>
          <p className="text-muted-foreground">
            Stay informed with all your chat interactions and conversations.
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-3xl"
        >
          <Card className="relative overflow-hidden border-border shadow-xl">
            {/* Decorative gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary" />

            <div className="p-10 md:p-12">
              {/* Icon with Gradient Background */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="relative inline-block mb-8"
              >
                {/* Animated glow */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-brand-primary/20 blur-2xl"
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
                
                <div className="relative w-24 h-24 bg-gradient-to-br from-brand-primary/10 via-brand-primary/5 to-transparent rounded-full flex items-center justify-center border border-brand-primary/20">
                  <MessageCircle className="w-12 h-12 text-brand-primary" strokeWidth={1.5} />
                </div>
              </motion.div>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-4"
              >
                <Badge className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-800">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Feature Activation Required
                </Badge>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-3xl font-semibold text-foreground mb-4"
              >
                Conversation History Not Enabled
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl"
              >
                This feature is not currently enabled for your account. Contact our sales team 
                to activate conversation history and unlock powerful chat analytics.
              </motion.p>

              {/* Feature Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
              >
                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-sm text-foreground mb-1">
                      Complete History
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Access all past conversations and interactions
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-sm text-foreground mb-1">
                      Advanced Analytics
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Gain insights from chat data and metrics
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-sm text-foreground mb-1">
                      Searchable Archive
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Quickly find any conversation by keyword
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-sm text-foreground mb-1">
                      Export Options
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Download conversations for compliance
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
              >
                <Button
                  onClick={handleContactSales}
                  size="lg"
                  className="group bg-brand-primary hover:bg-brand-primary-dark text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Sales Team
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

              {/* Response Time Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
              >
                <Clock className="w-4 h-4" />
                <span>Typical response time: 24 hours</span>
              </motion.div>
            </div>
          </Card>

          {/* Footer Help Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Questions about pricing or features?{" "}
              <a 
                href={`mailto:${salesAdminEmail}`}
                className="text-brand-primary hover:text-brand-primary-dark font-medium transition-colors"
              >
                Get in touch with us
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
