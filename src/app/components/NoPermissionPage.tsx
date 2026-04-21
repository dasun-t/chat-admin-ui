import React from 'react';
import { motion } from 'motion/react';

interface NoPermissionPageProps {
  onBackToSprout?: () => void;
  sproutURL?: string;
}

export default function NoPermissionPage({ 
  onBackToSprout,
  sproutURL = "https://hellosprout.ai" 
}: NoPermissionPageProps) {
  const handleBackToSprout = () => {
    if (onBackToSprout) {
      onBackToSprout();
    } else {
      window.location.href = sproutURL;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        {/* Main Content Card */}
        <div className="bg-card rounded-2xl shadow-lg border border-border p-12 text-center">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <svg
              className="w-12 h-12 text-destructive"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m0 0v2m0-2h2m-2 0H10m9-9a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-semibold text-foreground mb-4"
          >
            Access Restricted
          </motion.h1>

          {/* Main Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground mb-8 leading-relaxed"
          >
            You do not have the permission to use Sprout Broadcaster
          </motion.p>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-muted/50 rounded-xl p-6 mb-8"
          >
            <p className="text-muted-foreground">
              This feature requires special permissions that have not been granted to your account. 
              Please contact your administrator or return to the main Sprout platform to access 
              available features.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {/* Primary Action - Back to Sprout */}
            <motion.button
              onClick={handleBackToSprout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 min-w-[200px]"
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
              Back to Sprout
            </motion.button>

            {/* Secondary Action - Contact Support */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 bg-transparent hover:bg-muted text-muted-foreground hover:text-foreground rounded-lg transition-all duration-300 border border-border hover:border-brand-primary flex items-center justify-center gap-2 min-w-[200px]"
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
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              Contact Support
            </motion.button>
          </motion.div>
        </div>

        {/* Footer Information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Need help? Contact your system administrator or 
            <span className="text-brand-primary hover:text-brand-primary-dark cursor-pointer ml-1">
              visit our help center
            </span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}