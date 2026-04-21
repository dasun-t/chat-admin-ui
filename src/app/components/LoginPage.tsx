import React, { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { DarkModeToggle } from "./DarkModeToggle";
import SproutBg from "../imports/SproutBg";
import sproutLogo from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";
import phoneImage from "figma:asset/de0c979cdd6cdf6c3480de69f9bd610eb13c1f35.png";

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    onLogin();
  };

  const handleGoogleSignIn = () => {
    // Handle Google sign in
    console.log("Google sign in");
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Sprout Background */}
      <SproutBg />

      {/* Dark mode toggle */}
      <div className="absolute top-6 right-6 z-20">
        <DarkModeToggle />
      </div>

      {/* Login Card */}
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
              background:
                "linear-gradient(135deg, #006489 0%, #0080aa 50%, #004d6b 100%)",
            }}
          >
            {/* Brand pattern overlay */}
            <div className="absolute inset-0">
              {/* Geometric shapes using brand colors */}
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

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center text-white w-full pt-20">
              {/* Main illustration */}
              <div className="mb-8 flex-shrink-0">
                <img
                  src={phoneImage}
                  alt="AI Chat Illustration"
                  className="w-72 h-auto drop-shadow-2xl"
                />
              </div>

              {/* Text Content */}
              <div className="text-center max-w-md px-8">
                <h2 className="text-2xl font-semibold mb-4 text-white">
                  Connect with Your Customers
                </h2>
                <p className="text-white/90 leading-relaxed">
                  Build, deploy, and manage intelligent chatbots
                  that provide exceptional customer experiences
                  across all your channels.
                </p>
              </div>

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

          {/* Right Side - Login Form */}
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
                <h1 className="text-2xl font-semibold text-foreground mb-2">
                  Welcome Back
                </h1>
                <p className="text-muted-foreground">
                  Enter your email and password to access your
                  account
                </p>
              </div>

              {/* Login Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Email Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-foreground block"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-input-background border-border"
                    required
                  />
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-foreground block"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      className="h-12 pr-12 bg-input-background border-border"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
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
                      onCheckedChange={(checked) =>
                        setRememberMe(checked as boolean)
                      }
                    />
                    <label
                      htmlFor="remember"
                      className="text-sm text-muted-foreground cursor-pointer"
                    >
                      Remember me
                    </label>
                  </div>
                  <button
                    type="button"
                    className="text-sm text-brand-primary hover:text-brand-primary-dark transition-colors font-medium"
                  >
                    Forgot Password
                  </button>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-12 bg-foreground hover:bg-foreground/90 text-background rounded-xl"
                  disabled={isLoading}
                >
                  {isLoading ? (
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
                  className="w-full h-12 border-border hover:bg-brand-neutral-light/10 hover:text-brand-neutral-dark "
                  onClick={handleGoogleSignIn}
                >
                  <svg
                    className="w-5 h-5 mr-3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Sign In with Google
                </Button>
              </form>

              {/* Sign Up Link */}
              <div className="text-center mt-8">
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <button className="text-brand-primary hover:text-brand-primary-dark transition-colors font-medium">
                    Sign Up
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}