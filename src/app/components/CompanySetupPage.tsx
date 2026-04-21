import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Building2, Globe, Users, Gift } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { DarkModeToggle } from "./DarkModeToggle";
import SproutBg from "../imports/SproutBg";
import sproutLogo from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";
import companyIllustration from "figma:asset/aff0ec44b0d20f3f9b5432f37bc6a91ffe457f97.png";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CompanySetupPageProps {
  onComplete: (companyData: any) => void;
  onBack?: () => void;
  onToggleBack?: () => void;
}

export default function CompanySetupPage({ onComplete, onBack, onToggleBack }: CompanySetupPageProps) {
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [customerCount, setCustomerCount] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const companyData = {
      companyName,
      website,
      phone: `${countryCode} ${phone}`,
      referralCode,
      customerCount,
    };

    setIsLoading(false);
    onComplete(companyData);
  };

  const customerCountOptions = [
    { value: "0-250", label: "0 - 250" },
    { value: "251-500", label: "251 - 500" },
    { value: "501-750", label: "501 - 750" },
    { value: "751-1000", label: "751 - 1000" },
    { value: "1000+", label: "More Than 1000" },
  ];

  const countries = [
    { code: "+1", flag: "🇺🇸", name: "US" },
    { code: "+44", flag: "🇬🇧", name: "UK" },
    { code: "+91", flag: "🇮🇳", name: "IN" },
    { code: "+86", flag: "🇨🇳", name: "CN" },
    { code: "+49", flag: "🇩🇪", name: "DE" },
  ];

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

      {/* Setup Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-6xl bg-background rounded-3xl shadow-2xl overflow-hidden border border-border/50"
      >
        <div className="flex min-h-[600px]">
          {/* Left Side - Illustration */}
          <div 
            className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #006489 0%, #0080aa 50%, #004d6b 100%)",
            }}
          >
            {/* Brand pattern overlay */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full transform translate-x-20 -translate-y-20"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full transform -translate-x-16 translate-y-16"></div>
              <div className="absolute top-1/3 left-1/4 w-6 h-6 bg-white/10 rounded-full"></div>
              <div className="absolute top-2/3 right-1/3 w-4 h-4 bg-white/10 rounded-full"></div>
              <div className="absolute bottom-1/4 right-1/4 w-8 h-8 bg-white/10 rounded-full"></div>
            </div>

            {/* Top section with logo and step indicator */}
            <div className="absolute top-8 left-8 right-8 z-20">
              <div className="flex items-center justify-between">
                <div className="bg-background/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-background/70 inline-block">
                  <img
                    src={sproutLogo}
                    alt="Sprout - AI Chat Assistant"
                    className="h-8 w-auto"
                  />
                </div>
                <div className="bg-background/70 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-background/70">
                  <div className="text-brand-primary font-medium text-sm">Step 1</div>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center text-white w-full pt-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center"
              >
                <div className="mb-8 flex-shrink-0">
                  <img
                    src={companyIllustration}
                    alt="Company Setup"
                    className="w-80 h-auto drop-shadow-2xl rounded-2xl"
                  />
                </div>
                <div className="text-center max-w-md px-8">
                  <h2 className="text-2xl font-semibold mb-4 text-white">
                    Let's Setup Your Company
                  </h2>
                  <p className="text-white/90 leading-relaxed">
                    Tell us about your business so we can customize your Sprout experience and provide the best chatbot solutions for your needs.
                  </p>
                </div>
              </motion.div>

              {/* Bottom accent */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex justify-center space-x-2">
                  <div className="w-3 h-3 bg-white/90 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-12">
            {/* Mobile logo */}
            <div className="lg:hidden mb-8 text-center">
              <img 
                src={sproutLogo} 
                alt="Sprout - AI Chat Assistant" 
                className="h-12 w-auto mx-auto"
              />
            </div>

            <div className="w-full max-w-sm mx-auto">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4 relative">
                  {onBack && (
                    <button
                      onClick={onBack}
                      className="absolute left-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                  )}
                  <h1 className="text-2xl font-semibold text-foreground">
                    Company Details
                  </h1>
                </div>
                <p className="text-muted-foreground">
                  Enter your company information to get started
                </p>
              </div>

              {/* Company Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Company Name */}
                <div className="space-y-2">
                  <label htmlFor="companyName" className="text-sm font-medium text-foreground block">
                    Company Name*
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="companyName"
                      type="text"
                      placeholder="Enter company name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="h-12 pl-11 bg-input-background border-border"
                      required
                    />
                  </div>
                </div>

                {/* Website */}
                <div className="space-y-2">
                  <label htmlFor="website" className="text-sm font-medium text-foreground block">
                    Company Website
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://yourcompany.com"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="h-12 pl-11 bg-input-background border-border"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground block">
                    Phone Number
                  </label>
                  <div className="flex space-x-2">
                    <Select value={countryCode} onValueChange={setCountryCode}>
                      <SelectTrigger className="w-20 h-12 bg-input-background border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country.code} value={country.code}>
                            <span className="flex items-center space-x-2">
                              <span>{country.flag}</span>
                              <span>{country.code}</span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 h-12 bg-input-background border-border"
                    />
                  </div>
                </div>

                {/* Referral Code */}
                <div className="space-y-2">
                  <label htmlFor="referralCode" className="text-sm font-medium text-foreground block">
                    Referral Code (Optional)
                  </label>
                  <div className="relative">
                    <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="referralCode"
                      type="text"
                      placeholder="Enter referral code"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      className="h-12 pl-11 bg-input-background border-border"
                    />
                  </div>
                </div>

                {/* Customer Count */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground block">
                    Expected Website Customer Count / Month*
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                    <Select value={customerCount} onValueChange={setCustomerCount} required>
                      <SelectTrigger className="h-12 pl-11 bg-input-background border-border">
                        <SelectValue placeholder="Select customer count range" />
                      </SelectTrigger>
                      <SelectContent>
                        {customerCountOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Terms Agreement */}
                <div className="pt-2">
                  <p className="text-xs text-muted-foreground text-center">
                    By continuing, you agree to our{" "}
                    <button type="button" className="text-brand-primary hover:text-brand-primary-dark transition-colors underline">
                      Terms & Conditions
                    </button>
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-12 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl mt-6"
                  disabled={isLoading || !companyName || !customerCount}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
                      Setting up company...
                    </div>
                  ) : (
                    <>
                      Next Step
                      <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}