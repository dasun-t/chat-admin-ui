import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Smartphone, QrCode, Check, Info, ChevronDown, ChevronUp, Key, Shield } from "lucide-react";
import type { BasePageProps } from "../../types/pages";
import CustomLoginTemplate from "../CustomLoginTemplate";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { getImageAssets } from "../../types/assets";

export function LoginConfigTotp({ kcContext, i18n }: Readonly<BasePageProps>) {
  const url = (kcContext as any).url;
  const totp = (kcContext as any).totp;
  const mode = (kcContext as any).mode;
  const isAppInitiatedAction = (kcContext as any).isAppInitiatedAction;
  const messagesPerField = (kcContext as any).messagesPerField;
  const client = (kcContext as any).client;
  const imageAssets = getImageAssets(kcContext.url.resourcesPath);

  const [isManualMode, setIsManualMode] = useState(mode === "manual");
  const [otpValue, setOtpValue] = useState("");
  const [userLabel, setUserLabel] = useState("");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [otpTouched, setOtpTouched] = useState(false);
  const [labelTouched, setLabelTouched] = useState(false);

  const totpError = messagesPerField?.get?.("totp");
  const labelError = messagesPerField?.get?.("userLabel");
  const hasOtpError = !!totpError || (otpTouched && !otpValue);
  const isDeviceNameRequired = totp?.otpCredentials && totp.otpCredentials.length >= 1;

  return (
    <CustomLoginTemplate kcContext={kcContext} i18n={i18n}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl mx-auto"
      >
        {/* Header */}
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
            <Shield className="w-8 h-8 text-brand-primary" />
          </motion.div>
          <img
            src={imageAssets.logos.productLogo}
            alt="Product Logo"
            className="mb-4 h-10"
          />
          <h1 className="text-center text-foreground mb-2">
            {i18n.msg("loginTotpTitle")}
          </h1>
          <p className="text-sm text-muted-foreground text-center max-w-md">
            Add an extra layer of security to your account
          </p>
        </div>

        {/* Step-by-step wizard */}
        <div className="space-y-6 mb-8">
          {/* Step 1: Install App */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-muted/50 border border-border rounded-xl p-5"
          >
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm">1</span>
              </div>
              <div className="flex-1">
                <h3 className="text-foreground mb-2">
                  {i18n.msg("loginTotpStep1")}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Choose one of the following apps on your mobile device:
                </p>
                {totp?.policy?.supportedApplications && totp.policy.supportedApplications.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {totp.policy.supportedApplications.map((app: string, index: number) => (
                      <div
                        key={index}
                        className="bg-card border border-border rounded-lg px-3 py-2.5 text-sm text-foreground flex items-center gap-2"
                      >
                        <Smartphone className="w-4 h-4 text-brand-primary" />
                        {app}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Step 2: Scan QR or Enter Manually */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-muted/50 border border-border rounded-xl p-5"
          >
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm">2</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-foreground">
                    {isManualMode ? i18n.msg("loginTotpManualStep2") : i18n.msg("loginTotpStep2")}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">
                      {isManualMode ? "Manual" : "QR Code"}
                    </span>
                    <Switch
                      checked={isManualMode}
                      onCheckedChange={setIsManualMode}
                      aria-label="Toggle between QR code and manual entry"
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {!isManualMode ? (
                    // QR Code Mode
                    <motion.div
                      key="qr-mode"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      <p className="text-sm text-muted-foreground mb-4">
                        {i18n.msg("loginTotpScanBarcode")}
                      </p>
                      {totp?.totpSecretQrCode && (
                        <div className="flex justify-center">
                          <div className="bg-white p-5 rounded-xl border-2 border-brand-primary/20 shadow-sm inline-block">
                            <img
                              id="kc-totp-secret-qr-code"
                              src={`data:image/png;base64, ${totp.totpSecretQrCode}`}
                              alt="QR Code for authenticator setup"
                              className="w-52 h-52"
                            />
                          </div>
                        </div>
                      )}
                      <div className="flex items-center justify-center gap-2 pt-2">
                        <QrCode className="w-4 h-4 text-brand-primary" />
                        <span className="text-xs text-muted-foreground">
                          Point your camera at the QR code to scan
                        </span>
                      </div>
                      {totp?.manualUrl && (
                        <p className="text-center text-sm pt-2">
                          <button
                            type="button"
                            onClick={() => setIsManualMode(true)}
                            className="text-brand-primary hover:text-brand-primary-dark underline"
                          >
                            {i18n.msg("loginTotpUnableToScan")}
                          </button>
                        </p>
                      )}
                    </motion.div>
                  ) : (
                    // Manual Mode
                    <motion.div
                      key="manual-mode"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <p className="text-sm text-muted-foreground mb-3">
                        Manually enter this key in your authenticator app:
                      </p>
                      {totp?.totpSecretEncoded && (
                        <div className="bg-card border-2 border-brand-primary/30 rounded-xl p-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground mb-1.5">Secret Key</p>
                              <code
                                id="kc-totp-secret-key"
                                className="font-mono text-foreground break-all block"
                              >
                                {totp.totpSecretEncoded}
                              </code>
                            </div>
                            <Key className="w-5 h-5 text-brand-primary flex-shrink-0" />
                          </div>
                        </div>
                      )}

                      {/* Advanced Configuration - Collapsible */}
                      <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen}>
                        <CollapsibleTrigger className="w-full">
                          <div className="flex items-center justify-between p-3 bg-card hover:bg-muted/50 rounded-lg transition-colors border border-border">
                            <span className="text-sm text-foreground">
                              {i18n.msg("loginTotpManualStep3")}
                            </span>
                            {advancedOpen ? (
                              <ChevronUp className="w-4 h-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-3 bg-card border border-border rounded-lg p-4 space-y-2.5"
                          >
                            {totp?.policy && (
                              <>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">{i18n.msg("loginTotpType")}:</span>
                                  <span className="text-foreground">
                                    {i18n.msg(`loginTotp.${totp.policy.type}` as any)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">{i18n.msg("loginTotpAlgorithm")}:</span>
                                  <span className="text-foreground">
                                    {totp.policy.getAlgorithmKey?.() || totp.policy.algorithm || "HmacSHA1"}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">{i18n.msg("loginTotpDigits")}:</span>
                                  <span className="text-foreground">{totp.policy.digits}</span>
                                </div>
                                {totp.policy.type === "totp" && (
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">{i18n.msg("loginTotpInterval")}:</span>
                                    <span className="text-foreground">{totp.policy.period}s</span>
                                  </div>
                                )}
                                {totp.policy.type === "hotp" && (
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">{i18n.msg("loginTotpCounter")}:</span>
                                    <span className="text-foreground">{totp.policy.initialCounter}</span>
                                  </div>
                                )}
                              </>
                            )}
                          </motion.div>
                        </CollapsibleContent>
                      </Collapsible>

                      {totp?.qrUrl && (
                        <p className="text-center text-sm pt-1">
                          <button
                            type="button"
                            onClick={() => setIsManualMode(false)}
                            className="text-brand-primary hover:text-brand-primary-dark underline"
                          >
                            {i18n.msg("loginTotpScanBarcode")}
                          </button>
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Step 3: Verify */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-muted/50 border border-border rounded-xl p-5"
          >
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm">3</span>
              </div>
              <div className="flex-1">
                <h3 className="text-foreground mb-2">
                  {i18n.msg("loginTotpStep3")}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Enter the 6-digit code from your authenticator app to complete setup:
                </p>

                <form
                  id="kc-totp-settings-form"
                  action={url.loginAction}
                  method="post"
                  className="space-y-4"
                >
                  {/* OTP Code Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="totp"
                      className="block text-sm text-foreground"
                    >
                      {i18n.msg("loginOtpOneTime")} <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="totp"
                      name="totp"
                      type="text"
                      autoComplete="one-time-code"
                      autoFocus
                      aria-invalid={hasOtpError}
                      value={otpValue}
                      onChange={(e) => {
                        setOtpValue(e.currentTarget.value);
                        setOtpTouched(true);
                      }}
                      placeholder="000000"
                      maxLength={6}
                      className="h-12 text-center tracking-widest font-mono bg-input-background border-border"
                    />
                    {hasOtpError && (
                      <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        {totpError || "Please enter the verification code"}
                      </p>
                    )}
                  </div>

                  {/* Device Name Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="userLabel"
                      className="block text-sm text-foreground"
                    >
                      Device Name
                      {isDeviceNameRequired && <span className="text-destructive"> *</span>}
                    </label>
                    <Input
                      id="userLabel"
                      name="userLabel"
                      type="text"
                      autoComplete="off"
                      value={userLabel}
                      onChange={(e) => {
                        setUserLabel(e.currentTarget.value);
                        setLabelTouched(true);
                      }}
                      placeholder="My Phone"
                      className="h-10 bg-input-background border-border"
                    />
                    {labelError && (
                      <p className="text-xs text-destructive mt-1">
                        {labelError}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Give this device a name to identify it later
                    </p>
                  </div>

                  <input
                    type="hidden"
                    id="totpSecret"
                    name="totpSecret"
                    value={totp?.totpSecret || ""}
                  />
                  {mode && (
                    <input type="hidden" id="mode" name="mode" value={mode} />
                  )}

                  <div className="space-y-3 pt-2">
                    <Button
                      type="submit"
                      name="login"
                      className="w-full h-11 rounded-xl bg-brand-primary hover:bg-brand-primary-dark text-white"
                      disabled={!otpValue || otpValue.length < 6}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      {i18n.msg("doSubmit")}
                    </Button>

                    {isAppInitiatedAction && (
                      <Button
                        type="submit"
                        name="cancel-aia"
                        value="true"
                        variant="outline"
                        className="w-full h-11 rounded-xl border-border hover:bg-muted"
                      >
                        {i18n.msg("doCancel")}
                      </Button>
                    )}

                    {!isAppInitiatedAction && client?.baseUrl && (
                      <a
                        id="backToApplication"
                        href={client.baseUrl}
                        className="block text-center text-sm text-brand-primary hover:text-brand-primary-dark transition-colors"
                      >
                        {i18n.msg("backToApplication")}
                      </a>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-4"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-foreground mb-1">
                Keep your backup codes safe
              </p>
              <p className="text-sm text-muted-foreground">
                After setup, save your backup codes in a secure location in case you lose access to your device.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </CustomLoginTemplate>
  );
}

export default LoginConfigTotp;