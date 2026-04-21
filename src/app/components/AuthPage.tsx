import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Check, X, ArrowLeft, Lock, Smartphone, Clipboard, AlertCircle, Info, LogIn, UserPlus, KeyRound, MessageSquare, FileText, XCircle, CheckCircle, Copy, Mail, Shield, Clock, Building2, Globe, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { DarkModeToggle } from "./DarkModeToggle";
import SproutBg from "../imports/SproutBg";
import sproutLogo from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";
import phoneImage from "figma:asset/de0c979cdd6cdf6c3480de69f9bd610eb13c1f35.png";
import { ImageWithFallback } from './figma/ImageWithFallback';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

interface AuthPageProps {
  onLogin: () => void;
  onToggleBack?: () => void;
  onRegistrationComplete?: (userData: any) => void;
}

interface PasswordStrength {
  score: number;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasMinLength: boolean;
}

type AuthPageType = 
  | 'login' 
  | 'register' 
  | 'forgot-password'
  | 'sms-otp'
  | 'code'
  | 'error'
  | 'info'
  | 'verify-email'
  | 'update-password'
  | 'page-expired'
  | 'config-totp'
  | 'login-otp'
  | 'company-setup';

interface PageConfig {
  image: string;
  title: string;
  description: string;
}

export default function AuthPage({ onLogin, onToggleBack, onRegistrationComplete }: AuthPageProps) {
  const [isRegistrationMode, setIsRegistrationMode] = useState(false);
  const [authPageType, setAuthPageType] = useState<AuthPageType>('login');
  const [devMenuOpen, setDevMenuOpen] = useState(false);
  const devMenuRef = useRef<HTMLDivElement>(null);
  
  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  // Registration state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    hasUppercase: false,
    hasNumber: false,
    hasMinLength: false,
  });

  // Forgot Password state
  const [resetEmail, setResetEmail] = useState("");
  const [resetSuccess, setResetSuccess] = useState(false);

  // SMS OTP state
  const [otpValues, setOtpValues] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpCountdown, setOtpCountdown] = useState(180); // 3 minutes
  const [otpExpired, setOtpExpired] = useState(false);
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Code Display state
  const [displayCode, setDisplayCode] = useState("ABC-DEF-123-456-789");
  const [codeSuccess, setCodeSuccess] = useState(true);
  const [codeCopied, setCodeCopied] = useState(false);

  // Error state
  const [errorType, setErrorType] = useState<'session' | 'network' | 'account' | 'server'>('session');

  // Info state
  const [infoType, setInfoType] = useState<'email' | 'password' | 'account'>('email');

  // TOTP state
  const [totpManualMode, setTotpManualMode] = useState(false);
  const [totpOtpValue, setTotpOtpValue] = useState("");
  const [totpUserLabel, setTotpUserLabel] = useState("");

  // OTP state
  const [otpValue, setOtpValue] = useState("");

  // Company Setup state
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [customerVolume, setCustomerVolume] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [companySetupSuccess, setCompanySetupSuccess] = useState(false);
  const [companyErrors, setCompanyErrors] = useState({
    companyName: "",
    companyWebsite: "",
    phoneNumber: "",
    customerVolume: "",
    terms: "",
  });

  // Page configurations
  const pageConfigs: Record<AuthPageType, PageConfig> = {
    'login': {
      image: phoneImage,
      title: "Connect with Your Customers",
      description: "Build, deploy, and manage intelligent chatbots that provide exceptional customer experiences across all your channels."
    },
    'register': {
      image: "https://images.unsplash.com/photo-1676276374429-3902f2666824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwbmV0d29yayUyMGNvbGxhYm9yYXRpb24lMjBjb25uZWN0aW9ufGVufDF8fHx8MTc1ODUzMTU1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Join Our Community",
      description: "Create your Sprout account and start building amazing chatbot experiences for your customers in just a few simple steps."
    },
    'forgot-password': {
      image: "https://images.unsplash.com/photo-1697382608786-bcf4c113b86e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NrJTIwc2VjdXJpdHklMjBwYXNzd29yZHxlbnwxfHx8fDE3NjQ2ODg3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Secure Account Recovery",
      description: "We'll help you regain access to your account securely. Enter your email and we'll send you a reset link."
    },
    'sms-otp': {
      image: "https://images.unsplash.com/photo-1565268875043-9088a9d08308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMG1vYmlsZSUyMHNtcyUyMG1lc3NhZ2V8ZW58MXx8fHwxNzY0Njg4NzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Verify Your Identity",
      description: "We've sent a verification code to your registered mobile number. Please enter it below to continue."
    },
    'code': {
      image: "https://images.unsplash.com/photo-1616861771635-49063a4636ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGlwYm9hcmQlMjBkb2N1bWVudCUyMGNvZGV8ZW58MXx8fHwxNzY0Njg4NzI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Your Access Code",
      description: "Save this code securely for future reference. You'll need it to access certain features of your account."
    },
    'error': {
      image: "https://images.unsplash.com/photo-1688126507367-b7cb61e19f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRseSUyMGVycm9yJTIwaGVscCUyMHN1cHBvcnR8ZW58MXx8fHwxNzY0Njg4NzI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Oops! Something Went Wrong",
      description: "Don't worry, these things happen. Let's get you back on track with a fresh start."
    },
    'info': {
      image: "https://images.unsplash.com/photo-1698285439446-2ad560e31a17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWNjZXNzJTIwY2hlY2ttYXJrJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzY0Njg4NzI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Almost There!",
      description: "Just a few more steps to complete your journey. Follow the instructions below to continue."
    },
    'verify-email': {
      image: "https://images.unsplash.com/photo-1683117927786-f146451082fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMHZlcmlmaWNhdGlvbiUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzY0NzYxNzU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Verify Your Email",
      description: "We've sent a verification link to your email. Click the link to activate your account and get started."
    },
    'update-password': {
      image: "https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHBhc3N3b3JkJTIwc2hpZWxkfGVufDF8fHx8MTc2NDc2MTc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Secure Your Account",
      description: "Update your password to ensure your account stays protected. Choose a strong, unique password."
    },
    'page-expired': {
      image: "https://images.unsplash.com/photo-1751630991322-f935847f16c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aW1lciUyMGNsb2NrJTIwZXhwaXJlZHxlbnwxfHx8fDE3NjQ3NjE3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Session Expired",
      description: "Your session has timed out for security. No worries - just choose an option below to continue."
    },
    'config-totp': {
      image: "https://images.unsplash.com/photo-1651235732694-0d057ace2f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d28lMjBmYWN0b3IlMjBhdXRoZW50aWNhdGlvbnxlbnwxfHx8fDE3NjQ3NjE3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Two-Factor Authentication",
      description: "Add an extra layer of security to your account with two-factor authentication using your mobile device."
    },
    'login-otp': {
      image: "https://images.unsplash.com/photo-1633265486064-086b219458ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGxvY2slMjBzaGllbGR8ZW58MXx8fHwxNzY0Njg4NzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Verify Your Identity",
      description: "Enter the verification code from your authenticator app to securely access your account."
    },
    'company-setup': {
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYnVzaW5lc3MlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2NDY4ODcyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Company Setup",
      description: "Tell us about your company to get started. We'll customize Sprout to fit your business needs perfectly."
    }
  };

  // Mock data
  const mockData = {
    smsOtp: {
      phone: "+1 (***) ***-1234",
      validCode: "123456"
    },
    error: {
      session: "Your session has expired. Please log in again to continue.",
      network: "Network connection lost. Please check your internet connection and try again.",
      account: "Too many failed attempts. Your account has been temporarily locked for 15 minutes.",
      server: "Our servers are experiencing issues. Please try again in a few moments."
    },
    info: {
      email: "Verification email sent to demo@sprout.ai. Please check your inbox.",
      password: "Password successfully updated! You can now log in with your new password.",
      account: "Account created successfully! Awaiting admin approval before you can log in."
    }
  };

  // Mock Keycloak context for TOTP
  const mockKcContext = {
    url: {
      loginAction: "#",
      resourcesPath: "/",
    },
    totp: {
      totpSecretQrCode: "iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAACXBIWXMAAA7EAAAOxAGVKw4bAAADY0lEQVR4nO3dMW7bQBBGYS7S+QC5QG7Q3qCH8AGcwnURIEWKFClTpkwROI2LdDlBLuBCRYoUKVME/t4A+YD9BAyAQSzO7syS/D4gRQqJEvkwu+QM5s/Pz58fAGDz8fHx8f7+/u3l5eXb8/Pzt+fn528vLy/f3t/fv729vX17e3v79vb29u3t7e3b29vbt7e3b29vbt/e3ry9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3Nzdvb27e3ty8vbl5e3Pz9ubm7c3N25ubtzc3b29u3t7cvL25eXtz8/bm5u3Nzdubm7c3N29vbt7e3Ly9uXl7c/P25ubtzc3bm5u3NzdvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
      totpSecretEncoded: "JBSWY3DPEHPK3PXP",
      totpSecret: "secret123",
      qrUrl: "#",
      manualUrl: "#",
      policy: {
        supportedApplications: [
          "Google Authenticator",
          "Microsoft Authenticator", 
          "Authy",
          "FreeOTP"
        ],
        type: "totp",
        algorithm: "HmacSHA1",
        digits: 6,
        period: 30,
        getAlgorithmKey: () => "HmacSHA1"
      },
      otpCredentials: []
    },
    mode: null,
    isAppInitiatedAction: false,
    messagesPerField: {
      get: (field: string) => null
    },
    client: {
      baseUrl: "#"
    }
  };

  // Mock i18n
  const mockI18n = {
    msg: (key: string) => {
      const translations: Record<string, string> = {
        loginTotpTitle: "Two-Factor Authentication",
        loginTotpStep1: "Install an Authenticator App",
        loginTotpStep2: "Scan the QR Code",
        loginTotpStep3: "Enter Verification Code",
        loginTotpManualStep2: "Enter the Secret Key Manually",
        loginTotpManualStep3: "Configuration Details",
        loginTotpScanBarcode: "Scan this QR code",
        loginTotpUnableToScan: "Unable to scan? Enter manually",
        loginOtpOneTime: "Verification Code",
        loginTotpType: "Type",
        loginTotpAlgorithm: "Algorithm",
        loginTotpDigits: "Digits",
        loginTotpInterval: "Interval",
        loginTotpCounter: "Counter",
        "loginTotp.totp": "Time Based",
        "loginTotp.hotp": "Counter Based",
        doSubmit: "Complete Setup",
        doCancel: "Cancel",
        backToApplication: "Back to Application"
      };
      return translations[key] || key;
    }
  };

  // Close dev menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (devMenuRef.current && !devMenuRef.current.contains(event.target as Node)) {
        setDevMenuOpen(false);
      }
    };

    if (devMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [devMenuOpen]);

  // OTP countdown timer
  useEffect(() => {
    if (authPageType !== 'sms-otp') return;
    
    if (otpCountdown > 0 && !otpExpired) {
      const timer = setTimeout(() => {
        setOtpCountdown(otpCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (otpCountdown === 0) {
      setOtpExpired(true);
    }
  }, [otpCountdown, authPageType, otpExpired]);

  // Calculate password strength for registration
  useEffect(() => {
    if (!isRegistrationMode) return;
    
    const hasUppercase = /[A-Z]/.test(registerPassword);
    const hasNumber = /\d/.test(registerPassword);
    const hasMinLength = registerPassword.length >= 8;
    
    let score = 0;
    if (hasUppercase) score++;
    if (hasNumber) score++;
    if (hasMinLength) score++;

    setPasswordStrength({
      score,
      hasUppercase,
      hasNumber,
      hasMinLength,
    });
  }, [registerPassword, isRegistrationMode]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoginLoading(true);

    // Simulate login process
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoginLoading(false);
    onLogin();
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (registerPassword !== confirmPassword) {
      return;
    }
    
    if (passwordStrength.score < 3) {
      return;
    }

    setIsRegisterLoading(true);
    
    // Simulate registration process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRegisterLoading(false);
    
    // If registration complete callback is provided, use it instead of direct login
    if (onRegistrationComplete) {
      const userData = {
        firstName,
        lastName,
        email: registerEmail,
      };
      onRegistrationComplete(userData);
    } else {
      onLogin();
    }
  };

  const handleGoogleAuth = () => {
    console.log(isRegistrationMode ? "Google sign up" : "Google sign in");
  };

  const getStrengthColor = (score: number) => {
    if (score === 0) return "bg-border";
    if (score === 1) return "bg-destructive";
    if (score === 2) return "bg-amber-500";
    return "bg-brand-accent";
  };

  const getStrengthText = (score: number) => {
    if (score === 0) return "Enter password";
    if (score === 1) return "Weak password";
    if (score === 2) return "Good password";
    return "Strong password";
  };

  const switchToRegistration = () => {
    setIsRegistrationMode(true);
  };

  const switchToLogin = () => {
    setIsRegistrationMode(false);
    setAuthPageType('login');
  };

  // Page switching handlers
  const switchToPage = (page: AuthPageType) => {
    setAuthPageType(page);
    setIsRegistrationMode(page === 'register');
    setDevMenuOpen(false);
    
    // Reset relevant states
    if (page === 'forgot-password') {
      setResetSuccess(false);
      setResetEmail("");
    } else if (page === 'sms-otp') {
      setOtpValues(["", "", "", "", "", ""]);
      setOtpCountdown(180);
      setOtpExpired(false);
    } else if (page === 'code') {
      setCodeCopied(false);
    }
  };

  // Forgot password handler
  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 1000));
    setResetSuccess(true);
  };

  // OTP handlers
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    
    // Auto-focus next input
    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newOtpValues = pastedData.split('').concat(Array(6).fill('')).slice(0, 6);
    setOtpValues(newOtpValues);
    
    // Focus last filled input or last input
    const lastIndex = Math.min(pastedData.length, 5);
    otpInputsRef.current[lastIndex]?.focus();
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otpValues.join('');
    console.log('OTP submitted:', code);
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleResendOtp = () => {
    setOtpValues(["", "", "", "", "", ""]);
    setOtpCountdown(180);
    setOtpExpired(false);
    otpInputsRef.current[0]?.focus();
  };

  // Code copy handler
  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(displayCode);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Company Setup validation
  const validateCompanyField = (field: string, value: string) => {
    const namePattern = /^[a-zA-Z0-9\s\-\&\(\)\.,']+$/;
    const websitePattern = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(\/\S*)?$/;
    const phonePattern = /^\+?[1-9]\d{1,14}$/;

    switch (field) {
      case 'companyName':
        if (!value.trim()) return 'Company name is required';
        if (!namePattern.test(value)) return 'Invalid company name';
        if (value.length > 50) return 'Company name must be 50 characters or less';
        return '';
      case 'companyWebsite':
        if (!value.trim()) return 'Website is required';
        if (!websitePattern.test(value)) return 'Invalid website URL';
        return '';
      case 'phoneNumber':
        if (!value) return 'Phone number is required';
        if (!phonePattern.test(value)) return 'Invalid phone number';
        return '';
      case 'customerVolume':
        if (!value) return 'Please select customer volume';
        return '';
      default:
        return '';
    }
  };

  const handleCompanyFieldChange = (field: string, value: string) => {
    // Update field value
    switch (field) {
      case 'companyName':
        setCompanyName(value);
        break;
      case 'companyWebsite':
        setCompanyWebsite(value);
        break;
      case 'phoneNumber':
        setPhoneNumber(value);
        break;
      case 'customerVolume':
        setCustomerVolume(value);
        break;
      case 'referralCode':
        setReferralCode(value);
        break;
    }

    // Validate on blur (or on change for real-time)
    const error = validateCompanyField(field, value);
    setCompanyErrors(prev => ({
      ...prev,
      [field]: error,
    }));
  };

  const handleCompanySetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const errors = {
      companyName: validateCompanyField('companyName', companyName),
      companyWebsite: validateCompanyField('companyWebsite', companyWebsite),
      phoneNumber: validateCompanyField('phoneNumber', phoneNumber),
      customerVolume: validateCompanyField('customerVolume', customerVolume),
      terms: agreedToTerms ? '' : 'You must agree to the terms and conditions',
    };

    setCompanyErrors(errors);

    // Check if any errors
    if (Object.values(errors).some(err => err !== '')) {
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Show success state
    setCompanySetupSuccess(true);

    // Auto-redirect after 3 seconds
    setTimeout(() => {
      if (onRegistrationComplete) {
        onRegistrationComplete({
          companyName,
          companyWebsite,
          phoneNumber,
          customerVolume,
          referralCode,
        });
      } else {
        // Fallback to login
        onLogin();
      }
    }, 3000);
  };

  // Format OTP countdown
  const formatCountdown = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get current page config
  const currentPageConfig = pageConfigs[authPageType];

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Sprout Background */}
      <SproutBg />
      
      {/* Floating Dev Menu */}
      <div ref={devMenuRef} className="fixed bottom-6 right-6 z-50">
        {/* Menu Items */}
        <AnimatePresence>
          {devMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-16 right-0 bg-background border border-border rounded-xl shadow-2xl overflow-hidden mb-2 w-48"
            >
              <div className="py-2">
                {/* Main pages */}
                <button
                  onClick={() => switchToPage('login')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'login' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
                <button
                  onClick={() => switchToPage('register')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'register' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </button>
                
                {/* Divider */}
                <div className="my-2 border-t border-border"></div>
                
                {/* Utility pages */}
                <button
                  onClick={() => switchToPage('forgot-password')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'forgot-password' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Forgot Password</span>
                </button>
                <button
                  onClick={() => switchToPage('sms-otp')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'sms-otp' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>SMS OTP</span>
                </button>
                <button
                  onClick={() => switchToPage('code')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'code' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Code Display</span>
                </button>
                <button
                  onClick={() => switchToPage('error')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'error' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <XCircle className="w-4 h-4" />
                  <span>Error</span>
                </button>
                <button
                  onClick={() => switchToPage('info')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'info' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Info</span>
                </button>
                
                {/* Divider */}
                <div className="my-2 border-t border-border"></div>
                
                {/* Keycloak pages */}
                <button
                  onClick={() => switchToPage('verify-email')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'verify-email' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  <span>Verify Email</span>
                </button>
                <button
                  onClick={() => switchToPage('update-password')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'update-password' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  <span>Update Password</span>
                </button>
                <button
                  onClick={() => switchToPage('page-expired')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'page-expired' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>Page Expired</span>
                </button>
                <button
                  onClick={() => switchToPage('config-totp')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'config-totp' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Config TOTP</span>
                </button>
                <button
                  onClick={() => switchToPage('login-otp')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'login-otp' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Login OTP</span>
                </button>
                <button
                  onClick={() => switchToPage('company-setup')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors ${
                    authPageType === 'company-setup' 
                      ? 'bg-brand-primary text-white' 
                      : 'hover:bg-brand-primary/10 text-foreground'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Company Setup</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAB Button */}
        <motion.button
          onClick={() => setDevMenuOpen(!devMenuOpen)}
          className="w-14 h-14 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Dev Menu"
        >
          <motion.div
            animate={{ rotate: devMenuOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </motion.div>
          <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full">
            DEV
          </span>
        </motion.button>
      </div>
      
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
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </motion.button>
        )}
        
        {/* Dark mode toggle */}
        <DarkModeToggle />
      </div>

      {/* Auth Card */}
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

            {/* Top section with logo */}
            <div className="absolute top-8 left-8 right-8 z-20">
              <div className="bg-background/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-background/70 inline-block">
                <img
                  src={sproutLogo}
                  alt="Sprout - AI Chat Assistant"
                  className="h-10 w-auto"
                />
              </div>
            </div>
            
            {/* Content - Animated based on page type */}
            <div className="relative z-10 flex flex-col justify-center items-center text-white w-full pt-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={authPageType}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="mb-8 flex-shrink-0">
                    {authPageType === 'login' ? (
                      <img
                        src={phoneImage}
                        alt="AI Chat Illustration"
                        className="w-72 h-auto drop-shadow-2xl"
                      />
                    ) : (
                      <ImageWithFallback
                        src={currentPageConfig.image}
                        alt={currentPageConfig.title}
                        className="w-80 h-auto drop-shadow-2xl rounded-2xl"
                      />
                    )}
                  </div>
                  <div className="text-center max-w-md px-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">
                      {currentPageConfig.title}
                    </h2>
                    <p className="text-white/90 leading-relaxed">
                      {currentPageConfig.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom accent */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/80 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form Area */}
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
              {/* Animated Form Container */}
              <AnimatePresence mode="wait">
                {authPageType === 'register' ? (
                  <motion.div
                    key="registration-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Registration Header */}
                    <div className="text-center mb-8">
                      <div className="flex items-center justify-center mb-4 relative">
                        <button
                          onClick={switchToLogin}
                          className="absolute left-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <ArrowLeft className="w-5 h-5" />
                        </button>
                        <h1 className="text-2xl font-semibold text-foreground">
                          Let's get started!
                        </h1>
                      </div>
                      <p className="text-muted-foreground">
                        Setup your Sprout account in just 3 simple steps
                      </p>
                    </div>

                    {/* Registration Form */}
                    <form onSubmit={handleRegisterSubmit} className="space-y-5">
                      {/* Name Fields */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <label htmlFor="firstName" className="text-sm font-medium text-foreground block">
                            First name*
                          </label>
                          <Input
                            id="firstName"
                            type="text"
                            placeholder="First name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="h-11 bg-input-background border-border"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="lastName" className="text-sm font-medium text-foreground block">
                            Last name*
                          </label>
                          <Input
                            id="lastName"
                            type="text"
                            placeholder="Last name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="h-11 bg-input-background border-border"
                            required
                          />
                        </div>
                      </div>

                      {/* Email Input */}
                      <div className="space-y-2">
                        <label htmlFor="registerEmail" className="text-sm font-medium text-foreground block">
                          Email*
                        </label>
                        <Input
                          id="registerEmail"
                          type="email"
                          placeholder="Email"
                          value={registerEmail}
                          onChange={(e) => setRegisterEmail(e.target.value)}
                          className="h-11 bg-input-background border-border"
                          required
                        />
                      </div>

                      {/* Password Input */}
                      <div className="space-y-2">
                        <label htmlFor="registerPassword" className="text-sm font-medium text-foreground block">
                          Password*
                        </label>
                        <div className="relative">
                          <Input
                            id="registerPassword"
                            type={showRegisterPassword ? "text" : "password"}
                            placeholder="Password"
                            value={registerPassword}
                            onChange={(e) => setRegisterPassword(e.target.value)}
                            className="h-11 pr-12 bg-input-background border-border"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showRegisterPassword ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>

                        {/* Password Strength Indicator */}
                        {registerPassword && (
                          <div className="space-y-3 mt-3">
                            {/* Strength Bar */}
                            <div className="space-y-2">
                              <div className="flex space-x-1">
                                {[...Array(3)].map((_, i) => (
                                  <div
                                    key={i}
                                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                                      i < passwordStrength.score 
                                        ? getStrengthColor(passwordStrength.score)
                                        : "bg-border"
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className={`text-xs font-medium ${
                                passwordStrength.score === 1 ? "text-destructive" :
                                passwordStrength.score === 2 ? "text-amber-600" :
                                passwordStrength.score === 3 ? "text-brand-accent" :
                                "text-muted-foreground"
                              }`}>
                                {getStrengthText(passwordStrength.score)}
                              </p>
                            </div>

                            {/* Requirements */}
                            <div className="space-y-1 text-xs">
                              <p className="text-muted-foreground font-medium">Must contain:</p>
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  {passwordStrength.hasUppercase ? (
                                    <Check className="w-3 h-3 text-brand-accent" />
                                  ) : (
                                    <X className="w-3 h-3 text-muted-foreground" />
                                  )}
                                  <span className={passwordStrength.hasUppercase ? "text-brand-accent" : "text-muted-foreground"}>
                                    At least 1 uppercase
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {passwordStrength.hasNumber ? (
                                    <Check className="w-3 h-3 text-brand-accent" />
                                  ) : (
                                    <X className="w-3 h-3 text-muted-foreground" />
                                  )}
                                  <span className={passwordStrength.hasNumber ? "text-brand-accent" : "text-muted-foreground"}>
                                    At least 1 number
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {passwordStrength.hasMinLength ? (
                                    <Check className="w-3 h-3 text-brand-accent" />
                                  ) : (
                                    <X className="w-3 h-3 text-muted-foreground" />
                                  )}
                                  <span className={passwordStrength.hasMinLength ? "text-brand-accent" : "text-muted-foreground"}>
                                    At least 8 characters
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Confirm Password Input */}
                      <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground block">
                          Confirm password*
                        </label>
                        <div className="relative">
                          <Input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="h-11 pr-12 bg-input-background border-border"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                        {confirmPassword && registerPassword !== confirmPassword && (
                          <p className="text-xs text-destructive">Passwords do not match</p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl mt-6"
                        disabled={isRegisterLoading || passwordStrength.score < 3 || registerPassword !== confirmPassword || !firstName || !lastName || !registerEmail}
                      >
                        {isRegisterLoading ? (
                          <div className="flex items-center justify-center">
                            <div className="w-5 h-5 border-2 border-background/20 border-t-background rounded-full animate-spin mr-2" />
                            Creating account...
                          </div>
                        ) : (
                          "Submit"
                        )}
                      </Button>

                      {/* Divider */}
                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <Separator className="w-full" />
                        </div>
                        <div className="relative flex justify-center text-xs">
                          <span className="bg-background px-2 text-muted-foreground">
                            or
                          </span>
                        </div>
                      </div>

                      {/* Google Sign Up */}
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full h-12 border-border hover:bg-brand-neutral-light/10 hover:text-brand-neutral-dark"
                        onClick={handleGoogleAuth}
                      >
                        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Sign Up with Google
                      </Button>
                    </form>

                    {/* Back to Login */}
                    <div className="text-center mt-8">
                      <p className="text-sm text-muted-foreground">
                        Already have an Account?{" "}
                        <button 
                          onClick={switchToLogin}
                          className="text-brand-primary hover:text-brand-primary-dark transition-colors font-medium"
                        >
                          Back to Login
                        </button>
                      </p>
                    </div>
                  </motion.div>
                ) : authPageType === 'login' ? (
                  <motion.div
                    key="login-form"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Login Header */}
                    <div className="text-center mb-8">
                      <h1 className="text-2xl font-semibold text-foreground mb-2">
                        Welcome Back
                      </h1>
                      <p className="text-muted-foreground">
                        Enter your email and password to access your account
                      </p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLoginSubmit} className="space-y-6">
                      {/* Email Input */}
                      <div className="space-y-2">
                        <label htmlFor="loginEmail" className="text-sm font-medium text-foreground block">
                          Email
                        </label>
                        <Input
                          id="loginEmail"
                          type="email"
                          placeholder="Enter your email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="h-12 bg-input-background border-border"
                          required
                        />
                      </div>

                      {/* Password Input */}
                      <div className="space-y-2">
                        <label htmlFor="loginPassword" className="text-sm font-medium text-foreground block">
                          Password
                        </label>
                        <div className="relative">
                          <Input
                            id="loginPassword"
                            type={showLoginPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="h-12 pr-12 bg-input-background border-border"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showLoginPassword ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Remember Me & Forgot Password */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="remember"
                            checked={rememberMe}
                            onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                          />
                          <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                            Remember me
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() => switchToPage('forgot-password')}
                          className="text-sm text-brand-primary hover:text-brand-primary-dark transition-colors font-medium"
                        >
                          Forgot Password
                        </button>
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        disabled={isLoginLoading}
                      >
                        {isLoginLoading ? (
                          <div className="flex items-center justify-center">
                            <div className="w-5 h-5 border-2 border-background/20 border-t-background rounded-full animate-spin mr-2" />
                            Signing in...
                          </div>
                        ) : (
                          "Sign In"
                        )}
                      </Button>

                      {/* Divider */}
                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <Separator className="w-full" />
                        </div>
                        <div className="relative flex justify-center text-xs">
                          <span className="bg-background px-2 text-muted-foreground">
                            or
                          </span>
                        </div>
                      </div>

                      {/* Google Sign In */}
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full h-12 border-border hover:bg-brand-neutral-light/10 hover:text-brand-neutral-dark"
                        onClick={handleGoogleAuth}
                      >
                        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Sign In with Google
                      </Button>
                    </form>

                    {/* Sign Up Link */}
                    <div className="text-center mt-8">
                      <p className="text-sm text-muted-foreground">
                        Don't have an account?{" "}
                        <button 
                          onClick={switchToRegistration}
                          className="text-brand-primary hover:text-brand-primary-dark transition-colors font-medium"
                        >
                          Sign Up
                        </button>
                      </p>
                    </div>
                  </motion.div>
                ) : authPageType === 'forgot-password' ? (
                  <motion.div
                    key="forgot-password-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <div className="flex items-center justify-center mb-4 relative">
                        <button
                          onClick={() => switchToPage('login')}
                          className="absolute left-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <ArrowLeft className="w-5 h-5" />
                        </button>
                        <h1 className="text-2xl font-semibold text-foreground">
                          Reset Your Password
                        </h1>
                      </div>
                      <p className="text-muted-foreground">
                        Enter your email and we'll send you a reset link
                      </p>
                    </div>

                    {resetSuccess ? (
                      <div className="space-y-6">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                          className="flex justify-center"
                        >
                          <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center">
                            <Check className="w-8 h-8 text-brand-accent" />
                          </div>
                        </motion.div>
                        <div className="text-center space-y-2">
                          <h3 className="font-medium text-foreground">Check your email!</h3>
                          <p className="text-sm text-muted-foreground">
                            We've sent a password reset link to <span className="font-medium text-foreground">{resetEmail}</span>
                          </p>
                        </div>
                        <Button
                          onClick={() => switchToPage('login')}
                          className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        >
                          Back to Login
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleForgotPasswordSubmit} className="space-y-6">
                        <div className="space-y-2">
                          <label htmlFor="resetEmail" className="text-sm font-medium text-foreground block">
                            Email or Username
                          </label>
                          <div className="relative">
                            <Input
                              id="resetEmail"
                              type="text"
                              placeholder="Enter your email or username"
                              value={resetEmail}
                              onChange={(e) => setResetEmail(e.target.value)}
                              className="h-12 pl-10 bg-input-background border-border"
                              required
                            />
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                              <Lock className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        <Button
                          type="submit"
                          className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        >
                          Send Reset Link
                        </Button>

                        <div className="text-center">
                          <button
                            type="button"
                            onClick={() => switchToPage('login')}
                            className="text-sm text-brand-primary hover:text-brand-primary-dark transition-colors font-medium"
                          >
                            Back to Login
                          </button>
                        </div>
                      </form>
                    )}
                  </motion.div>
                ) : authPageType === 'sms-otp' ? (
                  <motion.div
                    key="sms-otp-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <h1 className="text-2xl font-semibold text-foreground mb-4">
                        Enter Verification Code
                      </h1>
                      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4 text-sm">
                        <p className="text-blue-800 dark:text-blue-200">
                          OTP has been sent to {mockData.smsOtp.phone} and is valid for 3 minutes.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleOtpSubmit} className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-foreground">
                            OTP Code
                          </label>
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${otpExpired ? 'bg-destructive' : 'bg-brand-primary'} animate-pulse`}></div>
                            <span className={`text-xs font-medium ${otpExpired ? 'text-destructive' : 'text-muted-foreground'}`}>
                              {otpExpired ? 'Expired!' : formatCountdown(otpCountdown)}
                            </span>
                          </div>
                        </div>

                        {/* OTP Input Boxes */}
                        <div className="flex space-x-2 justify-center">
                          {otpValues.map((value, index) => (
                            <input
                              key={index}
                              ref={(el) => (otpInputsRef.current[index] = el)}
                              type="text"
                              inputMode="numeric"
                              maxLength={1}
                              value={value}
                              onChange={(e) => handleOtpChange(index, e.target.value.replace(/[^0-9]/g, ''))}
                              onKeyDown={(e) => handleOtpKeyDown(index, e)}
                              onPaste={index === 0 ? handleOtpPaste : undefined}
                              className="w-12 h-14 text-center border-2 border-border rounded-xl bg-input-background focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        {!otpExpired ? (
                          <button
                            type="button"
                            disabled
                            className="text-muted-foreground cursor-not-allowed"
                          >
                            Resend SMS OTP
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleResendOtp}
                            className="text-brand-primary hover:text-brand-primary-dark transition-colors font-medium"
                          >
                            Resend SMS OTP
                          </button>
                        )}
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        disabled={otpValues.some(v => !v) || otpExpired}
                      >
                        Verify Code
                      </Button>

                      <div className="text-center text-xs text-muted-foreground">
                        Having trouble?{" "}
                        <button
                          type="button"
                          onClick={() => switchToPage('login')}
                          className="text-brand-primary hover:text-brand-primary-dark transition-colors"
                        >
                          Start over
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : authPageType === 'code' ? (
                  <motion.div
                    key="code-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <h1 className="text-2xl font-semibold text-foreground mb-2">
                        {codeSuccess ? 'Your Access Code' : 'Error'}
                      </h1>
                      <p className="text-muted-foreground">
                        {codeSuccess 
                          ? 'Save this code for future reference' 
                          : 'Unable to generate access code'}
                      </p>
                    </div>

                    {codeSuccess ? (
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <div className="relative">
                            <Input
                              value={displayCode}
                              readOnly
                              className="h-14 text-center font-mono tracking-wider bg-muted border-2 border-border"
                            />
                          </div>
                          <Button
                            type="button"
                            onClick={handleCopyCode}
                            className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                          >
                            {codeCopied ? (
                              <>
                                <Check className="w-4 h-4 mr-2" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4 mr-2" />
                                Copy Code
                              </>
                            )}
                          </Button>
                        </div>

                        <div className="bg-muted/50 rounded-xl p-4 text-sm text-muted-foreground">
                          <p>💡 Keep this code secure. You'll need it to access certain features.</p>
                        </div>

                        <Button
                          onClick={onLogin}
                          variant="outline"
                          className="w-full h-12 border-border rounded-xl"
                        >
                          Continue to Dashboard
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-sm text-destructive">
                          Unable to generate code. Please try again.
                        </div>
                        <Button
                          onClick={() => switchToPage('login')}
                          className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        >
                          Back to Login
                        </Button>
                      </div>
                    )}
                  </motion.div>
                ) : authPageType === 'error' ? (
                  <motion.div
                    key="error-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex justify-center mb-4"
                      >
                        <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center">
                          <AlertCircle className="w-8 h-8 text-destructive" />
                        </div>
                      </motion.div>
                      <h1 className="text-2xl font-semibold text-foreground mb-2">
                        Something Went Wrong
                      </h1>
                      <p className="text-muted-foreground">
                        Don't worry, we'll help you get back on track
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4">
                        <p className="text-sm text-destructive">
                          {mockData.error[errorType]}
                        </p>
                      </div>

                      <div className="space-y-3 text-sm">
                        <p className="font-medium text-foreground">Try these steps:</p>
                        <ul className="space-y-2 text-muted-foreground">
                          <li className="flex items-start space-x-2">
                            <span className="text-brand-primary mt-0.5">•</span>
                            <span>Refresh the page and try again</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <span className="text-brand-primary mt-0.5">•</span>
                            <span>Check your internet connection</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <span className="text-brand-primary mt-0.5">•</span>
                            <span>Clear your browser cache</span>
                          </li>
                        </ul>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <Button
                          onClick={() => switchToPage('login')}
                          className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        >
                          Try Again
                        </Button>
                        <Button
                          onClick={onLogin}
                          variant="outline"
                          className="w-full h-12 border-border rounded-xl"
                        >
                          Back to Application
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ) : authPageType === 'info' ? (
                  <motion.div
                    key="info-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex justify-center mb-4"
                      >
                        <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-8 h-8 text-brand-accent" />
                        </div>
                      </motion.div>
                      <h1 className="text-2xl font-semibold text-foreground mb-2">
                        Success!
                      </h1>
                      <p className="text-muted-foreground">
                        Your request has been processed
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          {mockData.info[infoType]}
                        </p>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <Button
                          onClick={onLogin}
                          className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                        >
                          Continue
                        </Button>
                        <Button
                          onClick={() => switchToPage('login')}
                          variant="outline"
                          className="w-full h-12 border-border rounded-xl"
                        >
                          Back to Login
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ) : authPageType === 'verify-email' ? (
                  <motion.div
                    key="verify-email-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex justify-center mb-4"
                      >
                        <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center">
                          <Mail className="w-8 h-8 text-brand-accent" />
                        </div>
                      </motion.div>
                      <h1 className="text-2xl text-foreground mb-3">Email Verification Sent</h1>
                      <p className="text-muted-foreground text-sm">Check your inbox and click the verification link</p>
                    </div>
                    <div className="space-y-6">
                      <div className="bg-muted/50 border border-border rounded-xl p-4">
                        <p className="text-sm text-center text-muted-foreground mb-2">We've sent a verification link to:</p>
                        <p className="text-center text-foreground font-medium">demo@sprout.ai</p>
                      </div>
                      <div className="space-y-3">
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border"></div>
                          </div>
                          <div className="relative flex justify-center text-xs">
                            <span className="bg-background px-3 text-muted-foreground">Didn't receive the email?</span>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full h-12 border-border rounded-xl">
                          Resend Verification Email
                        </Button>
                        <Button onClick={switchToLogin} className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl">
                          Back to Login
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ) : authPageType === 'update-password' ? (
                  <motion.div
                    key="update-password-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex justify-center mb-4"
                      >
                        <div className="w-16 h-16 bg-brand-primary/20 rounded-full flex items-center justify-center">
                          <Shield className="w-8 h-8 text-brand-primary" />
                        </div>
                      </motion.div>
                      <h1 className="text-2xl text-foreground mb-3">Update Your Password</h1>
                      <p className="text-muted-foreground text-sm">Choose a strong password to keep your account secure</p>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-muted/50 border border-border rounded-xl p-4">
                        <p className="text-xs font-medium text-foreground mb-2">Password Requirements:</p>
                        <ul className="space-y-1.5 text-xs text-muted-foreground">
                          <li className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-brand-accent" />
                            <span>At least 8 characters</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-brand-accent" />
                            <span>At least 1 uppercase letter</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-brand-accent" />
                            <span>At least 1 number</span>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground block">New Password</label>
                        <div className="relative">
                          <Input type="password" placeholder="Enter new password" className="h-11 pr-10 bg-input-background" />
                          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground block">Confirm Password</label>
                        <div className="relative">
                          <Input type="password" placeholder="Confirm new password" className="h-11 pr-10 bg-input-background" />
                          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <Button className="w-full h-12 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl mt-6">
                        Update Password
                      </Button>
                    </div>
                  </motion.div>
                ) : authPageType === 'page-expired' ? (
                  <motion.div
                    key="page-expired-form"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex justify-center mb-4"
                      >
                        <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center">
                          <Clock className="w-8 h-8 text-amber-500" />
                        </div>
                      </motion.div>
                      <h1 className="text-2xl text-foreground mb-3">Session Expired</h1>
                      <p className="text-muted-foreground text-sm">Your session has timed out for security reasons</p>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <Info className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-foreground mb-1">Why did this happen?</p>
                            <p className="text-sm text-muted-foreground">Sessions expire after 30 minutes of inactivity to protect your account.</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Button className="w-full h-12 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl">
                          Start Fresh
                        </Button>
                        <Button variant="outline" className="w-full h-12 border-border rounded-xl">
                          Try to Continue
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ) : authPageType === 'config-totp' ? (
                  <motion.div
                    key="config-totp-form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-lg mx-auto"
                  >
                    {/* Compact Header */}
                    <div className="text-center mb-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 0.2,
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                        }}
                        className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-3"
                      >
                        <Shield className="w-6 h-6 text-brand-primary" />
                      </motion.div>
                      <h1 className="text-center text-foreground mb-2">
                        Mobile Authenticator Setup
                      </h1>
                    </div>

                    {/* Single compact card */}
                    <div className="bg-card border border-border rounded-xl p-6 space-y-5">
                      {/* Step 1: Install App */}
                      <div>
                        <p className="text-sm text-foreground mb-2">
                          <span className="text-muted-foreground">1.</span> Install one of the following applications on your mobile:
                        </p>
                        <ul className="text-sm text-foreground space-y-1 ml-5 list-disc">
                          {mockKcContext.totp.policy.supportedApplications.map((app: string, index: number) => (
                            <li key={index}>{app}</li>
                          ))}
                        </ul>
                      </div>

                      <Separator className="bg-border" />

                      {/* Step 2: Scan QR or Enter Manually */}
                      <div>
                        <p className="text-sm text-foreground mb-3">
                          <span className="text-muted-foreground">2.</span>{' '}
                          {totpManualMode 
                            ? "Open the application and enter the key:" 
                            : "Open the application and scan the barcode:"}
                        </p>

                        <AnimatePresence mode="wait">
                          {!totpManualMode ? (
                            // QR Code Mode
                            <motion.div
                              key="qr-mode"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-3"
                            >
                              <div className="flex justify-center">
                                <div className="bg-white p-3 rounded-lg border border-border inline-block">
                                  <img
                                    src={`data:image/png;base64, ${mockKcContext.totp.totpSecretQrCode}`}
                                    alt="QR Code for authenticator setup"
                                    className="w-40 h-40"
                                  />
                                </div>
                              </div>
                              <p className="text-center text-sm">
                                <button
                                  type="button"
                                  onClick={() => setTotpManualMode(true)}
                                  className="text-brand-primary hover:text-brand-primary-dark underline"
                                >
                                  Unable to scan?
                                </button>
                              </p>
                            </motion.div>
                          ) : (
                            // Manual Mode
                            <motion.div
                              key="manual-mode"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-3"
                            >
                              <div className="bg-muted/50 border border-border rounded-lg p-3">
                                <p className="text-xs text-muted-foreground mb-1">Secret Key</p>
                                <code className="font-mono text-sm text-foreground break-all block">
                                  {mockKcContext.totp.totpSecretEncoded}
                                </code>
                              </div>
                              <p className="text-center text-sm">
                                <button
                                  type="button"
                                  onClick={() => setTotpManualMode(false)}
                                  className="text-brand-primary hover:text-brand-primary-dark underline"
                                >
                                  Scan barcode?
                                </button>
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <Separator className="bg-border" />

                      {/* Step 3: Verify */}
                      <div>
                        <p className="text-sm text-foreground mb-4">
                          <span className="text-muted-foreground">3.</span> Enter the one-time code provided by the application and click Submit to finish the setup.
                        </p>

                        <div className="space-y-3">
                          {/* OTP Code Input */}
                          <div className="space-y-2">
                            <label htmlFor="totp-code" className="block text-sm text-foreground">
                              One-time code <span className="text-destructive">*</span>
                            </label>
                            <Input
                              id="totp-code"
                              type="text"
                              autoComplete="one-time-code"
                              value={totpOtpValue}
                              onChange={(e) => {
                                setTotpOtpValue(e.currentTarget.value);
                                setTotpOtpTouched(true);
                              }}
                              placeholder="000000"
                              maxLength={6}
                              className="h-10 text-center tracking-widest font-mono bg-input-background border-border"
                            />
                          </div>

                          {/* Device Name Input */}
                          <div className="space-y-2">
                            <label htmlFor="device-name" className="block text-sm text-foreground">
                              Device name (optional)
                            </label>
                            <Input
                              id="device-name"
                              type="text"
                              autoComplete="off"
                              value={totpUserLabel}
                              onChange={(e) => {
                                setTotpUserLabel(e.currentTarget.value);
                                setTotpLabelTouched(true);
                              }}
                              placeholder="My Phone"
                              className="h-10 bg-input-background border-border"
                            />
                          </div>

                          <div className="space-y-2 pt-2">
                            <Button
                              className="w-full h-10 rounded-lg bg-brand-primary hover:bg-brand-primary-dark text-white"
                              disabled={!totpOtpValue || totpOtpValue.length < 6}
                              onClick={() => {
                                // Handle TOTP setup completion
                                console.log('TOTP setup completed', { totpOtpValue, totpUserLabel });
                              }}
                            >
                              Submit
                            </Button>

                            <Button
                              variant="outline"
                              className="w-full h-10 rounded-lg border-border hover:bg-muted"
                              onClick={() => switchToPage('login')}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : authPageType === 'login-otp' ? (
                  <motion.div
                    key="login-otp-form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md mx-auto"
                  >
                    {/* Header */}
                    <div className="text-center mb-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 0.2,
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                        }}
                        className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                      >
                        <Shield className="w-8 h-8 text-brand-primary" />
                      </motion.div>
                      <img
                        src={sproutLogo}
                        alt="Product Logo"
                        className="mx-auto mb-4 h-10"
                      />
                      <h1 className="text-center text-foreground mb-2">
                        Enter Verification Code
                      </h1>
                      <p className="text-sm text-muted-foreground text-center">
                        Open your authenticator app and enter the 6-digit code
                      </p>
                    </div>

                    {/* OTP Form */}
                    <div className="bg-card border border-border rounded-xl p-6">
                      <div className="space-y-4">
                        {/* OTP Input */}
                        <div className="space-y-2">
                          <label htmlFor="otp-code" className="block text-sm text-foreground">
                            One-time code <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="otp-code"
                            type="text"
                            autoComplete="one-time-code"
                            value={otpValue}
                            onChange={(e) => {
                              const value = e.currentTarget.value.replace(/\D/g, '');
                              if (value.length <= 6) {
                                setOtpValue(value);
                              }
                            }}
                            placeholder="000000"
                            maxLength={6}
                            className="h-14 text-center text-2xl tracking-[0.5em] font-mono bg-input-background border-border"
                            autoFocus
                          />
                          <p className="text-xs text-muted-foreground text-center">
                            Code expires in 30 seconds
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3 pt-2">
                          <Button
                            className="w-full h-11 rounded-lg bg-brand-primary hover:bg-brand-primary-dark text-white"
                            disabled={otpValue.length < 6}
                            onClick={() => {
                              console.log('OTP Login:', otpValue);
                              // Simulate success
                              onLogin();
                            }}
                          >
                            <Check className="w-4 h-4 mr-2" />
                            Verify &amp; Login
                          </Button>

                          <Button
                            variant="outline"
                            className="w-full h-11 rounded-lg border-border hover:bg-muted"
                            onClick={() => switchToPage('login')}
                          >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Login
                          </Button>
                        </div>

                        {/* Help Link */}
                        <div className="text-center pt-3 border-t border-border">
                          <button
                            type="button"
                            className="text-sm text-brand-primary hover:text-brand-primary-dark underline"
                            onClick={() => {
                              // Show help dialog
                              console.log('MFA help requested');
                            }}
                          >
                            Having trouble with your authenticator app?
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : authPageType === 'company-setup' ? (
                  <motion.div
                    key="company-setup-form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {companySetupSuccess ? (
                      // Success State
                      <div className="text-center py-12">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.2,
                            type: "spring",
                            stiffness: 200,
                            damping: 15,
                          }}
                          className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6"
                        >
                          <CheckCircle className="w-10 h-10 text-brand-accent" />
                        </motion.div>
                        <h2 className="text-2xl font-semibold text-foreground mb-3">
                          Company Setup Complete!
                        </h2>
                        <p className="text-muted-foreground mb-6">
                          Your workspace is ready. Redirecting to dashboard...
                        </p>
                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                          <div className="animate-spin h-4 w-4 border-2 border-brand-primary border-t-transparent rounded-full"></div>
                          <span>Please wait</span>
                        </div>
                      </div>
                    ) : (
                      // Form State
                      <>
                        {/* Header */}
                        <div className="text-center mb-8">
                          <div className="flex items-center justify-center mb-4 relative">
                            <button
                              onClick={switchToLogin}
                              className="absolute left-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <ArrowLeft className="w-5 h-5" />
                            </button>
                            <h1 className="text-2xl font-semibold text-foreground">
                              Company Details
                            </h1>
                          </div>
                          <p className="text-muted-foreground">
                            Tell us about your business to complete setup
                          </p>
                        </div>

                        {/* Company Setup Form */}
                        <form onSubmit={handleCompanySetupSubmit} className="space-y-5">
                          {/* Company Name */}
                          <div className="space-y-2">
                            <Label htmlFor="company-name" className="text-foreground">
                              Company Name <span className="text-destructive">*</span>
                            </Label>
                            <div className="relative">
                              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                              <Input
                                id="company-name"
                                type="text"
                                placeholder="Enter your company name"
                                value={companyName}
                                onChange={(e) => handleCompanyFieldChange('companyName', e.target.value)}
                                onBlur={(e) => handleCompanyFieldChange('companyName', e.target.value)}
                                className={`pl-10 ${companyErrors.companyName ? 'border-destructive' : ''}`}
                                maxLength={50}
                              />
                            </div>
                            {companyErrors.companyName && (
                              <p className="text-sm text-destructive flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                {companyErrors.companyName}
                              </p>
                            )}
                          </div>

                          {/* Company Website */}
                          <div className="space-y-2">
                            <Label htmlFor="company-website" className="text-foreground">
                              Company Website <span className="text-destructive">*</span>
                            </Label>
                            <div className="relative">
                              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                              <Input
                                id="company-website"
                                type="text"
                                placeholder="www.example.com"
                                value={companyWebsite}
                                onChange={(e) => handleCompanyFieldChange('companyWebsite', e.target.value)}
                                onBlur={(e) => handleCompanyFieldChange('companyWebsite', e.target.value)}
                                className={`pl-10 ${companyErrors.companyWebsite ? 'border-destructive' : ''}`}
                              />
                            </div>
                            {companyErrors.companyWebsite && (
                              <p className="text-sm text-destructive flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                {companyErrors.companyWebsite}
                              </p>
                            )}
                          </div>

                          {/* Phone Number */}
                          <div className="space-y-2">
                            <Label htmlFor="phone-number" className="text-foreground">
                              Phone Number <span className="text-destructive">*</span>
                            </Label>
                            <div className={`phone-input-wrapper ${companyErrors.phoneNumber ? 'error' : ''}`}>
                              <PhoneInput
                                id="phone-number"
                                international
                                defaultCountry="US"
                                value={phoneNumber}
                                onChange={(value) => handleCompanyFieldChange('phoneNumber', value || '')}
                                className="w-full"
                                numberInputProps={{
                                  className: `w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary bg-input-background ${
                                    companyErrors.phoneNumber ? 'border-destructive' : 'border-border'
                                  }`,
                                }}
                              />
                            </div>
                            {companyErrors.phoneNumber && (
                              <p className="text-sm text-destructive flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                {companyErrors.phoneNumber}
                              </p>
                            )}
                          </div>

                          {/* Referral Code (Optional) */}
                          <div className="space-y-2">
                            <Label htmlFor="referral-code" className="text-foreground">
                              Referral Code <span className="text-muted-foreground text-xs">(Optional)</span>
                            </Label>
                            <Input
                              id="referral-code"
                              type="text"
                              placeholder="Enter referral code if you have one"
                              value={referralCode}
                              onChange={(e) => handleCompanyFieldChange('referralCode', e.target.value)}
                            />
                          </div>

                          {/* Customer Volume */}
                          <div className="space-y-2">
                            <Label htmlFor="customer-volume" className="text-foreground">
                              Expected Monthly Visitors <span className="text-destructive">*</span>
                            </Label>
                            <Select value={customerVolume} onValueChange={(value) => handleCompanyFieldChange('customerVolume', value)}>
                              <SelectTrigger className={companyErrors.customerVolume ? 'border-destructive' : ''}>
                                <SelectValue placeholder="Select volume range" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="0-250">0 - 250</SelectItem>
                                <SelectItem value="251-500">251 - 500</SelectItem>
                                <SelectItem value="501-750">501 - 750</SelectItem>
                                <SelectItem value="751-1000">751 - 1,000</SelectItem>
                                <SelectItem value="1000+">More Than 1,000</SelectItem>
                              </SelectContent>
                            </Select>
                            {companyErrors.customerVolume && (
                              <p className="text-sm text-destructive flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                {companyErrors.customerVolume}
                              </p>
                            )}
                          </div>

                          {/* Terms & Conditions */}
                          <div className="flex items-start gap-3 pt-2">
                            <Checkbox
                              id="terms"
                              checked={agreedToTerms}
                              onCheckedChange={(checked) => {
                                setAgreedToTerms(checked as boolean);
                                setCompanyErrors(prev => ({ ...prev, terms: '' }));
                              }}
                              className={companyErrors.terms ? 'border-destructive' : ''}
                            />
                            <div className="space-y-1">
                              <Label htmlFor="terms" className="text-sm cursor-pointer text-foreground">
                                I agree to the{' '}
                                <a
                                  href="https://hellosprout.ai/terms"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-brand-primary hover:text-brand-primary-dark underline"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  Terms and Conditions
                                </a>
                              </Label>
                              {companyErrors.terms && (
                                <p className="text-sm text-destructive flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" />
                                  {companyErrors.terms}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Submit Button */}
                          <div className="pt-4">
                            <Button
                              type="submit"
                              className="w-full h-11 bg-brand-primary hover:bg-brand-primary-dark text-white"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Complete Setup
                            </Button>
                          </div>
                        </form>

                        {/* Back to Login Link */}
                        <div className="mt-6 text-center">
                          <button
                            onClick={switchToLogin}
                            className="text-sm text-brand-primary hover:text-brand-primary-dark transition-colors"
                          >
                            ← Back to Login
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}