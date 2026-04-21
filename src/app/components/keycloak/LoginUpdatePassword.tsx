import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Check, X, Lock, Shield, Info } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";

/**
 * Page for login-update-password.ftl
 * - Enhanced password update with visual feedback and better UX
 * - Shows password strength and requirements upfront
 * - Improved form layout and spacing
 */

interface BasePageProps {
  kcContext: any;
  i18n: any;
}

interface PasswordStrength {
  score: number;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasMinLength: boolean;
}

const calculatePasswordStrength = (password: string): PasswordStrength => {
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasMinLength = password.length >= 8;

  let score = 0;
  if (hasUppercase) score++;
  if (hasNumber) score++;
  if (hasMinLength) score++;

  return {
    score,
    hasUppercase,
    hasNumber,
    hasMinLength,
  };
};

export function LoginUpdatePassword({ kcContext, i18n }: Readonly<BasePageProps>) {
  const { url, messagesPerField, isAppInitiatedAction } = kcContext as any;

  const [passwordValue, setPasswordValue] = useState("");
  const [confirmPasswordValue, setConfirmPasswordValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);

  const passwordStrength = calculatePasswordStrength(passwordValue);
  const passwordsMatch = passwordValue === confirmPasswordValue && confirmPasswordValue !== "";

  const hasPasswordError = messagesPerField?.existsError?.("password");
  const hasPasswordConfirmError = messagesPerField?.existsError?.("password-confirm");

  const getStrengthColor = (score: number) => {
    if (score === 0) return "bg-border";
    if (score === 1) return "bg-destructive";
    if (score === 2) return "bg-amber-500";
    return "bg-brand-accent";
  };

  const getStrengthTextColor = (score: number) => {
    if (score === 0) return "text-muted-foreground";
    if (score === 1) return "text-destructive";
    if (score === 2) return "text-amber-600";
    return "text-brand-accent";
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
          {/* Header with Icon */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4"
            >
              <Lock className="w-8 h-8 text-brand-primary" />
            </motion.div>
            <h1 className="text-2xl text-center text-foreground mb-2">
              Update Your Password
            </h1>
            <p className="text-sm text-muted-foreground text-center">
              Choose a strong password to keep your account secure
            </p>
          </div>

          <form
            id="kc-passwd-update-form"
            action={url.loginAction}
            method="post"
            className="space-y-6"
          >
            {/* Password Requirements Card - Show Upfront */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-muted/50 border border-border rounded-xl p-4"
            >
              <div className="flex items-start gap-2 mb-3">
                <Shield className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Password Requirements</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Your password must contain:</p>
                </div>
              </div>
              <div className="space-y-2 ml-6">
                <div className="flex items-center gap-2 text-xs">
                  {passwordStrength.hasMinLength ? (
                    <Check className="w-3.5 h-3.5 text-brand-accent" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-muted-foreground/40" />
                  )}
                  <span className={passwordStrength.hasMinLength ? "text-brand-accent" : "text-muted-foreground"}>
                    At least 8 characters
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  {passwordStrength.hasUppercase ? (
                    <Check className="w-3.5 h-3.5 text-brand-accent" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-muted-foreground/40" />
                  )}
                  <span className={passwordStrength.hasUppercase ? "text-brand-accent" : "text-muted-foreground"}>
                    At least 1 uppercase letter
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  {passwordStrength.hasNumber ? (
                    <Check className="w-3.5 h-3.5 text-brand-accent" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-muted-foreground/40" />
                  )}
                  <span className={passwordStrength.hasNumber ? "text-brand-accent" : "text-muted-foreground"}>
                    At least 1 number
                  </span>
                </div>
              </div>
            </motion.div>

            {/* New Password Input */}
            <div className="space-y-2">
              <label
                htmlFor="password-new"
                className="text-sm font-medium text-foreground block"
              >
                {i18n.msg("passwordNew" as any)}
              </label>
              <div className="relative">
                <Input
                  id="password-new"
                  name="password-new"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={hasPasswordError}
                  value={passwordValue}
                  onChange={(e) => {
                    setPasswordValue(e.currentTarget.value);
                    setPasswordTouched(true);
                  }}
                  className="h-11 pr-10 bg-input-background border-border"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {passwordValue && passwordTouched && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2"
                >
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          i < passwordStrength.score
                            ? getStrengthColor(passwordStrength.score)
                            : "bg-border"
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs font-medium ${getStrengthTextColor(passwordStrength.score)}`}>
                    {passwordStrength.score === 0 && "Enter password"}
                    {passwordStrength.score === 1 && "Weak password"}
                    {passwordStrength.score === 2 && "Good password"}
                    {passwordStrength.score === 3 && "Strong password"}
                  </p>
                </motion.div>
              )}

              {hasPasswordError && (
                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  {messagesPerField.get("password")}
                </p>
              )}
            </div>

            {/* Confirm Password Input */}
            <div className="space-y-2">
              <label
                htmlFor="password-confirm"
                className="text-sm font-medium text-foreground block"
              >
                {i18n.msg("passwordConfirm" as any)}
              </label>
              <div className="relative">
                <Input
                  id="password-confirm"
                  name="password-confirm"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={hasPasswordConfirmError}
                  value={confirmPasswordValue}
                  onChange={(e) => {
                    setConfirmPasswordValue(e.currentTarget.value);
                    setConfirmTouched(true);
                  }}
                  className="h-11 pr-10 bg-input-background border-border"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Match Indicator */}
              {confirmPasswordValue && confirmTouched && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1.5"
                >
                  {passwordsMatch ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand-accent" />
                      <span className="text-xs text-brand-accent">Passwords match</span>
                    </>
                  ) : (
                    <>
                      <X className="w-3.5 h-3.5 text-destructive" />
                      <span className="text-xs text-destructive">Passwords don't match</span>
                    </>
                  )}
                </motion.div>
              )}

              {hasPasswordConfirmError && (
                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  {messagesPerField.get("password-confirm")}
                </p>
              )}
            </div>

            {/* Logout Other Sessions Checkbox */}
            <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="logout-sessions"
                  name="logout-sessions"
                  defaultChecked
                  className="mt-0.5"
                />
                <label
                  htmlFor="logout-sessions"
                  className="text-sm text-foreground cursor-pointer flex-1"
                >
                  <span className="font-medium block mb-1">
                    {i18n.msg("logoutOtherSessions" as any)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Sign out from all devices for added security
                  </span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <Button
                type="submit"
                className="w-full h-11 rounded-xl bg-brand-primary hover:bg-brand-primary-dark text-white"
                disabled={passwordStrength.score < 3 || !passwordsMatch}
              >
                {i18n.msg("doSubmit" as any)}
              </Button>

              {isAppInitiatedAction && (
                <Button
                  type="submit"
                  name="cancel-aia"
                  value="true"
                  variant="outline"
                  className="w-full h-11 rounded-xl border-border hover:bg-muted"
                >
                  {i18n.msg("doCancel" as any)}
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Security Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-4 py-2 rounded-full">
            <Shield className="w-3.5 h-3.5" />
            <span>Your password is encrypted and secure</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default LoginUpdatePassword;
