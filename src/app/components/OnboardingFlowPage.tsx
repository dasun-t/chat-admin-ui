import React, { useState } from "react";
import AuthPage from "./AuthPage";
import CompanySetupPage from "./CompanySetupPage";
import PaymentPlanPage from "./PaymentPlanPage";

interface OnboardingFlowPageProps {
  onComplete: () => void;
  onToggleBack?: () => void;
}

export default function OnboardingFlowPage({ onComplete, onToggleBack }: OnboardingFlowPageProps) {
  const [currentStep, setCurrentStep] = useState<"auth" | "company" | "payment">("auth");
  const [userData, setUserData] = useState<any>(null);
  const [companyData, setCompanyData] = useState<any>(null);

  const handleAuthComplete = (user: any) => {
    setUserData(user);
    setCurrentStep("company");
  };

  const handleCompanySetupComplete = (company: any) => {
    setCompanyData(company);
    setCurrentStep("payment");
  };

  const handlePaymentComplete = (paymentData: any) => {
    // Save all onboarding data
    console.log("Onboarding complete:", {
      user: userData,
      company: companyData,
      payment: paymentData
    });
    
    onComplete();
  };

  const handleBackToAuth = () => {
    setCurrentStep("auth");
  };

  const handleBackToCompany = () => {
    setCurrentStep("company");
  };

  // Render current step
  switch (currentStep) {
    case "auth":
      return (
        <AuthPage
          onLogin={onComplete} // For existing login flow
          onRegistrationComplete={handleAuthComplete} // For new registration flow
          onToggleBack={onToggleBack}
        />
      );
    
    case "company":
      return (
        <CompanySetupPage
          onComplete={handleCompanySetupComplete}
          onBack={handleBackToAuth}
          onToggleBack={onToggleBack}
        />
      );
    
    case "payment":
      return (
        <PaymentPlanPage
          onComplete={handlePaymentComplete}
          onBack={handleBackToCompany}
          onToggleBack={onToggleBack}
          companyData={companyData}
        />
      );
    
    default:
      return null;
  }
}