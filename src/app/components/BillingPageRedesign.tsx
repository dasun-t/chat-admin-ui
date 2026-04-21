"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  Check,
  ExternalLink,
  CreditCard,
  Loader2,
} from "lucide-react";
import { enqueueSnackbar } from "notistack";
import { cn } from "./ui/utils";

// ============================================================
// SECTION 1: TYPE DEFINITIONS
// ============================================================
interface PaymentPlanDetailsResp {
  plans: PaymentPlan[];
  trailDays: number;
  preNotificationDays: number;
}

interface Price {
  monthly: number;
  yearly: number;
}

interface PaymentPlan {
  _id: string;
  plan_name: string;
  plan_icon: string;
  price: Price;
  duration_value: number;
  duration_unit: string;
  status: string;
  permission: string[];
  feature_items: FeatureItem[];
  display_order: number;
  stripe_price_label: string;
  trial_period_days: number;
}

interface FeatureItem {
  table_msg: string;
  table_value: boolean | string | number;
}

interface SubscriptionInfoResp {
  data: {
    packageId?: string;
    url?: string;
  };
}

interface Enterprise {
  id: string;
  name: string;
  website?: string;
  monthly_subscription: boolean;
}

// ============================================================
// SECTION 2: COMPONENT
// ============================================================
export default function BillingPageRedesign() {

  // ============================================================
  // SECTION 3: MOCK DATA (for demo purposes)
  // ============================================================
  // Mock payment plans data
  const paymentPlansData: PaymentPlanDetailsResp = {
    plans: [
      {
        _id: "plan_starter",
        plan_name: "Starter",
        plan_icon: "🌱",
        price: { monthly: 29, yearly: 290 },
        duration_value: 1,
        duration_unit: "month",
        status: "active",
        permission: ["basic"],
        feature_items: [
          { table_msg: "Active Chatbots", table_value: 1 },
          { table_msg: "Monthly Conversations", table_value: "1,000" },
          { table_msg: "AI Training", table_value: true },
          { table_msg: "WhatsApp Integration", table_value: true },
          { table_msg: "Custom Branding", table_value: false },
          { table_msg: "Priority Support", table_value: false },
          { table_msg: "Analytics Dashboard", table_value: true },
          { table_msg: "API Access", table_value: false },
        ],
        display_order: 1,
        stripe_price_label: "price_starter",
        trial_period_days: 14,
      },
      {
        _id: "plan_professional",
        plan_name: "Professional",
        plan_icon: "🚀",
        price: { monthly: 99, yearly: 990 },
        duration_value: 1,
        duration_unit: "month",
        status: "active",
        permission: ["basic", "advanced"],
        feature_items: [
          { table_msg: "Active Chatbots", table_value: 5 },
          { table_msg: "Monthly Conversations", table_value: "10,000" },
          { table_msg: "AI Training", table_value: true },
          { table_msg: "WhatsApp Integration", table_value: true },
          { table_msg: "Custom Branding", table_value: true },
          { table_msg: "Priority Support", table_value: true },
          { table_msg: "Analytics Dashboard", table_value: true },
          { table_msg: "API Access", table_value: true },
        ],
        display_order: 2,
        stripe_price_label: "price_professional",
        trial_period_days: 14,
      },
      {
        _id: "plan_enterprise",
        plan_name: "Enterprise",
        plan_icon: "⭐",
        price: { monthly: 299, yearly: 2990 },
        duration_value: 1,
        duration_unit: "month",
        status: "active",
        permission: ["basic", "advanced", "premium"],
        feature_items: [
          { table_msg: "Active Chatbots", table_value: "Unlimited" },
          { table_msg: "Monthly Conversations", table_value: "Unlimited" },
          { table_msg: "AI Training", table_value: true },
          { table_msg: "WhatsApp Integration", table_value: true },
          { table_msg: "Custom Branding", table_value: true },
          { table_msg: "Priority Support", table_value: true },
          { table_msg: "Analytics Dashboard", table_value: true },
          { table_msg: "API Access", table_value: true },
        ],
        display_order: 3,
        stripe_price_label: "price_enterprise",
        trial_period_days: 14,
      },
    ],
    trailDays: 14,
    preNotificationDays: 7,
  };

  // Mock subscription info - currently on Professional plan
  const subscriptionInfo: SubscriptionInfoResp = {
    data: {
      packageId: "plan_professional",
      url: "https://billing.stripe.com/p/login/test_demo",
    },
  };

  // Mock enterprise data
  const enterpriseData: Enterprise = {
    id: "ent_001",
    name: "Mamaearth Customer Care",
    website: "https://mamaearth.in",
    monthly_subscription: true,
  };

  const paymentPlansError = null;
  const subscriptionError = null;
  const enterpriseError = null;

  // ============================================================
  // SECTION 4: STATE MANAGEMENT
  // ============================================================
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number | null>(
    null
  );
  const [actionType, setActionType] = useState<"purchase" | "upgrade" | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  // ============================================================
  // SECTION 5: DERIVED DATA
  // ============================================================
  const plans = paymentPlansData?.plans || [];
  const currentPlanId = subscriptionInfo?.data?.packageId;
  const manageSubscriptionUrl = subscriptionInfo?.data?.url;

  // Sort plans by display_order
  const sortedPlans = [...plans].sort(
    (a, b) => a.display_order - b.display_order
  );

  // Get current plan details
  const currentPlan = sortedPlans.find((plan) => plan._id === currentPlanId);

  // Get all unique features for comparison table
  const allFeatures: string[] = [];
  if (sortedPlans.length > 0 && sortedPlans[0].feature_items) {
    sortedPlans[0].feature_items.forEach((item) => {
      allFeatures.push(item.table_msg);
    });
  }

  // ============================================================
  // SECTION 6: HELPER FUNCTIONS
  // ============================================================
  const isCurrentPlan = (plan: PaymentPlan): boolean => {
    return plan._id === currentPlanId;
  };

  const getAvatarColor = (name: string): string => {
    const colorVariants = [
      "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
      "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
      "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
      "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
    ];
    const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colorVariants[hash % colorVariants.length];
  };

  const getInitials = (name: string): string => {
    const words = name.trim().split(" ");
    if (words.length >= 2) {
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const renderFeatureValue = (value: any) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 mx-auto text-brand-primary" />
      ) : (
        <span className="text-muted-foreground">-</span>
      );
    }
    return <span className="text-foreground">{value}</span>;
  };

  // ============================================================
  // SECTION 7: ACTION HANDLERS
  // ============================================================
  const handleSelectPlan = (index: number) => {
    const plan = sortedPlans[index];
    if (isCurrentPlan(plan)) return;

    setSelectedPlanIndex(index);
    setActionType(currentPlanId ? "upgrade" : "purchase");
    setShowConfirmDialog(true);
  };

  const handlePurchasePlan = async (index: number) => {
    try {
      const selectedPackage = sortedPlans[index];
      setIsLoading(true);

      const response = await fetch(`/adminv2/api/payment-plan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ planId: selectedPackage._id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error:", errorData);
        enqueueSnackbar("Failed to initiate purchase", { variant: "error" });
        setIsLoading(false);
        return;
      }

      const result = await response.json();
      const redirectUrl = result.redirectUrl;

      if (redirectUrl) {
        window.location.assign(redirectUrl);
      } else {
        enqueueSnackbar("No redirect URL received", { variant: "error" });
        setIsLoading(false);
      }
    } catch (error: any) {
      setIsLoading(false);
      console.error("Error occurred while submitting:", error);
      enqueueSnackbar("An error occurred during purchase", { variant: "error" });
    }
  };

  const handlePackageUpgrade = async (index: number) => {
    try {
      const selectedPackage = sortedPlans[index];
      setIsLoading(true);

      const requestBody = {
        id: selectedPackage._id,
      };

      const response = await fetch("/adminv2/api/subscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        console.error("Failed to fetch:", response.statusText);
        enqueueSnackbar("Couldn't update the package", { variant: "error" });
        setIsLoading(false);
        return;
      }

      const responseData = await response.json();

      if (responseData.message === "success" && responseData.data?.redirectUrl) {
        window.location.href = responseData.data.redirectUrl;
      } else {
        console.error("Couldn't update the package or URL is undefined");
        enqueueSnackbar("Couldn't update the package", { variant: "error" });
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      enqueueSnackbar("An error occurred during upgrade", { variant: "error" });
      setIsLoading(false);
    }
  };

  const confirmAction = async () => {
    setShowConfirmDialog(false);

    if (selectedPlanIndex !== null) {
      if (actionType === "purchase") {
        await handlePurchasePlan(selectedPlanIndex);
      } else if (actionType === "upgrade") {
        await handlePackageUpgrade(selectedPlanIndex);
      }
      setSelectedPlanIndex(null);
      setActionType(null);
    }
  };

  const cancelAction = () => {
    setSelectedPlanIndex(null);
    setActionType(null);
    setShowConfirmDialog(false);
  };

  // ============================================================
  // SECTION 8: LOADING STATE
  // ============================================================
  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 mx-auto mb-4 text-brand-primary animate-spin" />
          <p className="text-muted-foreground">Processing your request...</p>
        </div>
      </div>
    );
  }

  // ============================================================
  // SECTION 9: ERROR STATE
  // ============================================================
  if (paymentPlansError || subscriptionError || enterpriseError) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Failed to load billing information</p>
        </div>
      </div>
    );
  }

  // ============================================================
  // SECTION 10: MAIN RENDER
  // ============================================================
  return (
    <div className="flex-1 flex flex-col">
      {/* ========== HEADER ========== */}
      <div className="px-8 py-6 border-b border-border/60">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Billing & Subscriptions
          </h1>
          <p className="text-muted-foreground mt-1">
            Choose the perfect plan for your needs and manage your subscription
          </p>
        </div>
      </div>

      {/* ========== CONTENT AREA ========== */}
      <div className="flex-1 px-8 py-8 overflow-auto">
        <div className="space-y-10">
          {/* ========== CURRENT PLAN CARD ========== */}
          {currentPlan && enterpriseData && (
            <Card className="border-l-4 border-l-brand-primary border-border/60">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback
                        className={getAvatarColor(enterpriseData.name)}
                      >
                        {getInitials(enterpriseData.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {enterpriseData.name}
                      </h3>
                      {enterpriseData.website && (
                        <p className="text-sm text-muted-foreground">
                          {enterpriseData.website}
                        </p>
                      )}
                      <Badge 
                        variant="outline"
                        className="mt-2 bg-brand-primary/10 text-brand-primary border-brand-primary/20"
                      >
                        <CreditCard className="w-3 h-3 mr-1" />
                        Current Plan: {currentPlan.plan_name}
                      </Badge>
                    </div>
                  </div>

                  {manageSubscriptionUrl && (
                    <Button
                      onClick={() => window.open(manageSubscriptionUrl, "_blank")}
                      className="gap-2 bg-brand-primary hover:bg-brand-primary-dark text-white"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Manage Subscription
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* ========== PRICING CARDS ========== */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sortedPlans.slice(0, 3).map((plan, index) => {
              const isCurrent = isCurrentPlan(plan);
              const price = plan.price.monthly;

              return (
                <Card
                  key={plan._id}
                  className={cn(
                    "relative transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-border/60",
                    isCurrent && "border-brand-primary border-2"
                  )}
                >
                  {isCurrent && (
                    <Badge 
                      variant="outline"
                      className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary/10 text-brand-primary border-brand-primary/20"
                    >
                      Current Plan
                    </Badge>
                  )}

                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl">
                      {plan.plan_name}
                    </CardTitle>
                    <div className="mt-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-foreground">
                          ${price}
                        </span>
                        <span className="text-muted-foreground">
                          /month
                        </span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Top features */}
                    <ul className="space-y-2.5">
                      {plan.feature_items.slice(0, 6).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-foreground">
                            {feature.table_msg}:{" "}
                            {typeof feature.table_value === "boolean"
                              ? feature.table_value
                                ? "Included"
                                : "Not included"
                              : feature.table_value}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      onClick={() => handleSelectPlan(index)}
                      disabled={isCurrent}
                      className={cn(
                        "w-full mt-4 transition-all duration-200",
                        isCurrent
                          ? "bg-muted text-muted-foreground cursor-not-allowed"
                          : "bg-brand-primary hover:bg-brand-primary-dark text-white"
                      )}
                    >
                      {isCurrent ? "Current Plan" : "Select Plan"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* ========== FEATURE COMPARISON TABLE ========== */}
          <Card className="border-border/60">
            <CardHeader>
              <CardTitle>Compare Plans in Detail</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                See all features across plans
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted hover:bg-muted border-b-2 border-border">
                      <TableHead className="font-semibold text-foreground w-1/4 pl-6">
                        Feature
                      </TableHead>
                      {sortedPlans.slice(0, 3).map((plan) => (
                        <TableHead
                          key={plan._id}
                          className="text-center font-semibold text-foreground"
                        >
                          {plan.plan_name}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allFeatures.map((featureName, featureIndex) => (
                      <TableRow
                        key={featureIndex}
                        className={cn(
                          "hover:bg-muted/50 transition-colors",
                          featureIndex % 2 === 0 && "bg-muted/20"
                        )}
                      >
                        <TableCell className="font-medium text-foreground pl-6">
                          {featureName}
                        </TableCell>
                        {sortedPlans.slice(0, 3).map((plan) => {
                          const featureValue =
                            plan.feature_items[featureIndex]?.table_value;
                          return (
                            <TableCell key={plan._id} className="text-center">
                              {renderFeatureValue(featureValue)}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}

                    {/* Price Row */}
                    <TableRow className="bg-brand-primary/5 hover:bg-brand-primary/10 border-t-2 border-border">
                      <TableCell className="font-semibold text-foreground pl-6">
                        Price (per month)
                      </TableCell>
                      {sortedPlans.slice(0, 3).map((plan) => (
                        <TableCell
                          key={plan._id}
                          className="text-center font-bold text-brand-primary"
                        >
                          ${plan.price.monthly}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* ========== SUPPORT SECTION ========== */}
          <div className="text-center py-4">
            <p className="text-muted-foreground">
              Need to cancel your subscription? Contact our support team at{" "}
              <a
                href="mailto:support@hellosprout.ai"
                className="text-brand-primary font-semibold hover:underline transition-colors"
              >
                support@hellosprout.ai
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* ========== CONFIRMATION DIALOG ========== */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Confirm Plan {actionType === "purchase" ? "Purchase" : "Upgrade"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {selectedPlanIndex !== null && sortedPlans[selectedPlanIndex] && (
                <>
                  You're about to{" "}
                  {actionType === "purchase" ? "subscribe to" : "upgrade to"} the{" "}
                  <span className="font-semibold text-brand-primary">
                    {sortedPlans[selectedPlanIndex].plan_name}
                  </span>{" "}
                  plan at{" "}
                  <span className="font-semibold">
                    ${sortedPlans[selectedPlanIndex].price.monthly}/month
                  </span>
                  . You'll be redirected to Stripe to complete the payment.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelAction}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmAction}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              Continue to Payment
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
