import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check, Star, Zap, Crown, Building2, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { DarkModeToggle } from "./DarkModeToggle";
import SproutBg from "../imports/SproutBg";
import sproutLogo from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PaymentPlanPageProps {
  onComplete: (planData: any) => void;
  onBack?: () => void;
  onToggleBack?: () => void;
  companyData?: any;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  enterprise?: boolean;
  icon: React.ReactNode;
  gradient: string;
  maxAgents: string;
  maxConversations: string;
  support: string;
}

export default function PaymentPlanPage({ onComplete, onBack, onToggleBack, companyData }: PaymentPlanPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const plans: Plan[] = [
    {
      id: "launch",
      name: "Launch Plan",
      price: 19,
      period: "month",
      description: "Perfect for getting started with AI chatbots",
      maxAgents: "1",
      maxConversations: "500",
      support: "Email Support",
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-blue-500 to-blue-600",
      features: [
        "1 AI Agent",
        "500 conversations/month", 
        "Basic customization",
        "Email support",
        "Analytics dashboard"
      ]
    },
    {
      id: "startup",
      name: "Start-up Plan", 
      price: 29,
      period: "month",
      description: "Great for small businesses scaling up",
      maxAgents: "3",
      maxConversations: "1.5K",
      support: "Priority Email",
      popular: true,
      icon: <Star className="w-6 h-6" />,
      gradient: "from-purple-500 to-purple-600",
      features: [
        "3 AI Agents",
        "1,500 conversations/month",
        "Advanced customization", 
        "Priority email support",
        "Advanced analytics",
        "WhatsApp integration"
      ]
    },
    {
      id: "basic",
      name: "Basic Plan",
      price: 49,
      period: "month", 
      description: "Most popular for growing businesses",
      maxAgents: "5",
      maxConversations: "3K",
      support: "Chat Support",
      icon: <Building2 className="w-6 h-6" />,
      gradient: "from-green-500 to-green-600",
      features: [
        "5 AI Agents",
        "3,000 conversations/month",
        "Full customization suite",
        "Live chat support",
        "Advanced integrations", 
        "Custom branding",
        "API access"
      ]
    },
    {
      id: "growth", 
      name: "Growth Plan",
      price: 69,
      period: "month",
      description: "Perfect for businesses ready to scale",
      maxAgents: "10",
      maxConversations: "7K", 
      support: "Priority Chat",
      icon: <Crown className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-500",
      features: [
        "10 AI Agents",
        "7,000 conversations/month",
        "White-label solution",
        "Priority chat support",
        "Advanced AI training",
        "Multi-language support", 
        "Custom integrations"
      ]
    },
    {
      id: "business",
      name: "Business Plan", 
      price: 149,
      period: "month",
      description: "Comprehensive solution for enterprises",
      maxAgents: "25",
      maxConversations: "15K",
      support: "Dedicated Manager",
      icon: <Building2 className="w-6 h-6" />,
      gradient: "from-indigo-500 to-purple-600",
      features: [
        "25 AI Agents",
        "15,000 conversations/month",
        "Enterprise features",
        "Dedicated account manager",
        "Custom AI model training",
        "Advanced security",
        "SLA guarantees"
      ]
    },
    {
      id: "enterprise",
      name: "Enterprise Plan",
      price: 0,
      period: "custom",
      description: "Tailored solutions for large organizations",
      maxAgents: "Unlimited",
      maxConversations: "Unlimited",
      support: "24/7 Phone",
      enterprise: true,
      icon: <Phone className="w-6 h-6" />,
      gradient: "from-gray-700 to-gray-800", 
      features: [
        "Unlimited AI Agents",
        "Unlimited conversations",
        "Custom development",
        "24/7 phone support", 
        "On-premise deployment",
        "Enterprise security",
        "Custom SLA"
      ]
    }
  ];

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleContinue = async () => {
    if (!selectedPlan) return;
    
    const plan = plans.find(p => p.id === selectedPlan);
    if (!plan) return;

    setIsLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const planData = {
      planId: selectedPlan,
      planName: plan.name,
      price: plan.price,
      period: plan.period,
      features: plan.features
    };

    setIsLoading(false);
    onComplete(planData);
  };

  const handleGetQuote = () => {
    // Handle enterprise quote request
    console.log("Request enterprise quote");
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Sprout Background */}
      <SproutBg />
      
      {/* Top-right controls */}
      <div className="absolute top-6 right-6 z-20 flex items-center space-x-3">
        {/* Back to App Button */}
        {onToggleBack && (
          <motion.button
            onClick={onToggleBack}
            className="w-12 h-12 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.3,
              type: "spring",
              stiffness: 200,
            }}
            title="Back to App"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
        )}
        
        {/* Dark mode toggle */}
        <DarkModeToggle />
      </div>

      {/* Payment Plan Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-7xl bg-background rounded-3xl shadow-2xl overflow-hidden border border-border/50"
      >
        {/* Header */}
        <div className="p-8 lg:p-12 border-b border-border/50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={sproutLogo}
                alt="Sprout - AI Chat Assistant"
                className="h-10 w-auto"
              />
              <div className="bg-brand-primary/10 backdrop-blur-sm rounded-2xl px-4 py-2 border border-brand-primary/20">
                <div className="text-brand-primary font-medium text-sm">Step 2</div>
              </div>
            </div>
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back</span>
              </button>
            )}
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-3xl font-semibold text-foreground mb-3">
                Choose Your Perfect Plan
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Select the plan that best fits your business needs. You can always upgrade or downgrade later as your business grows.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="p-8 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {plans.slice(0, 5).map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`relative bg-card rounded-2xl p-6 border-2 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                  selectedPlan === plan.id 
                    ? "border-brand-primary shadow-lg scale-105" 
                    : "border-border hover:border-brand-primary/50"
                } ${plan.popular ? "ring-2 ring-brand-accent ring-opacity-50" : ""}`}
                onClick={() => handleSelectPlan(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-brand-accent text-white px-4 py-1 text-xs font-medium">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white`}>
                    {plan.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{plan.name}</h3>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-2xl font-bold text-brand-primary">${plan.price}</span>
                      <span className="text-muted-foreground text-sm">/{plan.period}</span>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-medium text-foreground">{plan.maxAgents}</span>
                      <span className="text-muted-foreground block">AI Agents</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">{plan.maxConversations}</span>
                      <span className="text-muted-foreground block">Conversations</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-foreground">{plan.support}</span>
                    <span className="text-muted-foreground block">Support Level</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {plan.features.slice(0, 4).map((feature, i) => (
                    <div key={i} className="flex items-center space-x-2 text-sm">
                      <Check className="w-4 h-4 text-brand-accent" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                  {plan.features.length > 4 && (
                    <div className="text-xs text-muted-foreground mt-2">
                      +{plan.features.length - 4} more features
                    </div>
                  )}
                </div>

                <Button
                  className={`w-full mt-6 ${
                    selectedPlan === plan.id
                      ? "bg-brand-primary hover:bg-brand-primary-dark text-white"
                      : "bg-muted hover:bg-muted/80 text-muted-foreground"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectPlan(plan.id);
                  }}
                >
                  {selectedPlan === plan.id ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Selected
                    </>
                  ) : (
                    "Select Plan"
                  )}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Enterprise Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border border-border"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-6 lg:mb-0">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">Enterprise Plan</h3>
                  <p className="text-muted-foreground">
                    Customize Sprout to fit your exact business requirements
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-sm">
                    <span className="text-foreground">
                      <strong>Unlimited</strong> AI Agents
                    </span>
                    <span className="text-foreground">
                      <strong>Unlimited</strong> Conversations
                    </span>
                    <span className="text-foreground">
                      <strong>24/7</strong> Phone Support
                    </span>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                className="border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8"
                onClick={handleGetQuote}
              >
                Get Custom Quote
              </Button>
            </div>
          </motion.div>

          {/* Continue Button */}
          {selectedPlan && selectedPlan !== "enterprise" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <Button
                onClick={handleContinue}
                size="lg"
                className="bg-brand-primary hover:bg-brand-primary-dark text-white px-12 h-14 text-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mr-3" />
                    Processing...
                  </div>
                ) : (
                  <>
                    Continue with {plans.find(p => p.id === selectedPlan)?.name}
                    <ArrowLeft className="w-5 h-5 ml-3 rotate-180" />
                  </>
                )}
              </Button>
              <p className="text-sm text-muted-foreground mt-3">
                Free 14-day trial • No credit card required • Cancel anytime
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}