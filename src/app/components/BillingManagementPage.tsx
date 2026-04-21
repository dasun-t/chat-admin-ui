import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Switch } from "./ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  CreditCard,
  DollarSign,
  Calendar,
  Download,
  Filter,
  MoreVertical,
  Building2,
  TrendingUp,
  AlertCircle,
  Check,
  Crown,
  Zap,
  Users,
  MessageSquare,
  Bot,
  Settings,
  ArrowRight,
  Star,
  ChevronDown,
  Receipt,
  Activity,
  Shield,
  Clock,
  Mail,
  Phone,
  CreditCard as CreditCardIcon,
  Edit,
  Plus,
  Trash2,
  Eye,
} from "lucide-react";

interface InvoiceRecord {
  id: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  billingDate: string;
  dueDate: string;
  invoiceNumber: string;
  period: string;
}

interface EnterpriseUsage {
  enterprise: string;
  users: number;
  chatbots: number;
  conversations: number;
  monthlyActivity: number;
}

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  popular?: boolean;
  description: string;
  features: string[];
  limitations: string[];
  support: string;
  users: number | "Unlimited";
  chatbots: number | "Unlimited";
  conversations: number | "Unlimited";
  enterprises: number | "Unlimited";
}

interface PaymentMethod {
  id: string;
  type: "card" | "bank";
  last4: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

const organizationPlan = {
  current: "growth",
  name: "Growth Plan",
  price: 199,
  billingCycle: "monthly" as "monthly" | "yearly",
  nextBillingDate: "2024-10-01",
  users: 8,
  maxUsers: 10,
  chatbots: 7,
  maxChatbots: 10,
  conversations: 1200,
  maxConversations: 1500,
  enterprises: 4,
  maxEnterprises: 5,
};

const pricingPlans: PricingPlan[] = [
  {
    id: "launch",
    name: "Launch Plan",
    price: 0,
    description:
      "Perfect for getting started with basic chatbot functionality",
    features: [
      "200 replies per month",
      "1 AI agent",
      "Basic theme change",
      "Live Agent Transfer",
      "WhatsApp Chatbot",
      "Automate Conversations",
    ],
    limitations: [
      "Limited customization",
      "Basic support only",
      "No integrations",
    ],
    support: "Community Support",
    users: 1,
    chatbots: 1,
    conversations: 200,
    enterprises: 1,
  },
  {
    id: "startup",
    name: "Start-up Plan",
    price: 49,
    description:
      "Growing businesses with increased capacity needs",
    features: [
      "450 replies per month",
      "3 AI agents",
      "Advanced theme customization",
      "Live Agent Transfer",
      "WhatsApp Chatbot",
      "CRM Integration",
    ],
    limitations: ["Limited to 3 chatbots", "Basic analytics"],
    support: "Email Support",
    users: 3,
    chatbots: 3,
    conversations: 450,
    enterprises: 2,
  },
  {
    id: "basic",
    name: "Basic Plan",
    price: 99,
    popular: true,
    description:
      "Most popular choice for established businesses",
    features: [
      "900 replies per month",
      "5 AI agents",
      "Full theme customization",
      "Live Agent Transfer",
      "WhatsApp Chatbot",
      "Advanced CRM Integration",
      "Custom API Access",
    ],
    limitations: ["Limited to 5 chatbots"],
    support: "Priority Email Support",
    users: 5,
    chatbots: 5,
    conversations: 900,
    enterprises: 3,
  },
  {
    id: "growth",
    name: "Growth Plan",
    price: 199,
    description:
      "Scaling businesses with advanced requirements",
    features: [
      "1500 replies per month",
      "10 AI agents",
      "White-label solutions",
      "Live Agent Transfer",
      "Multi-channel support",
      "Advanced Analytics",
      "Custom Integrations",
      "API Access",
    ],
    limitations: [],
    support: "Live Chat Support",
    users: 10,
    chatbots: 10,
    conversations: 1500,
    enterprises: 5,
  },
  {
    id: "business",
    name: "Business Plan",
    price: 399,
    description:
      "Enterprise-grade solution with unlimited access",
    features: [
      "Unlimited replies",
      "Unlimited AI agents",
      "Complete white-label",
      "24/7 Live Support",
      "Multi-channel support",
      "Advanced Analytics",
      "Custom Integrations",
      "Dedicated account manager",
    ],
    limitations: [],
    support: "24/7 Phone & Chat Support",
    users: "Unlimited",
    chatbots: "Unlimited",
    conversations: "Unlimited",
    enterprises: "Unlimited",
  },
];

const mockInvoices: InvoiceRecord[] = [
  {
    id: "inv-001",
    amount: 199,
    status: "paid",
    billingDate: "2024-09-01",
    dueDate: "2024-09-15",
    invoiceNumber: "INV-2024-009",
    period: "September 2024",
  },
  {
    id: "inv-002",
    amount: 199,
    status: "paid",
    billingDate: "2024-08-01",
    dueDate: "2024-08-15",
    invoiceNumber: "INV-2024-008",
    period: "August 2024",
  },
  {
    id: "inv-003",
    amount: 199,
    status: "pending",
    billingDate: "2024-10-01",
    dueDate: "2024-10-15",
    invoiceNumber: "INV-2024-010",
    period: "October 2024",
  },
  {
    id: "inv-004",
    amount: 99,
    status: "paid",
    billingDate: "2024-07-01",
    dueDate: "2024-07-15",
    invoiceNumber: "INV-2024-007",
    period: "July 2024",
  },
];

const enterpriseUsageData: EnterpriseUsage[] = [
  {
    enterprise: "Mamaearth Customer Care",
    users: 25,
    chatbots: 8,
    conversations: 4500,
    monthlyActivity: 85,
  },
  {
    enterprise: "TechCorp Solutions",
    users: 18,
    chatbots: 6,
    conversations: 3200,
    monthlyActivity: 72,
  },
  {
    enterprise: "HealthFirst Medical",
    users: 15,
    chatbots: 4,
    conversations: 2800,
    monthlyActivity: 68,
  },
  {
    enterprise: "EduTech Academy",
    users: 17,
    chatbots: 3,
    conversations: 2250,
    monthlyActivity: 45,
  },
];

const paymentMethods: PaymentMethod[] = [
  {
    id: "card-1",
    type: "card",
    last4: "4242",
    brand: "Visa",
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
  },
  {
    id: "card-2",
    type: "card",
    last4: "0005",
    brand: "Mastercard",
    expiryMonth: 8,
    expiryYear: 2026,
    isDefault: false,
  },
];

export default function BillingManagementPage() {
  const [statusFilter, setStatusFilter] =
    useState<string>("all");
  const [invoices] = useState<InvoiceRecord[]>(mockInvoices);
  const [selectedPlan, setSelectedPlan] = useState<
    string | null
  >(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] =
    useState(false);
  const [billingCycle, setBillingCycle] = useState<
    "monthly" | "yearly"
  >(organizationPlan.billingCycle);

  const filteredInvoices = invoices.filter((invoice) => {
    return (
      statusFilter === "all" || invoice.status === statusFilter
    );
  });

  const getStatusColor = (status: InvoiceRecord["status"]) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case "enterprise":
        return Crown;
      case "growth":
        return TrendingUp;
      case "starter":
        return Zap;
      default:
        return Bot;
    }
  };

  const getUsagePercentage = (
    current: number,
    max: number | string,
  ) => {
    if (typeof max === "string") return 0; // Unlimited plans
    return Math.round((current / max) * 100);
  };

  const formatNumber = (num: number | string) => {
    if (typeof num === "string") return num;
    return num.toLocaleString();
  };

  const yearlyDiscount = 0.2; // 20% discount for yearly billing
  const totalMonthlyRevenue = organizationPlan.price;
  const overdueInvoices = invoices.filter(
    (invoice) => invoice.status === "overdue",
  ).length;

  const handleUpgrade = (planId: string) => {
    setSelectedPlan(planId);
    setIsUpgradeModalOpen(true);
  };

  const CurrentPlanIcon = getPlanIcon(organizationPlan.current);

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-foreground">
              Billing & Subscription
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your organization's subscription, usage,
              and billing information
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Receipt size={18} />
              Download Invoices
            </Button>
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white gap-2">
              <Settings size={18} />
              Billing Settings
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto scrollbar-thin">
        <Tabs defaultValue="plans" className="w-full">
          <div className="px-6 pt-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="plans">
                Plans & Pricing
              </TabsTrigger>
              <TabsTrigger value="overview">
                Overview
              </TabsTrigger>
              <TabsTrigger value="invoices">
                Invoice History
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent
            value="overview"
            className="space-y-6 p-6"
          >
            {/* Current Plan Card */}
            <Card className="border-2 border-brand-primary/20 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                      <CurrentPlanIcon
                        size={24}
                        className="text-brand-primary"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-xl">
                        Current Plan: {organizationPlan.name}
                      </CardTitle>
                      <p className="text-muted-foreground">
                        ${organizationPlan.price}/month • Next
                        billing:{" "}
                        {new Date(
                          organizationPlan.nextBillingDate,
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                      Active
                    </Badge>
                    <Button
                      variant="outline"
                      onClick={() => handleUpgrade("upgrade")}
                    >
                      Manage Plan
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Usage Overview */}
            <div>
              <h3 className="text-lg text-foreground mb-4">
                Organization Usage
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                        <Users
                          size={20}
                          className="text-blue-600 dark:text-blue-400"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {organizationPlan.users} /{" "}
                        {formatNumber(
                          organizationPlan.maxUsers,
                        )}
                      </span>
                    </div>
                    <h4 className="text-foreground mb-2">
                      Total Users
                    </h4>
                    <Progress
                      value={getUsagePercentage(
                        organizationPlan.users,
                        organizationPlan.maxUsers,
                      )}
                      className="h-2"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                        <Bot
                          size={20}
                          className="text-purple-600 dark:text-purple-400"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {organizationPlan.chatbots} /{" "}
                        {formatNumber(
                          organizationPlan.maxChatbots,
                        )}
                      </span>
                    </div>
                    <h4 className="text-foreground mb-2">
                      AI Agents
                    </h4>
                    <Progress
                      value={getUsagePercentage(
                        organizationPlan.chatbots,
                        organizationPlan.maxChatbots,
                      )}
                      className="h-2"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                        <MessageSquare
                          size={20}
                          className="text-green-600 dark:text-green-400"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {organizationPlan.conversations.toLocaleString()}{" "}
                        /{" "}
                        {formatNumber(
                          organizationPlan.maxConversations,
                        )}
                      </span>
                    </div>
                    <h4 className="text-foreground mb-2">
                      Conversations
                    </h4>
                    <Progress
                      value={getUsagePercentage(
                        organizationPlan.conversations,
                        organizationPlan.maxConversations,
                      )}
                      className="h-2"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                        <Building2
                          size={20}
                          className="text-orange-600 dark:text-orange-400"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {organizationPlan.enterprises} /{" "}
                        {formatNumber(
                          organizationPlan.maxEnterprises,
                        )}
                      </span>
                    </div>
                    <h4 className="text-foreground mb-2">
                      Enterprises
                    </h4>
                    <Progress
                      value={getUsagePercentage(
                        organizationPlan.enterprises,
                        organizationPlan.maxEnterprises,
                      )}
                      className="h-2"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Enterprise Breakdown */}
            <div>
              <h3 className="text-lg text-foreground mb-4">
                Usage by Enterprise
              </h3>
              <div className="space-y-4">
                {enterpriseUsageData.map((enterprise) => (
                  <Card key={enterprise.enterprise}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-foreground">
                          {enterprise.enterprise}
                        </h4>
                        <Badge variant="outline">
                          {enterprise.monthlyActivity}% active
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <p className="text-2xl text-foreground">
                            {enterprise.users}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Users
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl text-foreground">
                            {enterprise.chatbots}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            AI Agents
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl text-foreground">
                            {enterprise.conversations.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Conversations
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg text-foreground">
                  Payment Methods
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <Plus size={16} />
                  Add Payment Method
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <Card
                    key={method.id}
                    className={
                      method.isDefault
                        ? "border-brand-primary"
                        : ""
                    }
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                            <CreditCardIcon
                              size={20}
                              className="text-muted-foreground"
                            />
                          </div>
                          <div>
                            <p className="text-foreground">
                              {method.brand} •••• {method.last4}
                            </p>
                            {method.expiryMonth &&
                              method.expiryYear && (
                                <p className="text-sm text-muted-foreground">
                                  Expires {method.expiryMonth}/
                                  {method.expiryYear}
                                </p>
                              )}
                            {method.isDefault && (
                              <Badge
                                variant="outline"
                                className="mt-1"
                              >
                                Default
                              </Badge>
                            )}
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!method.isDefault && (
                              <DropdownMenuItem>
                                <Check
                                  size={16}
                                  className="mr-2"
                                />
                                Set as Default
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>
                              <Edit
                                size={16}
                                className="mr-2"
                              />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2
                                size={16}
                                className="mr-2"
                              />
                              Remove
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="plans" className="space-y-6 p-6">
            {/* Billing Cycle Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl text-foreground">
                  Available Plans
                </h2>
                <p className="text-muted-foreground">
                  Choose the perfect plan for your needs
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm ${billingCycle === "monthly" ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    Monthly
                  </span>
                  <Switch
                    checked={billingCycle === "yearly"}
                    onCheckedChange={(checked) =>
                      setBillingCycle(
                        checked ? "yearly" : "monthly",
                      )
                    }
                  />
                  <span
                    className={`text-sm ${billingCycle === "yearly" ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    Yearly
                  </span>
                  {billingCycle === "yearly" && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                      Save 20%
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Pricing Plans */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {pricingPlans.map((plan) => {
                const PlanIcon = getPlanIcon(plan.id);
                const price =
                  billingCycle === "yearly"
                    ? plan.price * 12 * (1 - yearlyDiscount)
                    : plan.price;
                const monthlyPrice =
                  billingCycle === "yearly"
                    ? price / 12
                    : price;

                return (
                  <Card
                    key={plan.id}
                    className={`relative ${plan.popular ? "ring-2 ring-brand-primary" : ""}`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-brand-primary text-white">
                          <Star size={12} className="mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="text-center pb-4">
                      <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <PlanIcon
                          size={24}
                          className="text-brand-primary"
                        />
                      </div>
                      <CardTitle className="text-lg">
                        {plan.name}
                      </CardTitle>
                      <div className="space-y-2">
                        <div className="text-3xl text-foreground">
                          $
                          {plan.price === 0
                            ? "0"
                            : monthlyPrice.toFixed(0)}
                          <span className="text-sm text-muted-foreground">
                            /month
                          </span>
                        </div>
                        {billingCycle === "yearly" &&
                          plan.price > 0 && (
                            <div className="text-sm text-muted-foreground line-through">
                              ${plan.price}/month
                            </div>
                          )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {plan.description}
                      </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Users
                          </span>
                          <span className="text-foreground">
                            {formatNumber(plan.users)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Chatbots
                          </span>
                          <span className="text-foreground">
                            {formatNumber(plan.chatbots)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Conversations
                          </span>
                          <span className="text-foreground">
                            {formatNumber(plan.conversations)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm text-foreground">
                          Features included:
                        </h4>
                        <ul className="space-y-1">
                          {plan.features
                            .slice(0, 4)
                            .map((feature, index) => (
                              <li
                                key={index}
                                className="flex items-center text-xs text-muted-foreground"
                              >
                                <Check
                                  size={12}
                                  className="text-green-600 dark:text-green-400 mr-2 flex-shrink-0"
                                />
                                {feature}
                              </li>
                            ))}
                          {plan.features.length > 4 && (
                            <li className="text-xs text-brand-primary">
                              +{plan.features.length - 4} more
                              features
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="pt-4">
                        <Button
                          className={`w-full ${plan.popular ? "bg-brand-primary hover:bg-brand-primary-dark text-white" : ""}`}
                          variant={
                            plan.popular ? "default" : "outline"
                          }
                          onClick={() => handleUpgrade(plan.id)}
                        >
                          {plan.price === 0
                            ? "Get Started"
                            : "Choose Plan"}
                          <ArrowRight
                            size={14}
                            className="ml-2"
                          />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Feature Comparison */}
            <div>
              <h3 className="text-lg text-foreground mb-4">
                Feature Comparison
              </h3>
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-4 text-sm text-muted-foreground">
                          Features
                        </th>
                        {pricingPlans.map((plan) => (
                          <th
                            key={plan.id}
                            className="text-center p-4 text-sm text-foreground min-w-32"
                          >
                            {plan.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        "Number of replies",
                        "Number of AI Agents",
                        "Number of Leads",
                        "Number of Agent Apps",
                        "Theme change",
                        "Live Agent Transfer",
                        "WhatsApp Chatbot",
                        "Automate Conversations",
                        "Customer Support",
                        "Technical Support",
                        "CRM Integration",
                        "Export Consultation",
                      ].map((feature, index) => (
                        <tr
                          key={index}
                          className="border-b border-border last:border-0"
                        >
                          <td className="p-4 text-sm text-muted-foreground">
                            {feature}
                          </td>
                          {pricingPlans.map((plan) => (
                            <td
                              key={plan.id}
                              className="text-center p-4"
                            >
                              {feature ===
                                "Number of replies" && (
                                <span className="text-sm text-foreground">
                                  {plan.id === "business"
                                    ? "Unlimited"
                                    : plan.id === "growth"
                                      ? "1500"
                                      : plan.id === "basic"
                                        ? "900"
                                        : plan.id === "startup"
                                          ? "450"
                                          : "200"}
                                </span>
                              )}
                              {feature ===
                                "Number of AI Agents" && (
                                <span className="text-sm text-foreground">
                                  {plan.id === "business"
                                    ? "Unlimited"
                                    : plan.id === "growth"
                                      ? "10"
                                      : plan.id === "basic"
                                        ? "5"
                                        : plan.id === "startup"
                                          ? "3"
                                          : "1"}
                                </span>
                              )}
                              {![
                                "Number of replies",
                                "Number of AI Agents",
                              ].includes(feature) && (
                                <Check
                                  size={16}
                                  className="text-green-600 dark:text-green-400 mx-auto"
                                />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent
            value="invoices"
            className="space-y-6 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl text-foreground">
                Invoice History
              </h2>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter size={16} />
                    {statusFilter === "all"
                      ? "All Statuses"
                      : statusFilter}
                    <ChevronDown size={16} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={() => setStatusFilter("all")}
                  >
                    All Statuses
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setStatusFilter("paid")}
                  >
                    Paid
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setStatusFilter("pending")}
                  >
                    Pending
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setStatusFilter("overdue")}
                  >
                    Overdue
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredInvoices.map((invoice) => (
                <Card
                  key={invoice.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-foreground mb-1">
                          {invoice.invoiceNumber}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {invoice.period}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye size={16} className="mr-2" />
                            View Invoice
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download
                              size={16}
                              className="mr-2"
                            />
                            Download PDF
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail size={16} className="mr-2" />
                            Send Email
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl text-foreground">
                          ${invoice.amount}
                        </span>
                        <Badge
                          className={getStatusColor(
                            invoice.status,
                          )}
                        >
                          {invoice.status === "paid" && (
                            <Check size={12} className="mr-1" />
                          )}
                          {invoice.status}
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">
                            Billing Date:
                          </span>
                          <span className="text-foreground">
                            {new Date(
                              invoice.billingDate,
                            ).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">
                            Due Date:
                          </span>
                          <span className="text-foreground">
                            {new Date(
                              invoice.dueDate,
                            ).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Upgrade Modal */}
      <Dialog
        open={isUpgradeModalOpen}
        onOpenChange={setIsUpgradeModalOpen}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upgrade Organization Plan</DialogTitle>
            <DialogDescription>
              Confirm your plan upgrade to access additional
              features and increased limits for your entire
              organization.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                Selected Plan:
              </p>
              <p className="text-foreground capitalize">
                {selectedPlan} Plan
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setIsUpgradeModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-brand-primary hover:bg-brand-primary-dark text-white"
                onClick={() => {
                  // Handle upgrade logic here
                  setIsUpgradeModalOpen(false);
                }}
              >
                Confirm Upgrade
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}