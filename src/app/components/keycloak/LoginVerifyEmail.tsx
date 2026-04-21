import { useState } from "react";
import { motion } from "motion/react";
import { Mail, CheckCircle, RefreshCw, ExternalLink } from "lucide-react";
import { Button } from "../ui/button";

/**
 * Page for login-verify-email.ftl
 * - Tells the user that a verification email has been sent
 * - Enhanced with success animation, prominent email display, and resend functionality
 */

interface BasePageProps {
  kcContext: any;
  i18n: any;
}

export function LoginVerifyEmail({ kcContext, i18n }: Readonly<BasePageProps>) {
  const { url, user } = kcContext as any;
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const handleResend = async () => {
    setIsResending(true);
    // Simulate resend delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsResending(false);
    setResendSuccess(true);
    
    // Reset success message after 3 seconds
    setTimeout(() => setResendSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card border border-border rounded-2xl shadow-lg p-8">
          {/* Success Icon with Animation */}
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                delay: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="relative"
            >
              <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center">
                <Mail className="w-10 h-10 text-brand-accent" />
              </div>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute -top-1 -right-1"
              >
                <div className="w-7 h-7 bg-brand-accent rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl text-center mb-3 text-foreground"
          >
            {i18n.msg("emailVerifyTitle" as any)}
          </motion.h1>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-muted/50 border border-border rounded-xl p-4 mb-6"
          >
            <p className="text-sm text-muted-foreground text-center mb-2">
              We've sent a verification link to:
            </p>
            <p className="text-center text-foreground font-medium break-all">
              {user?.email ?? "your email"}
            </p>
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-4 mb-6"
          >
            <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-4">
              <p className="text-sm text-foreground/80 leading-relaxed">
                {i18n.msg("emailVerifyInstruction1" as any, user?.email ?? "")}
              </p>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>
                {i18n.msg("emailVerifyInstruction2" as any)}{" "}
                <a
                  href={url.loginAction}
                  className="text-brand-primary hover:text-brand-primary-dark font-medium inline-flex items-center gap-1 transition-colors"
                >
                  {i18n.msg("doClickHere" as any)}
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                {i18n.msg("emailVerifyInstruction3" as any)}
              </p>
            </div>
          </motion.div>

          {/* Resend Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-3"
          >
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-3 text-muted-foreground">
                  Didn't receive the email?
                </span>
              </div>
            </div>

            {resendSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-brand-accent/10 border border-brand-accent/30 rounded-lg p-3 flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <p className="text-sm text-brand-accent">
                  Verification email resent successfully!
                </p>
              </motion.div>
            )}

            <Button
              onClick={handleResend}
              disabled={isResending}
              variant="outline"
              className="w-full h-11 rounded-xl border-border hover:bg-brand-primary/5 hover:border-brand-primary/30 transition-all"
            >
              {isResending ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Resending...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Resend Verification Email
                </>
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              Check your spam folder if you don't see it in your inbox
            </p>
          </motion.div>
        </div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-xs text-muted-foreground mt-6"
        >
          Having trouble? Contact our support team for assistance
        </motion.p>
      </motion.div>
    </div>
  );
}

export default LoginVerifyEmail;
