import { motion } from "motion/react";
import { Clock, RefreshCw, ArrowRight, Info } from "lucide-react";
import { Button } from "../ui/button";

/**
 * Page for login-page-expired.ftl
 * - Enhanced session expired page with clear visual hierarchy
 * - Two distinct action cards for better decision making
 * - Helpful explanation of why session expired
 */

interface BasePageProps {
  kcContext: any;
  i18n: any;
}

export function LoginPageExpired({ kcContext, i18n }: Readonly<BasePageProps>) {
  const { url } = kcContext as any;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-card border border-border rounded-2xl shadow-lg p-8">
          {/* Header with Timer Icon */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-4"
            >
              <Clock className="w-10 h-10 text-amber-500" />
            </motion.div>
            <h1 className="text-2xl text-center text-foreground mb-2">
              {i18n.msg("pageExpiredTitle" as any)}
            </h1>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              Your session has timed out for security reasons. Please choose how you'd like to continue.
            </p>
          </div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-4 mb-8"
          >
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground mb-1">
                  Why did this happen?
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {i18n.msg("pageExpiredMsg1" as any)} This helps protect your account from unauthorized access.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {/* Start Fresh Card - Primary Action */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a
                id="loginRestartLink"
                href={url.loginRestartFlowUrl}
                className="block group"
              >
                <div className="bg-brand-primary/5 border-2 border-brand-primary/30 hover:border-brand-primary hover:bg-brand-primary/10 rounded-xl p-6 transition-all duration-300 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-brand-primary/10 group-hover:bg-brand-primary/20 rounded-lg flex items-center justify-center transition-colors">
                      <RefreshCw className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div className="w-8 h-8 bg-brand-primary/10 group-hover:bg-brand-primary group-hover:text-white rounded-full flex items-center justify-center transition-all">
                      <ArrowRight className="w-4 h-4 text-brand-primary group-hover:text-white" />
                    </div>
                  </div>
                  <h3 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    Start Fresh
                    <span className="text-xs bg-brand-primary/20 text-brand-primary px-2 py-0.5 rounded-full">
                      Recommended
                    </span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Begin a new session from the start. This is the safest option and will take you back to the login page.
                  </p>
                </div>
              </a>
            </motion.div>

            {/* Continue Card - Secondary Action */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a
                id="loginContinueLink"
                href={url.loginAction}
                className="block group"
              >
                <div className="bg-muted/50 border-2 border-border hover:border-brand-primary/50 hover:bg-muted rounded-xl p-6 transition-all duration-300 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-background group-hover:bg-brand-primary/10 rounded-lg flex items-center justify-center transition-colors">
                      <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-brand-primary transition-colors" />
                    </div>
                    <div className="w-8 h-8 bg-background group-hover:bg-brand-primary/10 rounded-full flex items-center justify-center transition-all">
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-brand-primary" />
                    </div>
                  </div>
                  <h3 className="font-medium text-foreground mb-2">
                    Try to Continue
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Attempt to resume where you left off. This may not work if too much time has passed.
                  </p>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Help Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <p className="text-xs text-muted-foreground">
              Sessions typically expire after 30 minutes of inactivity
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-muted-foreground">
            Need help? Contact our support team
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default LoginPageExpired;
